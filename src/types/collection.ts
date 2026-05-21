import { Timestamp } from "firebase/firestore";

export interface Product {
  id?: string;
  name: string;
  description?: string;
  sellPrice: number;
  costPrice: number;
  stockQuantity?: number;
  categoryId?: string;
  unit?: string;
  imageUrl?: string;
}

export interface Category {
  id?: string;
  name: string;
}

export interface Customer {
  id?: string;
  name: string;
  phoneNumber?: string;
  totalDebt: number;
  status: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  lastTransactionDate?: Timestamp;
}

export type LedgerEntryType = "PURCHASE" | "PAYMENT" | "ADJUSTMENT";

interface LedgerBase {
  id?: string;
  timestamp?: Timestamp;
  amount: number;
  balanceAfter: number;
  note?: string;
}

interface PurchaseEntry extends LedgerBase {
  type: "PURCHASE";
  transactionId: string;
}

interface PaymentEntry extends LedgerBase {
  type: "PAYMENT";
  transactionId?: never;
}

interface AdjustmentEntry extends LedgerBase {
  type: "ADJUSTMENT";
  reason: string;
}

export type LedgerEntry = PurchaseEntry | PaymentEntry | AdjustmentEntry;
