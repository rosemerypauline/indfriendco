import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB8iAMqat0zfgb9bGDGtijtsQpMcPQPcvg",
  authDomain: "infriendco-13810.firebaseapp.com",
  projectId: "infriendco-13810",
  storageBucket: "infriendco-13810.firebasestorage.app",
  messagingSenderId: "818664183195",
  appId: "1:818664183195:web:56cc28dfc7d8806781bd3e"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
