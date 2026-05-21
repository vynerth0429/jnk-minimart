"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { Product } from "@/types/collection";
import {
  createProduct,
  editProduct,
  subscribeToProducts,
} from "@/lib/productService";
import _ from "lodash";

// Define what the context holds
interface ProductContextType {
  products: Product[];
  loading: boolean;
  productListMap: _.Dictionary<Product>;
  productCategoryCountMap: _.Dictionary<number>;
  createProduct: (
    product: Product,
    file?: File,
  ) => Promise<
    | {
        success: boolean;
        error?: undefined;
      }
    | {
        success: boolean;
        error: unknown;
      }
  >;
  editProduct: (
    product: Product,
    file?: File,
  ) => Promise<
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
const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const onCreateProduct = async (product: Product, file?: File) => {
    return await createProduct(product, file);
  };

  const onEditProduct = async (product: Product, file?: File) => {
    return await editProduct(product, file);
  };

  const productListMap = _.keyBy(products, "id");

  const productCategoryCountMap = _.countBy(products, "categoryId");

  useEffect(() => {
    // 1. Start the subscription
    const unsubscribe = subscribeToProducts((updatedList) => {
      setProducts(updatedList);
      setLoading(false);
    });

    // 2. IMPORTANT: Cleanup the listener when the user leaves the page
    return () => unsubscribe();
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        productListMap,
        productCategoryCountMap,
        createProduct: onCreateProduct,
        editProduct: onEditProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

// Custom hook for easy access
export const useProduct = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error("useProduct must be used within an ProductProvider");
  }
  return context;
};
