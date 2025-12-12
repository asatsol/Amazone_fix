// firebase.js (Firebase v9+ modular)

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDzJL07Olx9S9UllNSfq-N1MYVYE_vit1o",
  authDomain: "e-fix-6caeb.firebaseapp.com",
  projectId: "e-fix-6caeb",
  storageBucket: "e-fix-6caeb.firebasestorage.app",
  messagingSenderId: "681666328718",
  appId: "1:681666328718:web:c46c977ba51c6f380171df",
  measurementId: "G-N7TF7B2475",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);
