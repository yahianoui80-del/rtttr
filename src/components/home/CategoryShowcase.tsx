"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { sampleCategories } from "@/data/sample-data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/Animations";

export default function CategoryShowcase() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4">
              Shop by <span className="gradient-text">Category</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Explore our curated categories to find exactly what you&apos;re looking for
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sampleCategories.map((category, index) => (
            <StaggerItem key={category.slug}>
              <Link href={`/products?category=${category.name}`}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="group relative h-80 rounded-3xl overflow-hidden shadow-sm hover:shadow-premium-lg transition-all duration-500"
                >
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-1">{category.name}</h3>
                    <p className="text-white/70 text-sm mb-4">{category.description}</p>
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 text-white text-sm font-medium group-hover:gap-3 transition-all"
                    >
                      Explore
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
