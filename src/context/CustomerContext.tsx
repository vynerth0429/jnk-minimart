"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { Customer } from "@/types/collection";
import {
  createCustomer,
  editCustomer,
  subscribeToCustomers,
} from "@/lib/customerService";
import _ from "lodash";

// Define what the context holds
interface CustomerContextType {
  customers: Customer[];
  loading: boolean;
  customerListMap: _.Dictionary<Customer>;
  customerOverview: {
    total: number;
    active: number;
  };
  totalDebtOverview: {
    total: number;
    customerCount: number;
  };
  createCustomer: (customer: Customer) => Promise<
    | {
        success: boolean;
        error?: undefined;
      }
    | {
        success: boolean;
        error: unknown;
      }
  >;
  editCustomer: (customer: Customer) => Promise<
    | {
        success: boolean;
        error?: undefined;
      }
    | {
        success: boolean;
        error: unknown;
      }
  >;
}

// Initialize the context
const CustomerContext = createContext<CustomerContextType | undefined>(
  undefined,
);

export const CustomerProvider = ({ children }: { children: ReactNode }) => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  const onCreateCustomer = async (customer: Customer) => {
    return await createCustomer(customer);
  };

  const onEditCustomer = async (customer: Customer) => {
    return await editCustomer(customer);
  };

  const customerOverview = {
    total: customers.length,
    active: _.filter(customers, (customer) => customer.status === "active")
      .length,
  };

  const totalDebtOverview = {
    total: _.sumBy(customers, "totalDebt"),
    customerCount: _.filter(customers, (customer) => customer.totalDebt > 0)
      .length,
  };

  const customerListMap = _.keyBy(customers, "id");

  useEffect(() => {
    // 1. Start the subscription
    const unsubscribe = subscribeToCustomers((updatedList) => {
      setCustomers(updatedList);
      setLoading(false);
    });

    // 2. IMPORTANT: Cleanup the listener when the user leaves the page
    return () => unsubscribe();
  }, []);

  return (
    <CustomerContext.Provider
      value={{
        customers,
        loading,
        customerListMap,
        customerOverview,
        totalDebtOverview,
        createCustomer: onCreateCustomer,
        editCustomer: onEditCustomer,
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
};

// Custom hook for easy access
export const useCustomer = () => {
  const context = useContext(CustomerContext);
  if (context === undefined) {
    throw new Error("useCustomer must be used within an CustomerProvider");
  }
  return context;
};
