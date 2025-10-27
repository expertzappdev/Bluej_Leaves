import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAvKcthfYZZxLMnigHHGyFWHbJrDsgQFfo",
  authDomain: "bluejleaves-ce779.firebaseapp.com",
  projectId: "bluejleaves-ce779",
  storageBucket: "bluejleaves-ce779.firebasestorage.app",  // ✅ FIXED
  messagingSenderId: "771603368098",
  appId: "1:771603368098:web:96762a9cc94e82d264effb",
};

export const app = initializeApp(firebaseConfig);
console.log("🔥 Firebase initialized:", app.name);

// --- INIT FIRESTORE ---
export const db = getFirestore(app);

// --- CONNECTION CHECK ---
(async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "states"));
    console.log(`✅ Firestore connected. Found ${querySnapshot.size} docs in 'states'.`);
  } catch (err) {
    console.error("❌ Firestore connection failed:", err.message);
  }
})();
