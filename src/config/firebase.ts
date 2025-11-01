import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyD2Ougy1qc6UmD2UMjAsa9bOj2R-1Z-t0Y',
  authDomain: 'app-reader-c0420.firebaseapp.com',
  projectId: 'app-reader-c0420',
  storageBucket: 'app-reader-c0420.firebasestorage.app',
  messagingSenderId: '177974108929',
  appId: '1:177974108929:web:49d66cdf8c956d4ad67100',
  measurementId: 'G-ZN6JT58CPR',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
