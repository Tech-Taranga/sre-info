import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCWPonfkJAqFcupcK3bDPnRal3MGuFxRS4",
  authDomain: "sre-infotech.firebaseapp.com",
  projectId: "sre-infotech",
  storageBucket: "sre-infotech.firebasestorage.app",
  messagingSenderId: "668047836098",
  appId: "1:668047836098:web:d7814a7b51678debaa4c5b",
  measurementId: "G-1JM1D92F9M",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app;
