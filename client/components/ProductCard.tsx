import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Eye, Package } from "lucide-react";
import { Product } from "@/hooks/useProducts";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Convert various URL formats to usable image URL
  const getImageUrl = (url: string | undefined) => {
    if (!url) return null;

    // Handle Firebase Cloud Storage URLs
    if (url.includes("firebasestorage.googleapis.com") || url.includes("firebase")) {
      return url;
    }

    // Handle Google Drive URLs
    if (url.includes("drive.google.com")) {
      // Extract file ID from different Google Drive URL formats
      let fileId = null;

      // Format: https://drive.google.com/file/d/FILE_ID/view
      if (url.includes("/file/d/")) {
        fileId = url.split("/file/d/")[1]?.split("/")[0];
      }
      // Format: https://drive.google.com/uc?export=view&id=FILE_ID
      else if (url.includes("id=")) {
        const match = url.match(/[?&]id=([^&]+)/);
        fileId = match?.[1];
      }

      if (fileId) {
        // Use a CORS proxy to bypass Google Drive's CORS restrictions
        const driveUrl = `https://drive.google.com/uc?export=view&id=${fileId}`;
        // Using images.weserv.nl as a free image proxy service
        return `https://images.weserv.nl/?url=${encodeURIComponent(driveUrl)}&output=webp&q=80`;
      }
    }

    // Return URL as-is for other formats
    return url;
  };

  const imageUrl = getImageUrl(product.productImage);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
      viewport={{ once: true }}
      className="group h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to="/products" className="block h-full">
        <motion.div
          whileHover={{ y: -8 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          <div className="card-premium h-full flex flex-col overflow-hidden relative">
            {/* Image Container */}
            <div className="relative w-full h-56 md:h-64 bg-gradient-to-br from-muted to-muted-foreground/10 overflow-hidden flex items-center justify-center group">
              {imageError || !imageUrl ? (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                  <Package className="w-12 h-12 text-muted-foreground mb-2" />
                  <p className="text-xs text-muted-foreground text-center px-2">No image available</p>
                </div>
              ) : (
                <motion.img
                  src={imageUrl}
                  alt={product.productName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  onError={() => setImageError(true)}
                />
              )}

              {/* Overlay */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-transparent flex items-center justify-center gap-3 z-20 backdrop-blur-sm"
                  >
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
                    >
                      <Eye className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="absolute top-3 right-3 z-10 bg-gradient-to-r from-primary to-accent text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg"
              >
                Popular
              </motion.div>
            </div>

            {/* Content */}
            <div className="p-4 md:p-6 flex flex-col flex-grow">
              {/* Product Name */}
              <h3 className="text-base md:text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                {product.productName}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
                {product.product_description}
              </p>

              {/* CTA */}
              <motion.div
                whileHover={{ gap: 6 }}
                className="inline-flex items-center gap-2 text-primary font-semibold text-sm"
              >
                View Details
                <span>→</span>
              </motion.div>
            </div>

            {/* Bottom accent line */}
            <motion.div
              layoutId={`accent-${product.id}`}
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.3 }}
              className="h-1.5 bg-gradient-to-r from-primary via-accent to-primary shadow-lg"
            />
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
