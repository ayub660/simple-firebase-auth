// Do not send firebase config to repo

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBSXOueNwfPJi2FdnofcaP0SC4joNK-WN8",
  authDomain: "simple-firebase-auth-87a43.firebaseapp.com",
  projectId: "simple-firebase-auth-87a43",
  storageBucket: "simple-firebase-auth-87a43.firebasestorage.app",
  messagingSenderId: "887987445573",
  appId: "1:887987445573:web:0f64fd4e9a41492d97a82c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);