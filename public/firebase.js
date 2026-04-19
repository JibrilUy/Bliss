import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCI-wNaFgBxOwVBeAp6GKM-WKqmaGS6EwE",
  authDomain: "bliss-bulsu.firebaseapp.com",
  projectId: "bliss-bulsu",
  storageBucket: "bliss-bulsu.firebasestorage.app",
  messagingSenderId: "289524034350",
  appId: "1:289524034350:web:29ac6be41984b07f38e8bf",
  measurementId: "G-L8CV19T6WE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

console.log("Firebase initialized:", app);
