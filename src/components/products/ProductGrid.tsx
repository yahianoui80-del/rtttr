"use client";

import { motion } from "framer-motion";
import { Product } from "@/types";
import ProductCard from "./ProductCard";
import { StaggerContainer, StaggerItem } from "@/components/ui/Animations";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product, index) => (
        <StaggerItem key={product._id}>
          <ProductCard product={product} index={index} />
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
