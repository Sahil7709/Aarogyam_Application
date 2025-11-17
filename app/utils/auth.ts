import {
    createUserWithEmailAndPassword,
    signOut as firebaseSignOut,
    signInWithEmailAndPassword,
    UserCredential
} from "firebase/auth";
import { auth } from "../../firebaseConfig";

export async function signUpWithEmail(email: string, password: string): Promise<UserCredential> {
  return createUserWithEmailAndPassword(auth, email, password);
}

export async function signInWithEmail(email: string, password: string): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signInWithGoogle(response: any): Promise<any> {
  if (response?.type === "success") {
    const { access_token } = response.params;
    try {
      // Fetch user info from Google using the access token
      const userInfo = await fetch("https://www.googleapis.com/oauth2/v1/userinfo", {
        headers: { Authorization: `Bearer ${access_token}` },
      });
      const userData = await userInfo.json();
      console.log("Google user info:", userData);
      // For Expo Go, we return the user data
      // In a production app, you'd exchange this for a custom Firebase token
      return { user: userData, accessToken: access_token };
    } catch (error) {
      console.error("Error fetching Google user info:", error);
      throw error;
    }
  }
  throw new Error("Google sign in failed");
}

export async function signOut(): Promise<void> {
  return firebaseSignOut(auth);
}

export type AuthResult = UserCredential;
