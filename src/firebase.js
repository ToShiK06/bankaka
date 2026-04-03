import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCd7acDvJvlYKLqhHXpWQBGnm11gTr29XA",
  authDomain: "bank-df13b.firebaseapp.com",
  projectId: "bank-df13b",
  storageBucket: "bank-df13b.firebasestorage.app",
  messagingSenderId: "227637538217",
  appId: "1:227637538217:web:f99242645ad0401f0868b8"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);