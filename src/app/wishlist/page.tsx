"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import AuthModal from "@/components/ui/AuthModal";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { SessionProvider } from "next-auth/react";

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const { addItem } = useCartStore();

  return (
    <SessionProvider>
      <Header />
      <main className="min-h-screen pt-24 pb-16 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold font-serif mb-2">Wishlist</h1>
            <p className="text-gray-500">{items.length} items saved</p>
          </motion.div>

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20 bg-white rounded-3xl shadow-sm"
            >
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={40} className="text-gray-400" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-700 mb-3">Your wishlist is empty</h2>
              <p className="text-gray-500 mb-8">Save your favorite items for later</p>
              <Link href="/products">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-semibold hover:bg-indigo-600 transition-colors"
                >
                  Browse Products
                </motion.button>
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-premium-lg transition-all duration-300"
                >
                  <Link href={`/products/${product._id}`}>
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={product.images[0] || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"}
                        alt={product.name}
                        fill
                        className="object-cover hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                    </div>
                  </Link>
                  <div className="p-5">
                    <Link href={`/products/${product._id}`}>
                      <h3 className="font-semibold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-1">{product.name}</h3>
                    </Link>
                    <p className="text-sm text-gray-500 mt-1">{product.category}</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => {
                            addItem(product);
                            removeItem(product._id);
                          }}
                          className="p-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                        >
                          <ShoppingBag size={16} />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeItem(product._id)}
                          className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <CartDrawer />
      <AuthModal />
    </SessionProvider>
  );
}
