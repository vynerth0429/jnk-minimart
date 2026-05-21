"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import _ from "lodash";

import { Category } from "@/types/collection";
import { createCategory, subscribeToCategories } from "@/lib/categoryService";

// Define what the context holds
interface CategoryContextType {
  categories: Category[];
  loading: boolean;
  categoryMap: _.Dictionary<Category>;
  createCategory: (category: Category) => Promise<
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
const CategoryContext = createContext<CategoryContextType | undefined>(
  undefined,
);

export const CategoryProvider = ({ children }: { children: ReactNode }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const onCreateCategory = async (category: Category) => {
    return await createCategory(category);
  };

  const categoryMap = _.keyBy(categories, "id");

  useEffect(() => {
    // 1. Start the subscription
    const unsubscribe = subscribeToCategories((updatedList) => {
      setCategories(updatedList);
      setLoading(false);
    });

    // 2. IMPORTANT: Cleanup the listener when the user leaves the page
    return () => unsubscribe();
  }, []);

  return (
    <CategoryContext.Provider
      value={{
        categories,
        loading,
        categoryMap,
        createCategory: onCreateCategory,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

// Custom hook for easy access
export const useCategory = () => {
  const context = useContext(CategoryContext);
  if (context === undefined) {
    throw new Error("useCategory must be used within an CategoryProvider");
  }
  return context;
};
