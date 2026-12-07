// This program allows users to create and study flashcards.
// Copyright (C) 2026 Thomas Garafano

// SPDX-License-Identifier: AGPL-3.0-or-later

/*
This file is part of Flashcard Web App.
Flashcard Web App is free software: you can redistribute it and/or modify it under the terms of the GNU Affero General Public License as published by the Free Software Foundation, either version 3 of the License, or any later version.

Flashcard Web App is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License along with Flashcard Web App. If not, see <https://www.gnu.org/licenses/>.
*/

import { onRequest } from "firebase-functions/v2/https";

import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

import { signInWithEmailAndPassword } from "firebase/auth";

initializeApp();
const auth = getAuth();
const db= getFirestore();


import express from "express";
const app = express();


import bodyParser from "body-parser";
import { signInWithEmailAndPassword } from "firebase/auth";


app.use(bodyParser.urlencoded({ extended: true }));

export const createAccount = onRequest({ cors: true}, async (req, res) => {

  try {
    const userRecord = await auth.createUser({email: req.body.email, password: "12" + req.body.password, displayName: req.body.username})
    await db.collection("users").doc(req.body.username).set({email: req.body.email, uid: userRecord.uid});

    res.redirect('https://flashcardwebapp-ae532.web.app/signup-success.html');
  } catch(error) {
      const errorCode = error.code;
      const errorMessage = error.message;
      console.log(errorCode + ": " + errorMessage);
      return res.redirect('https://flashcardwebapp-ae532.web.app/signup-fail.html');
    }
});


