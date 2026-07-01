import { collection, query, where, getDocs, addDoc } from "firebase/firestore";
import { getDb } from "@/firebase/config";

// Firestore collection where user profiles are stored.
const USERS_COLLECTION = "users";

export interface AppUser {
  id: string;
  name: string;
  email: string;
}

/**
 * Create a new user by storing their profile in Firestore.
 * Performs a basic check to ensure the email is not already registered.
 */
export async function createUser(user: { name: string; email: string; password: string }): Promise<AppUser> {
  try {
    const db = getDb();
    const usersRef = collection(db, USERS_COLLECTION);
    
    // Check if user already exists
    const q = query(usersRef, where("email", "==", user.email));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      throw new Error("An account with this email already exists.");
    }

    // Store user profile in Firestore
    const userProfile = {
      name: user.name,
      email: user.email,
      password: user.password, // Basic CRUD requirement (Not for production!)
      createdAt: new Date().toISOString(),
    };
    
    const docRef = await addDoc(usersRef, userProfile);

    return {
      id: docRef.id,
      name: user.name,
      email: user.email,
    };
  } catch (error: any) {
    throw new Error(error.message || "Could not create account.");
  }
}

/**
 * Sign in a user by checking their credentials against the Firestore users collection.
 */
export async function loginUser(email: string, password: string): Promise<AppUser> {
  try {
    const db = getDb();
    const usersRef = collection(db, USERS_COLLECTION);
    
    // Query for a user with the matching email and password
    const q = query(usersRef, where("email", "==", email), where("password", "==", password));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      throw new Error("Incorrect email or password.");
    }
    
    // Get the first matched user document
    const userDoc = querySnapshot.docs[0];
    const data = userDoc.data();

    return {
      id: userDoc.id,
      name: data.name,
      email: data.email,
    };
  } catch (error: any) {
    throw new Error(error.message || "Authentication failed.");
  }
}