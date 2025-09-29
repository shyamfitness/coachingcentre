// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "FAKE_KEY",
  authDomain: "shyam-coaching.firebaseapp.com",
  projectId: "shyam-coaching",
  storageBucket: "shyam-coaching.appspot.com",
  messagingSenderId: "1234567890",
  appId: "app-id-placeholder"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

// Export the Firebase instances
export { db, auth, storage };

// Export default app instance
export default app; 