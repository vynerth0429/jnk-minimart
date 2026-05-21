import { firebaseCollections } from "@/lib/firebase.config";
import { db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";

export const isEmailAllowed = async (email: string) => {
  try {
    const userRef = doc(db, firebaseCollections.ALLOWED_USERS, email);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      return false;
    }

    return true;
  } catch (error) {
    return false;
  }
};
