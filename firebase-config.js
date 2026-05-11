// Firebase Configuration
// Replace the config object below with your actual Firebase project configuration
// You can find this in your Firebase Console: Project Settings > General > Your apps

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, where, orderBy, updateDoc, doc, getDocs } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyAQkmPW10JdbfAbPM8755YFZL96NXBy0Ro",
  authDomain: "random-aa3a9.firebaseapp.com",
  projectId: "random-aa3a9",
  storageBucket: "random-aa3a9.firebasestorage.app",
  messagingSenderId: "390109635063",
  appId: "1:390109635063:web:d9943814fc99dc33688ef2",
  measurementId: "G-TQ68ND1W0K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const analytics = getAnalytics(app);

export { db, auth, analytics, collection, addDoc, onSnapshot, query, where, orderBy, updateDoc, doc, getDocs };

