// utils/auth.ts
import {
  ConfirmationResult,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPhoneNumber
} from "firebase/auth";
import { auth } from "../../firebaseConfig";

export async function signUpWithEmail(email: string, password: string) {
  return createUserWithEmailAndPassword(auth, email, password);
}

export async function signInWithEmail(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password);
}

// PHONE AUTH (no recaptcha required on dev / production build)
export async function sendOtpToPhone(phoneNumber: string): Promise<ConfirmationResult> {
  console.log("Sending OTP to:", phoneNumber);
  return signInWithPhoneNumber(auth, phoneNumber);
}

export async function confirmOtp(result: ConfirmationResult, otp: string) {
  return result.confirm(otp);
}

// GOOGLE LOGIN (expo-auth-session + Firebase)
export async function signInWithGoogle(idToken: string) {
  const credential = GoogleAuthProvider.credential(idToken);
  return signInWithCredential(auth, credential);
}

export async function signOut() {
  return firebaseSignOut(auth);
}

