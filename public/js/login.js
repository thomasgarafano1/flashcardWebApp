// This program allows users to create and study flashcards.
// Copyright (C) 2026 Thomas Garafano

// SPDX-License-Identifier: AGPL-3.0-or-later

/*
This file is part of Flashcard Web App.
Flashcard Web App is free software: you can redistribute it and/or modify it under the terms of the GNU Affero General Public License as published by the Free Software Foundation, either version 3 of the License, or any later version.

Flashcard Web App is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License along with Flashcard Web App. If not, see <https://www.gnu.org/licenses/>.
*/

// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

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

const auth = getAuth(app);
const db = getFirestore(app);




const form = document.getElementById("loginForm");
const errorEl = document.getElementById("errorMessage");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  errorEl.textContent="";

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  try {
    
    const docRef = doc(db, "users", username);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      console.log("Document data:", docSnap.data());
      const email = docSnap.data().email;
      console.log(email);

    } else {
      console.log("No such document!");
    }

    const userCredential = await signInWithEmailAndPassword(auth, docSnap.data().email, password)
    errorEl.textContent = `Signed in as ${userCredential.user.email}`;
    window.location.href = "/home.html"
    onAuthStateChanged(auth, (user) => {
      if (user && window.location.pathname === "/login.html") {

        const uid = user.uid;
        window.userName = uid;
        window.location.href = "/home.html"
      } else {
        // User is signed out
        // ...
      }
    });

  } catch (err) {
    errorEl.textContent = err.message;
  }
});
