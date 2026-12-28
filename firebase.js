import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import {
    getDatabase,
    ref,
    set,
    get,
    update,
    onValue,
    runTransaction
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

import {
    getAuth,
    signInAnonymously
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";


const firebaseConfig = {
  apiKey: "AIzaSyAwF08wot7niKPcOZedrKWaTDCBRG6nqgY",
  authDomain: "sudoku-together-41a6d.firebaseapp.com",
  databaseURL: "https://sudoku-together-41a6d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "sudoku-together-41a6d",
  storageBucket: "sudoku-together-41a6d.firebasestorage.app",
  messagingSenderId: "3435603251",
  appId: "1:3435603251:web:24ee1f03c7d34cc9bc8a46"
};

const app = initializeApp(firebaseConfig);

const database = getDatabase(app);

const auth = getAuth(app);
window.firebaseDB = database;
window.firebaseAuth = auth;

window.firebaseTools = {
    ref,
    set,
    get,
    update,
    onValue,
    runTransaction
};
window.firebaseReady = signInAnonymously(auth)
    .then((userCredential) => {
        console.log("Firebase connected!");
        console.log("Player authenticated!");

        return userCredential.user;
    })
    .catch((error) => {
        console.error("Firebase authentication error:", error);
        throw error;
    });

export { app, database, auth };
