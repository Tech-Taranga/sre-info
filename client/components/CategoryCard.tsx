import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Category } from "@/hooks/useCategories";

interface CategoryCardProps {
  category: Category;
  IconComponent: React.ComponentType<any>;
  index?: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, IconComponent, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group h-full"
    >
      <Link to={category.href || "/products"} className="block h-full">
        <motion.div
          whileHover={{ y: -8 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          <div className="card-premium h-full flex flex-col overflow-hidden relative">
            {/* Gradient Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />

            {/* Content */}
            <div className="relative p-6 md:p-8 flex flex-col items-center text-center flex-grow">
              {/* Icon Container */}
              <motion.div
                className={`w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 text-white shadow-lg group-hover:shadow-xl transition-all duration-300 relative z-10`}
                whileHover={{ scale: 1.15, rotate: 10 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <IconComponent className="w-10 h-10 md:w-12 md:h-12" />
              </motion.div>

              {/* Category Name */}
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
                {category.categoryName}
              </h3>

              {/* Description */}
              <p className="text-sm md:text-base text-muted-foreground mb-6 flex-grow leading-relaxed">
                {category.description}
              </p>

              {/* CTA Button */}
              <motion.div
                className="inline-flex items-center gap-2 text-primary font-semibold px-4 py-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-all"
                whileHover={{ gap: 8 }}
              >
                Explore
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </div>

            {/* Border gradient effect */}
            <div className={`absolute inset-0 rounded-2xl border border-gradient-to-r ${category.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;
