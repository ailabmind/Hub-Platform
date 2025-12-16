
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Configuration using environment variables
// Safely access import.meta.env to prevent runtime errors if undefined
const env = import.meta.env || {} as any;

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID
};

// Initialize Firebase
let app;
let db: any = null;
let auth: any = null;

const isConfigValid = firebaseConfig.apiKey && 
                      firebaseConfig.apiKey !== "YOUR_API_KEY_HERE" &&
                      firebaseConfig.projectId;

try {
    // Only initialize if we have a valid config to prevent runtime crashes in dev without env vars
    if (isConfigValid) {
        app = initializeApp(firebaseConfig);
        db = getFirestore(app);
        auth = getAuth(app);
        console.log("Firebase initialized successfully");
    } else {
        console.warn("Firebase configuration incomplete. The app will run in MOCK MODE.");
        // We do NOT throw error here, we just leave db/auth as null
        // Services must check for null before using them
    }
} catch (e) {
    console.error("Error initializing Firebase:", e);
    console.warn("Falling back to MOCK MODE due to initialization error.");
    db = null;
    auth = null;
}

export { db, auth };
