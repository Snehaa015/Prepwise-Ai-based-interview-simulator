import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDF4CBHGc-DTvv26V3_d1oSWIQBlDJvek8",
  authDomain: "trialbyte-b4896.firebaseapp.com",
  projectId: "trialbyte-b4896",
  messagingSenderId: "207438308475",
  appId: "1:207438308475:web:879afefe76db1c2c212ede",
  measurementId: "G-7LCT2K54JR"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
