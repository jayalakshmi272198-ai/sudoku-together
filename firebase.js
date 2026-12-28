import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import {
    getDatabase
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";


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

export { app, database };
