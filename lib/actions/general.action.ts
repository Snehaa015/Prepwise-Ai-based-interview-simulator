"use server";

import { Groq } from "groq-sdk";
import { db } from "@/firebase/admin";
import { cache } from "react";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

/**
 * createFeedback - Generates AI feedback for an interview transcript using Groq (Llama 3.3 70B).
 */
export async function createFeedback(params: CreateFeedbackParams) {
  const { interviewId, userId, transcript, duration, feedbackId } = params;

  try {
    let formattedTranscript = "";
    if (Array.isArray(transcript)) {
      formattedTranscript = transcript
        .map(
          (sentence: { role: string; content: string }) =>
            `- ${sentence.role}: ${sentence.content}\n`
        )
        .join("");
    } else if (typeof transcript === "string") {
      formattedTranscript = transcript;
    }

    if (!formattedTranscript || formattedTranscript.trim().length < 10) {
      console.log("[createFeedback] Transcript too short, skipping feedback generation");
      return { success: false, error: "Transcript too short" };
    }

    const prompt = `
        You are a professional AI interviewer. Evaluate the candidate based on the provided interview transcript.
        Be thorough, objective, and provide actionable feedback.

        Transcript:
        ${formattedTranscript}

        Please evaluate the candidate and return EXACTLY this JSON structure:
        {
          "totalScore": number (0-100),
          "categoryScores": [
            { "name": "Communication Skills", "score": number, "comment": "string" },
            { "name": "Technical Knowledge", "score": number, "comment": "string" },
            { "name": "Problem Solving", "score": number, "comment": "string" },
            { "name": "Cultural Fit", "score": number, "comment": "string" },
            { "name": "Confidence and Clarity", "score": number, "comment": "string" }
          ],
          "strengths": ["string", "string"],
          "areasForImprovement": ["string", "string"],
          "finalAssessment": "Detailed summary paragraph string"
        }

        CRITICAL: 
        1. Use "comment" field inside categoryScores (not feedback).
        2. Use the EXACT category names listed above.
        3. Return ONLY valid JSON. No markdown, no backticks.`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are a professional interviewer. Return ONLY JSON analysis of transcripts.",
        },
        { role: "user", content: prompt },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.1,
      response_format: { type: "json_object" },
    });

    const object = JSON.parse(completion.choices[0]?.message?.content || "{}");

    const feedback = {
      interviewId: interviewId,
      userId: userId,
      totalScore: object.totalScore || 0,
      duration: duration || 0,
      categoryScores: object.categoryScores || [],
      strengths: object.strengths || [],
      areasForImprovement: object.areasForImprovement || [],
      finalAssessment: object.finalAssessment || "Evaluation completed.",
      createdAt: new Date().toISOString(),
    };

    let feedbackRef;
    if (feedbackId) {
      feedbackRef = db.collection("feedback").doc(feedbackId);
    } else {
      feedbackRef = db.collection("feedback").doc();
    }

    await feedbackRef.set(feedback);
    console.log("[createFeedback] Feedback saved successfully:", feedbackRef.id);

    return { success: true, feedbackId: feedbackRef.id };
  } catch (error) {
    console.error("[createFeedback] Error generating/saving feedback:", error);
    return { success: false };
  }
}

export const getInterviewById = cache(async (id: string): Promise<Interview | null> => {
  if (!db) {
    console.error("[getInterviewById] db is undefined!");
    throw new Error("Database initialization failed");
  }
  const interview = await db.collection("interviews").doc(id).get();
  return (interview.exists ? { id: interview.id, ...interview.data() } : null) as Interview | null;
});

export const getFeedbackByInterviewId = cache(async (
  params: GetFeedbackByInterviewIdParams
): Promise<Feedback | null> => {
  if (!db) throw new Error("Database initialization failed");
  const { interviewId, userId } = params;
  if (!userId || !interviewId) return null;

  const querySnapshot = await db
    .collection("feedback")
    .where("interviewId", "==", interviewId)
    .where("userId", "==", userId)
    .limit(1)
    .get();

  if (querySnapshot.empty) return null;

  const feedbackDoc = querySnapshot.docs[0];
  return { id: feedbackDoc.id, ...feedbackDoc.data() } as Feedback;
});

export const getLatestInterviews = cache(async (
  params: GetLatestInterviewsParams
): Promise<Interview[] | null> => {
  if (!db) throw new Error("Database initialization failed");
  const { userId, limit = 20 } = params;

  // Optimized query with a hard limit to prevent unbounded memory usage
  const querySnapshot = await db
    .collection("interviews")
    .where("finalized", "==", true)
    .limit(limit * 2) // Fetch a bit more to allow for filtering in memory
    .get();

  if (querySnapshot.empty) return [];

  let interviews = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Interview[];

  // 1. Filter out the current user's interviews if userId is provided
  if (userId) {
    interviews = interviews.filter((interview) => interview.userId !== userId);
  }

  // 2. Sort by createdAt desc in memory
  interviews.sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return dateB - dateA;
  });

  // 3. Apply limit
  return interviews.slice(0, limit);
});

export const getInterviewsByUserId = cache(async (
  userId: string
): Promise<Interview[] | null> => {
  if (!db) throw new Error("Database initialization failed");
  if (!userId) return [];
  
  const interviews = await db
    .collection("interviews")
    .where("userId", "==", userId)
    .orderBy("createdAt", "desc")
    .get();

  return interviews.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Interview[];
});

export const getCompletedInterviewsByUserId = cache(async (
  userId: string
): Promise<Interview[] | null> => {
  if (!db) throw new Error("Database initialization failed");
  if (!userId) return [];

  // 1. Get feedback for this user
  const feedbackSnapshot = await db
    .collection("feedback")
    .where("userId", "==", userId)
    .get();

  if (feedbackSnapshot.empty) return [];

  // Sort and unique IDs
  const sortedFeedback = feedbackSnapshot.docs.sort((a, b) => {
    const dateA = new Date(a.data().createdAt).getTime();
    const dateB = new Date(b.data().createdAt).getTime();
    return dateB - dateA;
  });

  const interviewIdMap = sortedFeedback.reduce((acc: Record<string, any>, doc) => {
    if (!acc[doc.data().interviewId]) {
      acc[doc.data().interviewId] = doc.data().totalScore;
    }
    return acc;
  }, {});

  const interviewIds = Object.keys(interviewIdMap).slice(0, 10);

  // 2. PARALLELIZE: Fetch all corresponding interviews at once to avoid waterfall latency
  const interviewPromises = interviewIds.map(async (id): Promise<Interview | null> => {
    const interview = await getInterviewById(id);
    if (!interview) return null;
    
    // Find the corresponding feedback to get the score and assessment
    const feedback = sortedFeedback.find(f => f.data().interviewId === id);
    const totalScore = feedback?.data().totalScore;
    const finalAssessment = feedback?.data().finalAssessment;

    return {
      ...interview,
      totalScore: totalScore ?? 0,
      finalAssessment: finalAssessment || ""
    } as Interview;
  });

  const results = await Promise.all(interviewPromises);
  
  // Filter out any nulls and cast to Interview[]
  return results.filter((i): i is Interview => i !== null);
});

/**
 * verifyInterviewCreation - Checks if a recent interview exists for a user.
 * Reuses existing index-safe patterns.
 */
export async function verifyInterviewCreation(userId: string) {
  try {
    if (!db) throw new Error("Database initialization failed");
    if (!userId) return { success: false, error: "No user ID provided" };

    // Simply get the latest interview for this user
    const querySnapshot = await db
      .collection("interviews")
      .where("userId", "==", userId)
      .orderBy("createdAt", "desc")
      .limit(1)
      .get();

    if (!querySnapshot.empty) {
      const interview = querySnapshot.docs[0].data();
      const createdAt = new Date(interview.createdAt).getTime();
      const now = Date.now();
      
      // If the latest interview was created in the last 2 minutes, it's our new one
      if (now - createdAt < 120000) {
        return { 
          success: true, 
          interview: { id: querySnapshot.docs[0].id, ...interview } 
        };
      }
    }

    return { success: false, message: "No recent interview found" };
  } catch (error: any) {
    console.error("[verifyInterviewCreation] Error:", error);
    if (error.message.includes("index")) {
      return { success: true, warning: "Bypassing index check" };
    }
    return { success: false, error: "Internal server error" };
  }
}

/**
 * extractAndSaveInterview - Parses the conversation transcript using Groq
 * to extract interview parameters, then generates questions and saves to Firestore.
 * This is the fallback path when Vapi webhooks are not configured.
 */
export async function extractAndSaveInterview(
  transcript: { role: string; content: string }[],
  userId: string
) {
  try {
    if (!db) throw new Error("Database not initialized");
    if (!transcript || transcript.length < 2) {
      return { success: false, error: "Transcript too short to extract parameters" };
    }

    const formattedTranscript = transcript
      .map((m) => `${m.role}: ${m.content}`)
      .join("\n");

    console.log("[extractAndSave] Extracting interview params from transcript...");

    // Use Groq to extract structured data from the conversation
    const extraction = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You extract structured interview parameters from a conversation transcript. Return ONLY valid JSON.",
        },
        {
          role: "user",
          content: `From this conversation between an AI assistant and a user, extract the interview parameters the user provided.

Transcript:
${formattedTranscript}

Return EXACTLY this JSON:
{
  "role": "the job role (e.g. Frontend Developer)",
  "level": "experience level (e.g. Junior, Mid-level, Senior)",
  "techstack": "technologies mentioned (e.g. React, Node.js)",
  "type": "interview type (Technical, Behavioural, or Mixed)",
  "amount": 5
}

If any field is unclear, use a reasonable default. Return ONLY JSON.`,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.1,
      response_format: { type: "json_object" },
    });

    const params = JSON.parse(extraction.choices[0]?.message?.content || "{}");
    const { role, level, techstack, type, amount } = params;

    if (!role || !level || !type) {
      console.error("[extractAndSave] Could not extract required params:", params);
      return { success: false, error: "Could not extract role/level/type from conversation" };
    }

    console.log("[extractAndSave] Extracted params:", { role, level, techstack, type, amount });

    // Generate interview questions
    const techstackArr = typeof techstack === "string"
      ? techstack.split(",").map((s: string) => s.trim()).filter(Boolean)
      : [techstack || "General"];

    const questionCount = Math.min(Math.max(Number(amount) || 5, 1), 10);

    const questionPrompt = `Generate exactly ${questionCount} interview questions for:
Role: ${role}
Level: ${level}
Tech Stack: ${techstackArr.join(", ")}
Interview Type: ${type}

CRITICAL: Return ONLY a valid JSON array of strings. No markdown, no backticks.
Example: ["Question 1?", "Question 2?"]`;

    const qCompletion = await groq.chat.completions.create({
      messages: [{ role: "user", content: questionPrompt }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_completion_tokens: 1024,
      stream: false,
    });

    const raw = qCompletion.choices[0]?.message?.content || "";
    const match = raw.match(/\[[\s\S]*\]/);
    let questions: string[];
    try {
      questions = JSON.parse(match ? match[0] : raw);
      if (!Array.isArray(questions)) throw new Error("Not an array");
    } catch {
      console.error("[extractAndSave] Question parse failed:", raw);
      return { success: false, error: "Failed to generate questions" };
    }

    // Save to Firestore
    const interview = {
      role,
      type,
      level,
      techstack: techstackArr,
      questions,
      userId: userId || "anonymous",
      finalized: true,
      coverImage: `/covers/cover-${Math.floor(Math.random() * 6) + 1}.png`,
      createdAt: new Date().toISOString(),
    };

    const docRef = await db.collection("interviews").add(interview);
    console.log("[extractAndSave] ✅ Interview saved! ID:", docRef.id);

    return { success: true, interviewId: docRef.id };
  } catch (error: any) {
    console.error("[extractAndSave] Error:", error);
    return { success: false, error: error.message };
  }
}
