"use client";

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type AuthError,
  type User,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db, isFirebaseConfigured } from "@/lib/firebase";

function requireAuthClient() {
  if (!isFirebaseConfigured || !auth || !db) {
    throw new Error("Firebase is not configured. Please set NEXT_PUBLIC_FIREBASE_* in .env.local.");
  }
  return { auth, db };
}

export function subscribeAuth(callback: (user: User | null) => void) {
  if (!auth) {
    callback(null);
    return () => undefined;
  }
  return onAuthStateChanged(auth, callback);
}

export async function registerWithEmail(email: string, password: string, displayName: string) {
  const firebase = requireAuthClient();
  const credential = await createUserWithEmailAndPassword(firebase.auth, email.trim(), password);
  await updateProfile(credential.user, { displayName: displayName.trim() });
  try {
    await setDoc(
      doc(firebase.db, "users", credential.user.uid),
      {
        uid: credential.user.uid,
        email: credential.user.email,
        displayName: displayName.trim(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  } catch (error) {
    const authUser = firebase.auth.currentUser;
    if (!authUser || authUser.uid !== credential.user.uid) throw error;
    console.warn(JSON.stringify({ scope: "registerProfile", error: getFirebaseErrorCode(error) }));
  }
  return credential.user;
}

export async function loginWithEmail(email: string, password: string) {
  const firebase = requireAuthClient();
  const credential = await signInWithEmailAndPassword(firebase.auth, email.trim(), password);
  return credential.user;
}

export async function logout() {
  if (!auth) return;
  await signOut(auth);
}

export function getCurrentUser() {
  return auth?.currentUser ?? null;
}

export function requireCurrentUser() {
  const user = getCurrentUser();
  if (!user) throw new Error("Please log in before continuing.");
  return user;
}

function getFirebaseErrorCode(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error
    ? String((error as AuthError).code)
    : String(error);
}
