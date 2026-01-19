// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC_xSl3ajQsLSmPYrnqhbfU5RZG839I2Xk",
  authDomain: "trail-form-b4737.firebaseapp.com",
  databaseURL: "https://trail-form-b4737-default-rtdb.firebaseio.com",
  projectId: "trail-form-b4737",
  storageBucket: "trail-form-b4737.appspot.com",
  messagingSenderId: "429497841762",
  appId: "1:429497841762:web:abf4876d9e62a946ad793b",
  measurementId: "G-3BB7P373DC"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
