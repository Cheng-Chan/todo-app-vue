import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCU2e6GIqpiWu8kiWRVyS_LML59TppQjQ0",
  authDomain: "vue3-todo-a291b.firebaseapp.com",
  projectId: "vue3-todo-a291b",
  storageBucket: "vue3-todo-a291b.firebasestorage.app",
  messagingSenderId: "786964574686",
  appId: "1:786964574686:web:d6ab4c822ff394bd492d4f",
  measurementId: "G-6PDWKE8YXY"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);