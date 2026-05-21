import { firebaseCollections } from "@/lib/firebase.config";
import { db, storage } from "./firebase";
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
  updateDoc,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { Product } from "@/types/collection";

const productConverter = {
  toFirestore: (product: Product) => product,
  fromFirestore: (
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions,
  ): Product => {
    const data = snapshot.data(options);
    return {
      id: snapshot.id,
      name: data.name,
      description: data.description,
      sellPrice: data.sellPrice,
      costPrice: data.costPrice,
      stockQuantity: data.stockQuantity,
      categoryId: data.categoryId,
      unit: data.unit,
      imageUrl: data.imageUrl,
    };
  },
};

export const createProduct = async (product: Product, file?: File) => {
  try {
    let downloadURL: string = "";

    if (file) {
      const storageRef = ref(
        storage,
        `${firebaseCollections.PRODUCTS}/${Date.now()}_${file.name}`,
      );
      const snapshot = await uploadBytes(storageRef, file);
      downloadURL = await getDownloadURL(snapshot.ref);
    }

    const productRef = doc(
      db,
      firebaseCollections.PRODUCTS,
      product.id || Date.now().toString(),
    );

    await setDoc(productRef, {
      name: product.name || "",
      description: product.description || "",
      sellPrice: Number(product.sellPrice || 0),
      costPrice: Number(product.costPrice || 0),
      stockQuantity: Number(product.stockQuantity || 0),
      categoryId: product.categoryId || "",
      unit: product.unit || "",
      imageUrl: downloadURL,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return { success: true };
  } catch (error) {
    console.error("Error adding product:", error);
    return { success: false, error };
  }
};

export const editProduct = async (product: Product, file?: File) => {
  try {
    let downloadURL: string | undefined = product.imageUrl;

    // 1. If a new file is provided, upload it and update the imageUrl
    if (file) {
      const storageRef = ref(
        storage,
        `${firebaseCollections.PRODUCTS}/${Date.now()}_${file.name}`,
      );
      const snapshot = await uploadBytes(storageRef, file);
      downloadURL = await getDownloadURL(snapshot.ref);
    }

    if (product.id) {
      const productRef = doc(db, firebaseCollections.PRODUCTS, product.id);

      await updateDoc(productRef, {
        name: product.name || "",
        description: product.description || "",
        sellPrice: Number(product.sellPrice || 0),
        costPrice: Number(product.costPrice || 0),
        stockQuantity: Number(product.stockQuantity || 0),
        categoryId: product.categoryId || "",
        unit: product.unit || "",
        imageUrl: downloadURL,
        updatedAt: serverTimestamp(),
      });

      return { success: true };
    }

    return { success: false };
  } catch (error) {
    console.error("Error updating product:", error);
    return { success: false, error };
  }
};

export const subscribeToProducts = (
  callback: (products: Product[]) => void,
) => {
  const productRef = collection(db, firebaseCollections.PRODUCTS).withConverter(
    productConverter,
  );
  const q = query(productRef, orderBy("name", "asc"));

  return onSnapshot(q, (snapshot) => {
    // Now doc.data() automatically returns a Product object!
    const list = snapshot.docs.map((doc) => doc.data());
    callback(list);
  });
};
