// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { GoogleAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyD5FrKYQENCsEAk4YEhXllpZGLBPUbGN-4",
  authDomain: "final-project-react-6701a.firebaseapp.com",
  projectId: "final-project-react-6701a",
  storageBucket: "final-project-react-6701a.firebasestorage.app",
  messagingSenderId: "644327526676",
  appId: "1:644327526676:web:4ec117484cc707af607201",
  measurementId: "G-31GF73FSCL"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider();

