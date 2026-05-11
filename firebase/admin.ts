import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

// Initialize Firebase Admin SDK once
function initFirebaseAdmin() {
  const apps = getApps();

  if (!apps.length) {
    initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      }),
    });

    // settings() MUST be called before any Firestore operations
    getFirestore().settings({ ignoreUndefinedProperties: true });
  }

  return {
    auth: getAuth(),
    db: getFirestore(),
  };
}

// Export pre-initialized instances
const firebaseAdmin = initFirebaseAdmin();

export const auth = firebaseAdmin.auth;
export const db = firebaseAdmin.db;
