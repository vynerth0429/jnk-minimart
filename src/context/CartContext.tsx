"use client";

import { createContext, useContext, useState, ReactNode } from "react";

import _ from "lodash";
import { useProduct } from "@/context/ProductContext";
import { Customer, Product } from "@/types/collection";
import { useCustomer } from "@/context/CustomerContext";

// Define what the context holds

type paymentOptionType = "cash" | "credit";

interface CartContextType {
  selectedProductCount: {
    [id: string]: number;
  };
  productIds: string[];
  productList: Product[];
  productCountOverview: {
    selectedCount: number;
    productSum: number;
  };
  cartCustomers: Customer[];
  cartCustomerId?: string;
  cartCustomer?: Customer;
  paymentOption: paymentOptionType;
  addProductToCart: (id: string, count: number) => void;
  updateCustomerId: (id?: string) => void;
  setPaymentOption: (option: paymentOptionType) => void;
}

// Initialize the context
const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { productListMap } = useProduct();
  const { customers, customerListMap } = useCustomer();

  const [selectedProductCount, setSelectedProductCount] = useState<{
    [key: string]: number;
  }>({});
  const [customerId, setCustomerId] = useState<string | undefined>();
  const [paymentOption, setPaymentOption] = useState<paymentOptionType>("cash");

  const productIds = _.chain(selectedProductCount)
    .pickBy((value) => !!value)
    .keys()
    .value();

  const productList = _.map(productIds, (id) => productListMap[id]);

  const productSum = _.sumBy(productList, (product) => {
    if (!product?.id) {
      return 0;
    } else {
      return product.sellPrice * (selectedProductCount[product.id] || 0);
    }
  });

  const productCountOverview = {
    selectedCount: productIds.length,
    productSum: productSum,
  };

  const cartCustomer = customerId ? customerListMap[customerId] : undefined;

  const addProductToCart = async (id: string, count: number) => {
    setSelectedProductCount((productCountMap) => {
      productCountMap[id] = count || 0;

      return {
        ...productCountMap,
        [id]: count || 0,
      };
    });
  };

  const updateCustomerId = (id?: string) => {
    setCustomerId(id);
  };

  return (
    <CartContext.Provider
      value={{
        selectedProductCount,
        productCountOverview,
        productIds,
        productList,
        cartCustomerId: customerId,
        cartCustomers: customers,
        cartCustomer,
        addProductToCart,
        updateCustomerId,
        paymentOption,
        setPaymentOption,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook for easy access
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within an CartProvider");
  }
  return context;
};
