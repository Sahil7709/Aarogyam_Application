// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDIzpxLBB2mfulzGyOWCv4X53ZTWw_fApQ",
  authDomain: "aarogyam-3d161.firebaseapp.com",
  projectId: "aarogyam-3d161",
  storageBucket: "aarogyam-3d161.firebasestorage.app",
  messagingSenderId: "628461772908",
  appId: "1:628461772908:web:5cc260bb72bbc67899b849"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
