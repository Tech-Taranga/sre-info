import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Laptop,
  Printer,
  Camera,
  Wifi,
  Wrench,
  Package,
  CheckCircle,
  Loader,
} from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";

// Map icon names to actual components
const iconMap: { [key: string]: React.ComponentType<any> } = {
  Laptop,
  Printer,
  Camera,
  Wifi,
  Wrench,
  Package,
};

const Index: React.FC = () => {
  const { categories, loading: categoriesLoading } = useCategories();
  const { products, loading: productsLoading } = useProducts();

  const trustBadges = [
    { label: "Sales", icon: "📦" },
    { label: "Installation", icon: "🔧" },
    { label: "Service", icon: "⚙️" },
    { label: "Support", icon: "💬" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3 },
    },
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen md:min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 md:pt-0">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20"
            animate={{
              x: [0, 100, -100, 0],
              y: [0, 50, -50, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
            }}
          />
          <motion.div
            className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20"
            animate={{
              x: [0, -100, 100, 0],
              y: [0, -50, 50, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            {/* Tagline */}
            <motion.div
              variants={itemVariants}
              className="mb-6 md:mb-8"
            >
              <span className="inline-block px-4 py-2 rounded-full bg-primary-100 text-primary font-semibold text-sm md:text-base">
                Welcome to Shri Ram Enterprises
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight"
            >
              <span className="text-primary">Premium Computing</span>
              <br />
              <span className="text-gradient bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Solutions for Your Business
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 md:mb-12"
            >
              Expert sales, professional installation, reliable service, and dedicated support for all your computing and security needs.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/products"
                className="btn-primary flex items-center justify-center gap-2 text-base md:text-lg"
              >
                View Products
                <span>→</span>
              </Link>
              <Link
                to="/contact"
                className="btn-outline flex items-center justify-center gap-2 text-base md:text-lg"
              >
                Contact Us
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
          </div>
        </motion.div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-12 md:py-16 bg-card border-y border-border">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
          >
            {trustBadges.map((badge, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex flex-col items-center text-center"
              >
                <div className="text-4xl md:text-5xl mb-3">{badge.icon}</div>
                <h3 className="font-semibold text-foreground">{badge.label}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Our <span className="text-primary">Categories</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our comprehensive range of products and services tailored for your business needs.
            </p>
          </motion.div>

          {/* Categories Grid */}
          {categoriesLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {categories.map((category, index) => {
                const IconComponent = category.icon ? iconMap[category.icon] : Package;
                return (
                  <CategoryCard
                    key={category.id}
                    category={category}
                    IconComponent={IconComponent}
                    index={index}
                  />
                );
              })}
            </motion.div>
          )}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Featured <span className="text-primary">Products</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our latest and most popular products for your business needs.
            </p>
          </motion.div>

          {/* Products Grid */}
          {productsLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : products.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {products.slice(0, 8).map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </motion.div>
          ) : (
            <div className="flex items-center justify-center py-16">
              <p className="text-muted-foreground text-lg">No products available</p>
            </div>
          )}

          {/* View All CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mt-12 md:mt-16"
          >
            <Link
              to="/products"
              className="btn-primary inline-flex items-center justify-center gap-2 text-base md:text-lg"
            >
              View All Products
              <span>→</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Why Choose <span className="text-primary">Shri Ram?</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience excellence in quality, service, and customer satisfaction.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          >
            {[
              {
                title: "Expert Knowledge",
                description:
                  "Our team has years of experience in the industry, ensuring quality advice and support.",
              },
              {
                title: "Quality Products",
                description:
                  "We source and offer only the best products from trusted manufacturers worldwide.",
              },
              {
                title: "Professional Service",
                description:
                  "From installation to maintenance, our professionals deliver excellence every time.",
              },
              {
                title: "24/7 Support",
                description:
                  "Our dedicated team is always ready to assist you with any queries or concerns.",
              },
              {
                title: "Competitive Pricing",
                description:
                  "Get premium quality products and services at the most competitive prices.",
              },
              {
                title: "On-time Delivery",
                description:
                  "Fast and reliable delivery of products and installation services across the region.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card-premium p-6 md:p-8"
              >
                <motion.div
                  className="w-12 h-12 rounded-lg bg-primary text-white flex items-center justify-center mb-4 text-xl"
                  whileHover={{ scale: 1.1 }}
                >
                  <CheckCircle className="w-6 h-6" />
                </motion.div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 -z-10 gradient-primary opacity-10" />

        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 md:mb-12">
              Contact us today to discuss your computing and security needs. Our team is ready to provide personalized solutions.
            </p>
            <Link
              to="/contact"
              className="btn-primary inline-flex items-center justify-center gap-2 text-base md:text-lg"
            >
              Get in Touch
              <span>→</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
