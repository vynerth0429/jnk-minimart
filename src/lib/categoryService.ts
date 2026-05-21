import { firebaseCollections } from "@/lib/firebase.config";
import { db } from "./firebase";
import {
  doc,
  setDoc,
  collection,
  serverTimestamp,
  query,
  onSnapshot,
  orderBy,
  QueryDocumentSnapshot,
  SnapshotOptions,
} from "firebase/firestore";
import { Category } from "@/types/collection";

const categoryConverter = {
  toFirestore: (category: Category) => category,
  fromFirestore: (
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions,
  ): Category => {
    const data = snapshot.data(options);
    return {
      id: snapshot.id,
      name: data.name,
    };
  },
};

export const createCategory = async (category: Category) => {
  try {
    const categoryRef = doc(
      db,
      firebaseCollections.CATEGORIES,
      category.id || Date.now().toString(),
    );

    await setDoc(categoryRef, {
      name: category.name || "",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return { success: true };
  } catch (error) {
    console.error("Error adding category:", error);
    return { success: false, error };
  }
};

export const subscribeToCategories = (
  callback: (categories: Category[]) => void,
) => {
  const categoryRef = collection(
    db,
    firebaseCollections.CATEGORIES,
  ).withConverter(categoryConverter);
  const q = query(categoryRef, orderBy("name", "asc"));

  return onSnapshot(q, (snapshot) => {
    // Now doc.data() automatically returns a Category object!
    const list = snapshot.docs.map((doc) => doc.data());
    callback(list);
  });
};
