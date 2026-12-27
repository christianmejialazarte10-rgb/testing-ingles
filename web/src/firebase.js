import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBkPFSgXJvP_wEzb6JYPpI6z6WSZ2vRF7g",
  authDomain: "testing-ingles.firebaseapp.com",
  projectId: "testing-ingles",
  storageBucket: "testing-ingles.firebasestorage.app",
  messagingSenderId: "903576167134",
  appId: "1:903576167134:web:82c6ef1a4e0023313fd84f",
  measurementId: "G-3SLBT975DQ"
};

const app = initializeApp(firebaseConfig);
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
export { app, analytics };