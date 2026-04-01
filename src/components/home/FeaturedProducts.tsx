"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Product } from "@/types";
import ProductCard from "@/components/products/ProductCard";
import { FadeIn } from "@/components/ui/Animations";
import { sampleProducts } from "@/data/sample-data";

const featuredProducts: Product[] = sampleProducts
  .filter((p) => p.featured)
  .slice(0, 8)
  .map((p, i) => ({
    ...p,
    _id: `product-${i}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  })) as Product[];

export default function FeaturedProducts() {
  const products = featuredProducts;

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-100 rounded-full mb-6"
            >
              <Sparkles size={16} className="text-amber-600" />
              <span className="text-sm font-medium text-amber-700">Featured Collection</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4">
              Handpicked <span className="gradient-text">For You</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Discover our editor&apos;s selection of the season&apos;s most coveted pieces
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product, index) => (
            <ProductCard key={product._id} product={product} index={index} />
          ))}
        </div>

        <FadeIn>
          <div className="text-center">
            <Link href="/products">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-2xl font-semibold hover:bg-indigo-600 transition-all duration-300 shadow-premium"
              >
                View All Products
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
