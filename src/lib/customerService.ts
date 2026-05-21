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
  updateDoc,
} from "firebase/firestore";
import { Customer } from "@/types/collection";

const customerConverter = {
  toFirestore: (customer: Customer) => customer,
  fromFirestore: (
    snapshot: QueryDocumentSnapshot,
    options: SnapshotOptions,
  ): Customer => {
    const data = snapshot.data(options);
    return {
      id: snapshot.id,
      name: data.name,
      phoneNumber: data.phoneNumber,
      totalDebt: data.totalDebt,
      status: data.status,
    };
  },
};

export const createCustomer = async (customer: Customer) => {
  try {
    const customerRef = doc(
      db,
      firebaseCollections.CUSTOMERS,
      customer.id || Date.now().toString(),
    );

    await setDoc(customerRef, {
      name: customer.name || "",
      phoneNumber: customer.phoneNumber || "",
      totalDebt: Number(customer.totalDebt || 0),
      status: customer.phoneNumber || "active",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return { success: true };
  } catch (error) {
    console.error("Error adding customer:", error);
    return { success: false, error };
  }
};

export const editCustomer = async (customer: Customer) => {
  try {
    if (customer.id) {
      const customerRef = doc(db, firebaseCollections.CUSTOMERS, customer.id);

      await updateDoc(customerRef, {
        name: customer.name || "",
        phoneNumber: customer.phoneNumber || "",
        totalDebt: Number(customer.totalDebt || 0),
        status: customer.phoneNumber || "active",
        updatedAt: serverTimestamp(),
      });

      return { success: true };
    }

    return { success: false };
  } catch (error) {
    console.error("Error updating customer:", error);
    return { success: false, error };
  }
};

export const subscribeToCustomers = (
  callback: (customers: Customer[]) => void,
) => {
  const customerRef = collection(
    db,
    firebaseCollections.CUSTOMERS,
  ).withConverter(customerConverter);
  const q = query(customerRef, orderBy("name", "asc"));

  return onSnapshot(q, (snapshot) => {
    // Now doc.data() automatically returns a Customer object!
    const list = snapshot.docs.map((doc) => doc.data());
    callback(list);
  });
};
