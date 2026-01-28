import { useState, useEffect } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface Category {
  id: string;
  categoryId: number;
  categoryName: string;
  description: string;
  isVisible: boolean;
  icon?: string;
  color?: string;
  href?: string;
}

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const q = query(collection(db, "categories"), where("isVisible", "==", true));
        const querySnapshot = await getDocs(q);
        
        const fetchedCategories: Category[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          fetchedCategories.push({
            id: doc.id,
            categoryId: data.categoryId,
            categoryName: data.categoryName,
            description: data.description,
            isVisible: data.isVisible,
            icon: data.icon,
            color: data.color || "from-blue-500 to-blue-600",
            href: `/products?category=${data.categoryName.toLowerCase().replace(/\s+/g, "-")}`,
          });
        });

        // Sort by categoryId
        fetchedCategories.sort((a, b) => a.categoryId - b.categoryId);
        setCategories(fetchedCategories);
        setError(null);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to fetch categories";
        setError(errorMessage);
        console.error("Error fetching categories:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading, error };
};
