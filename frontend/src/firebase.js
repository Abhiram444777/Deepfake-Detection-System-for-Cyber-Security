// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAypFqnCJE_69BsfoFYlhAnmxVd7-j-TwA",
  authDomain: "deepfake-detection-syste-57b2b.firebaseapp.com",
  projectId: "deepfake-detection-syste-57b2b",
  storageBucket: "deepfake-detection-syste-57b2b.firebasestorage.app",
  messagingSenderId: "707537259784",
  appId: "1:707537259784:web:eb4e1cc8434e52bc7430bd",
  measurementId: "G-ZM4XEW41DG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
const db = getFirestore(app);
const auth = getAuth(app);

export { app, analytics, db, auth };
