'use server';

import {
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { z } from 'zod';
import { getAdminAuth } from '@/lib/firebase-admin';
import { cookies } from 'next/headers';

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  username: z.string().min(3).regex(/^[a-zA-Z0-9_]+$/),
});

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

// Helper to create a user document in Firestore
const createUserDocument = async (user: { uid: string; email: string | null; displayName?: string | null; photoURL?: string | null }, username: string) => {
  const userDocRef = doc(db, 'users', user.uid);
  const userDoc = await getDoc(userDocRef);

  if (!userDoc.exists()) {
    const { email, displayName, photoURL } = user;
    await setDoc(userDocRef, {
      username: username,
      email: email,
      displayName: displayName || username,
      photoURL: photoURL || `https://picsum.photos/seed/${user.uid}/200/200`,
      createdAt: serverTimestamp(),
    });
  }
};

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    
    // Create username from email
    const username = user.email!.split('@')[0].replace(/[^a-zA-Z0-9_]/g, '');
    await createUserDocument(user, username);
    
    return { success: true };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function signUpWithEmail(values: z.infer<typeof signUpSchema>) {
  const validated = signUpSchema.safeParse(values);
  if (!validated.success) {
    return { error: "Invalid input." };
  }

  const { email, password, username } = validated.data;
  
  try {
     // Check if username is unique using Admin SDK
     const adminAuth = getAdminAuth();
     try {
       await adminAuth.getUserByEmail(`${username}@placeholder.user`);
     } catch (error: any) {
       if (error.code !== 'auth/user-not-found') {
         return { error: 'Username is already taken.' };
       }
     }

    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await createUserDocument(user, username);
    
    return { success: true };
  } catch (error: any) {
    if (error.code === 'auth/email-already-in-use') {
      return { error: 'This email is already in use.' };
    }
    return { error: error.message };
  }
}

export async function signInWithEmail(values: z.infer<typeof signInSchema>) {
  const validated = signInSchema.safeParse(values);
  if (!validated.success) {
    return { error: 'Invalid input.' };
  }

  const { email, password } = validated.data;
  try {
    await signInWithEmailAndPassword(auth, email, password);
    return { success: true };
  } catch (error: any) {
    if (error.code === 'auth/invalid-credential') {
        return { error: 'Invalid email or password.' };
    }
    return { error: error.message };
  }
}

export async function signOutUser() {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error: any) {
    return { error: error.message };
  }
}
