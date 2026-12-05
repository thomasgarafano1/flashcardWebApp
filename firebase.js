// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBEd0557aChJQx6CbaoY6a1E47EnPobfu8",
  authDomain: "flashcardwebapp-ae532.firebaseapp.com",
  projectId: "flashcardwebapp-ae532",
  storageBucket: "flashcardwebapp-ae532.firebasestorage.app",
  messagingSenderId: "166313204976",
  appId: "1:166313204976:web:eaff7eb0e7b8dec5d4f635",
  measurementId: "G-DZ67N1QMK6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
