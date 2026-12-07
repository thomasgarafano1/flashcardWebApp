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
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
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


const welcome = document.getElementById("welcome");

const user = auth.currentUser;
onAuthStateChanged(auth, (user) => {
  if (user) {

    const username = user.displayName;

    welcome.textContent = "Welcome: " + user.displayName;

  } else {
    // User is signed out
    // ...
  }
});

const logoutButton = document.getElementById("logout");

logoutButton.addEventListener("click", async () => {
  try {
    await signOut(auth);
    window.location.href = "/login.html";
  } catch (error) {
    console.error("Error signing out: ", error);
  }
});

