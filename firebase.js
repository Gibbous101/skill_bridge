// firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'; // ✅ <- THIS LINE WAS MISSING

const firebaseConfig = {
  apiKey: "AIzaSyCM-xEY57Co49W8y0Z80xTJGUJdCcyA75o",
  authDomain: "skillmeet-6d32f.firebaseapp.com",
  projectId: "skillmeet-6d32f",
  storageBucket: "skillmeet-6d32f.firebasestorage.app",
  messagingSenderId: "847736157824",
  appId: "1:847736157824:web:44a9635d6e0b9de3879865",
  measurementId: "G-BSQ69NZMQH"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app); 

