import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Category } from "@/hooks/useCategories";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategoryId: number;
  onCategoryChange: (categoryId: number) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategoryId,
  onCategoryChange,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [categories]);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      const newScrollLeft =
        scrollContainerRef.current.scrollLeft +
        (direction === "left" ? -scrollAmount : scrollAmount);
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });
      setTimeout(checkScroll, 50);
    }
  };

  return (
    <div className="bg-card border-b border-border sticky top-16 z-40">
      <div className="container mx-auto px-4 sm:px-6 py-6">
        <div className="relative group">
          {/* Left Scroll Button */}
          {canScrollLeft && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-gradient-to-r from-card via-card to-transparent hover:from-card hover:via-primary-50 transition-all duration-200 rounded-r-lg"
            >
              <ChevronLeft className="w-5 h-5 text-primary" />
            </motion.button>
          )}

          {/* Categories Scroll Container */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex gap-3 overflow-x-auto scroll-smooth pb-2 px-12 md:px-0"
            style={{ scrollBehavior: "smooth" }}
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => onCategoryChange(category.categoryId)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex-shrink-0 px-6 py-3 rounded-full font-semibold transition-all duration-200 whitespace-nowrap ${
                  selectedCategoryId === category.categoryId
                    ? "bg-primary text-white shadow-lg"
                    : "bg-primary-50 text-primary hover:bg-primary-100"
                }`}
              >
                {category.categoryName}
              </motion.button>
            ))}
          </div>

          {/* Right Scroll Button */}
          {canScrollRight && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-gradient-to-l from-card via-card to-transparent hover:from-card hover:via-primary-50 transition-all duration-200 rounded-l-lg"
            >
              <ChevronRight className="w-5 h-5 text-primary" />
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;
