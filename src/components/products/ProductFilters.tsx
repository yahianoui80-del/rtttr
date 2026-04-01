"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown, Star } from "lucide-react";

interface ProductFiltersProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  minRating: number;
  onRatingChange: (rating: number) => void;
  onClear: () => void;
}

export default function ProductFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  minRating,
  onRatingChange,
  onClear,
}: ProductFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  const hasFilters = selectedCategory !== "" || priceRange[0] > 0 || priceRange[1] < 2000 || minRating > 0;

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl hover:border-indigo-300 transition-colors shadow-sm"
        >
          <SlidersHorizontal size={18} />
          <span className="font-medium text-sm">Filters</span>
          <ChevronDown size={16} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </motion.button>

        {hasFilters && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={onClear}
            className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600 transition-colors"
          >
            <X size={16} />
            Clear filters
          </motion.button>
        )}
      </div>

      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h4 className="font-semibold text-sm mb-3 text-gray-700">Category</h4>
            <div className="flex flex-wrap gap-2">
              {["All", ...categories].map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onCategoryChange(category === "All" ? "" : category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    (category === "All" && !selectedCategory) || selectedCategory === category
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3 text-gray-700">Price Range</h4>
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => onPriceChange([Number(e.target.value), priceRange[1]])}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
                placeholder="Min"
              />
              <span className="text-gray-400">-</span>
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => onPriceChange([priceRange[0], Number(e.target.value)])}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
                placeholder="Max"
              />
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3 text-gray-700">Minimum Rating</h4>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <motion.button
                  key={rating}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onRatingChange(rating === minRating ? 0 : rating)}
                  className={`p-2 rounded-lg transition-all ${
                    rating <= minRating
                      ? "bg-amber-50 text-amber-500"
                      : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                  }`}
                >
                  <Star size={18} fill={rating <= minRating ? "currentColor" : "none"} />
                </motion.button>
              ))}
              <span className="text-sm text-gray-500 ml-2">
                {minRating > 0 ? `${minRating}+ stars` : "Any"}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
