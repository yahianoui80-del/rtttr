"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap, Shield, Truck, HeadphonesIcon } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/Animations";

const features = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over $100" },
  { icon: Shield, title: "Secure Payment", desc: "100% encrypted transactions" },
  { icon: HeadphonesIcon, title: "24/7 Support", desc: "Always here to help" },
  { icon: Zap, title: "Fast Delivery", desc: "2-5 business days" },
];

export default function PromoBanner() {
  return (
    <section className="py-24 bg-gray-950 text-white overflow-hidden relative">
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] border border-white/5 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/2 -left-1/4 w-[600px] h-[600px] border border-white/5 rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full mb-6"
              >
                <Zap size={16} className="text-amber-400" />
                <span className="text-sm font-medium">Limited Time Offer</span>
              </motion.div>
              <h2 className="text-4xl md:text-6xl font-bold font-serif mb-6 leading-tight">
                Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">25% Off</span>
                <br />Your First Order
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-lg">
                Sign up today and unlock exclusive member pricing on our entire collection.
                Premium quality, unbeatable prices.
              </p>
              <Link href="/products">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl font-semibold text-lg shadow-premium-lg hover:shadow-amber-500/25 transition-all"
                >
                  Shop the Sale
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-2 gap-4">
            {features.map((feature, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all"
                >
                  <feature.icon size={28} className="text-indigo-400 mb-4" />
                  <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                  <p className="text-gray-500 text-sm">{feature.desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
