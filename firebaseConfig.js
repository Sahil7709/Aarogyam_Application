// firebaseConfig.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import {
  getReactNativePersistence,
  initializeAuth
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDIzpxLBB2mfulzGyOWCv4X53ZTWw_fApQ",
  authDomain: "aarogyam-3d161.firebaseapp.com",
  projectId: "aarogyam-3d161",
  storageBucket: "aarogyam-3d161.firebasestorage.app",
  messagingSenderId: "628461772908",
  appId: "1:628461772908:web:5cc260bb72bbc67899b849"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Auth with async storage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { app, auth };

