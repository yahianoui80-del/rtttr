"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { CreditCard, MapPin, Check, ChevronLeft, Lock, ShoppingBag } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCartStore } from "@/store/cartStore";
import { SessionProvider } from "next-auth/react";

type Step = "shipping" | "payment" | "confirmation";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const [step, setStep] = useState<Step>("shipping");
  const [orderNumber] = useState(() => `LX${Date.now().toString().slice(-8)}`);
  const [shippingData, setShippingData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
  });

  const subtotal = totalPrice();
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("confirmation");
    clearCart();
  };

  if (items.length === 0 && step !== "confirmation") {
    return (
      <SessionProvider>
        <Header />
        <main className="min-h-screen pt-24 pb-16 bg-gray-50/50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={40} className="text-gray-400" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-3">Your cart is empty</h2>
            <Link href="/products">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-semibold mt-4"
              >
                Browse Products
              </motion.button>
            </Link>
          </div>
        </main>
        <Footer />
      </SessionProvider>
    );
  }

  return (
    <SessionProvider>
      <Header />
      <main className="min-h-screen pt-24 pb-16 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 mb-8">
              {["shipping", "payment", "confirmation"].map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step === s ? "bg-indigo-600 text-white" : i < ["shipping", "payment", "confirmation"].indexOf(step) ? "bg-green-500 text-white" : "bg-gray-200 text-gray-500"
                  }`}>
                    {i < ["shipping", "payment", "confirmation"].indexOf(step) ? <Check size={16} /> : i + 1}
                  </div>
                  <span className={`text-sm font-medium capitalize ${step === s ? "text-gray-900" : "text-gray-400"}`}>{s}</span>
                  {i < 2 && <div className={`w-16 h-0.5 ${i < ["shipping", "payment", "confirmation"].indexOf(step) ? "bg-green-500" : "bg-gray-200"}`} />}
                </div>
              ))}
            </div>
          </motion.div>

          {step === "confirmation" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20 bg-white rounded-3xl shadow-sm max-w-lg mx-auto"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 15 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Check size={40} className="text-green-600" />
              </motion.div>
              <h2 className="text-3xl font-bold font-serif mb-3">Order Confirmed!</h2>
              <p className="text-gray-500 mb-2">Thank you for your purchase</p>
              <p className="text-sm text-gray-400 mb-8">Order #{orderNumber}</p>
              <Link href="/products">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-semibold"
                >
                  Continue Shopping
                </motion.button>
              </Link>
            </motion.div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {step === "shipping" && (
                  <motion.form
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onSubmit={handleShippingSubmit}
                    className="bg-white rounded-2xl p-8 shadow-sm"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <MapPin size={24} className="text-indigo-600" />
                      <h2 className="text-xl font-semibold">Shipping Address</h2>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                        <input required value={shippingData.firstName} onChange={(e) => setShippingData({ ...shippingData, firstName: e.target.value })} className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                        <input required value={shippingData.lastName} onChange={(e) => setShippingData({ ...shippingData, lastName: e.target.value })} className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input required type="email" value={shippingData.email} onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })} className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <input required value={shippingData.phone} onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })} className="input-field" />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                        <input required value={shippingData.address} onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })} className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                        <input required value={shippingData.city} onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })} className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                        <input required value={shippingData.state} onChange={(e) => setShippingData({ ...shippingData, state: e.target.value })} className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                        <input required value={shippingData.zipCode} onChange={(e) => setShippingData({ ...shippingData, zipCode: e.target.value })} className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                        <select value={shippingData.country} onChange={(e) => setShippingData({ ...shippingData, country: e.target.value })} className="input-field">
                          <option>United States</option>
                          <option>Canada</option>
                          <option>United Kingdom</option>
                        </select>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full mt-6 py-4 bg-gray-900 text-white rounded-2xl font-semibold hover:bg-indigo-600 transition-colors"
                    >
                      Continue to Payment
                    </motion.button>
                  </motion.form>
                )}

                {step === "payment" && (
                  <motion.form
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onSubmit={handlePaymentSubmit}
                    className="bg-white rounded-2xl p-8 shadow-sm"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <CreditCard size={24} className="text-indigo-600" />
                      <h2 className="text-xl font-semibold">Payment Method</h2>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                        <input required placeholder="4242 4242 4242 4242" className="input-field" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                          <input required placeholder="MM/YY" className="input-field" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                          <input required placeholder="123" className="input-field" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name on Card</label>
                        <input required className="input-field" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
                      <Lock size={14} />
                      Your payment information is encrypted and secure
                    </div>
                    <div className="flex gap-4 mt-6">
                      <button type="button" onClick={() => setStep("shipping")} className="flex-1 py-4 border-2 border-gray-200 rounded-2xl font-semibold hover:border-gray-300 transition-colors">
                        Back
                      </button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="flex-1 py-4 bg-gray-900 text-white rounded-2xl font-semibold hover:bg-indigo-600 transition-colors"
                      >
                        Place Order
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl p-6 shadow-sm h-fit sticky top-28"
              >
                <h3 className="text-lg font-semibold mb-6">Order Summary</h3>
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.product._id} className="flex gap-3">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <Image src={item.product.images[0] || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100"} alt={item.product.name} fill className="object-cover" sizes="64px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.product.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Shipping</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-100 pt-3 flex justify-between font-semibold">
                    <span>Total</span>
                    <span className="text-xl">${total.toFixed(2)}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </SessionProvider>
  );
}
