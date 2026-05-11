import { Groq } from "groq-sdk";
import { db } from "@/firebase/admin";
import { getInterviewCover } from "@/lib/utils";
import { createFeedback } from "@/lib/actions/general.action";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

// ─────────────────────────────────────────────────────────────────────────────
// Core logic: generate questions and save interview to Firestore
// ─────────────────────────────────────────────────────────────────────────────
async function generateAndSave(fields: {
  role: string;
  level: string;
  techstack: string;
  type: string;
  amount: number;
  userid: string;
}): Promise<Response> {
  const { role, level, techstack, type, userid } = fields;
  const amount = Math.min(Math.max(Number(fields.amount) || 5, 1), 10);

  // Parse techstack into array
  const techstackArr =
    typeof techstack === "string"
      ? techstack.split(",").map((s) => s.trim()).filter(Boolean)
      : Array.isArray(techstack)
      ? techstack
      : [String(techstack)];

  console.log("[generate] generateAndSave called with:", { role, level, techstack, type, amount, userid });

  // ── Generate questions via Groq ───────────────────────────────────────────
  const prompt = `Generate exactly ${amount} interview questions for the following:
Role: ${role}
Level: ${level}
Tech Stack: ${techstackArr.join(", ")}
Interview Type: ${type}

CRITICAL: Return ONLY a valid JSON array of strings. No markdown, no backticks, no explanation.
Example: ["Question 1?", "Question 2?"]`;

  const completion = await groq.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "llama-3.3-70b-versatile",
    temperature: 0.7,
    max_completion_tokens: 1024,
    stream: false,
  });

  const raw = completion.choices[0]?.message?.content || "";
  const match = raw.match(/\[[\s\S]*\]/);
  let questions: string[];
  try {
    questions = JSON.parse(match ? match[0] : raw);
    if (!Array.isArray(questions)) throw new Error("Not an array");
  } catch {
    console.error("[generate] JSON parse failed:", raw);
    throw new Error("Failed to parse AI response as JSON");
  }

  // ── Save to Firestore ─────────────────────────────────────────────────────
  const interview = {
    role,
    type,
    level,
    techstack: techstackArr,
    questions,
    userId: userid || "anonymous",
    finalized: true,
    coverImage: getInterviewCover(),
    createdAt: new Date().toISOString(),
  };

  const docRef = await db.collection("interviews").add(interview);
  console.log("[generate] ✅ Interview SAVED to Firestore. ID:", docRef.id, "| User:", userid);

  return Response.json({ success: true, interviewId: docRef.id }, { status: 200 });
}

// ─────────────────────────────────────────────────────────────────────────────
// POST handler
// ─────────────────────────────────────────────────────────────────────────────
export async function POST(request: Request) {
  let bodyText = "";
  try {
    bodyText = await request.text();
    const body = JSON.parse(bodyText || "{}");

    // Always log the full incoming body for debugging in Vercel logs
    console.log("[generate] === INCOMING REQUEST ===");
    console.log(bodyText.substring(0, 3000));
    console.log("[generate] === END REQUEST ===");

    // ════════════════════════════════════════════════════════════════════════
    // PATH A: End-of-call-report webhook
    // This arrives when Vapi Server URL is configured in the dashboard.
    // Variables live at body.message.artifact.variables
    // ════════════════════════════════════════════════════════════════════════
    if (body?.message?.type === "end-of-call-report") {
      console.log("[generate] PATH A: end-of-call-report");

      const vars = body.message.artifact?.variables || body.message.artifact?.variableValues || {};
      const callVars = body.message.call?.workflowOverrides?.variableValues || {};

      const role = vars.role;
      const level = vars.level;
      const techstack = vars.techstack || "";
      const type = vars.type;
      const amount = vars.amount ?? 5;
      const userid = callVars.userid || vars.userid || "anonymous";
      const interviewId = callVars.interviewId || vars.interviewId;
      const transcript = body.message.artifact?.transcript || body.message.transcript;
      const duration = body.message.call?.duration || 0;

      console.log("[generate] PATH A vars:", { role, level, techstack, type, amount, userid, interviewId });

      // A1: Practice session feedback
      if (interviewId && transcript) {
        console.log("[generate] A1: Generating feedback for practice session...");
        try {
          await createFeedback({ interviewId, userId: userid, transcript, duration });
          console.log("[generate] A1: Feedback saved.");
        } catch (err) {
          console.error("[generate] A1: Feedback failed:", err);
        }
        return Response.json({ success: true, mode: "feedback" }, { status: 200 });
      }

      // A2: Interview generation
      if (role && level && type) {
        console.log("[generate] A2: Saving new interview from end-of-call-report...");
        return await generateAndSave({ role, level, techstack, type, amount, userid });
      }

      console.warn("[generate] PATH A: No usable data found in end-of-call-report.");
      return Response.json({ success: false, reason: "no_data" }, { status: 200 });
    }

    // ════════════════════════════════════════════════════════════════════════
    // PATH B: Live Tool Call
    // Vapi hits this when the apiRequest_node fires during conversation.
    // If the workflow `body` is configured, variables arrive as flat JSON.
    // This is now the PRIMARY save path.
    // ════════════════════════════════════════════════════════════════════════
    const role = body.role || body.Role;
    const level = body.level || body.Level;
    const techstack = body.techstack || body.Techstack || body.TechStack || "";
    const type = body.type || body.Type;
    const amount = body.amount || body.Amount || 5;
    const userid = body.userid || body.userId || body.UserId || "anonymous";

    console.log("[generate] PATH B: Live tool call. Variables:", { role, level, techstack, type, amount, userid });

    if (role && level && type) {
      console.log("[generate] PATH B: Variables found — saving interview immediately...");
      return await generateAndSave({ role, level, techstack, type, amount, userid });
    }

    // Variables missing — just ack so the bot doesn't fail
    console.warn("[generate] PATH B: No variables in body. Returning pending.");
    return Response.json({ success: true, pending: true }, { status: 200 });

  } catch (error: any) {
    console.error("[generate] ❌ UNHANDLED ERROR:", error.message);
    console.error("[generate] Body was:", bodyText.substring(0, 500));
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function GET() {
  return Response.json({ success: true, data: "Thank you!" }, { status: 200 });
}