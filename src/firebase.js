// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDmCYqDkoKkCgTYXzT6mCRvhbk3DTTjtpI",
  authDomain: "inventory-288f5.firebaseapp.com",
  projectId: "inventory-288f5",
  storageBucket: "inventory-288f5.firebasestorage.app",
  messagingSenderId: "697331249253",
  appId: "1:697331249253:web:5cd6423735b74ed927168c",
  measurementId: "G-KDKTG1DWY7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);