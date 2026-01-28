import { useState, useEffect } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface Product {
  id: string;
  categoryId: number;
  productID: string;
  productName: string;
  product_description: string;
  productImage: string;
  isVisible: boolean;
  [key: string]: any;
}

export const useProducts = (categoryId?: number) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        
        let q;
        if (categoryId) {
          q = query(
            collection(db, "products"),
            where("isVisible", "==", true),
            where("categoryId", "==", categoryId)
          );
        } else {
          q = query(
            collection(db, "products"),
            where("isVisible", "==", true)
          );
        }

        const querySnapshot = await getDocs(q);

        const fetchedProducts: Product[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data() as any;
          fetchedProducts.push({
            id: doc.id,
            categoryId: data.categoryId || 0,
            productID: data.productID || "",
            productName: data.productName || "",
            product_description: data.product_description || "",
            productImage: data.productImage || "",
            isVisible: data.isVisible || false,
            ...data,
          });
        });

        setProducts(fetchedProducts);
        setError(null);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to fetch products";
        setError(errorMessage);
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId]);

  return { products, loading, error };
};
