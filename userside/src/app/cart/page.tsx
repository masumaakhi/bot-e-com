"use client";

import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useState } from "react";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal, totalItems } = useCart();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");

  const shipping = totalItems > 0 ? 80 : 0; // Default flat rate inside dhaka
  const grandTotal = subtotal - discount + shipping;

  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === "BOTBARI10") {
      setDiscount(subtotal * 0.1);
      setCouponMsg("Coupon applied successfully! 10% off.");
    } else {
      setDiscount(0);
      setCouponMsg("Invalid or expired coupon.");
    }
  };

  return (
    <main className="flex min-h-screen flex-col w-full bg-surface/30">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1">
        <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl shadow-sm border border-border">
            <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="w-10 h-10 text-brand-900" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Your Cart is Empty</h2>
            <p className="text-gray-500 mb-8 text-center max-w-md">
              Looks like you haven't added anything to your cart yet. Explore our latest collections.
            </p>
            <Link 
              href="/shop" 
              className="px-8 py-4 bg-brand-900 text-white rounded-xl font-bold hover:bg-brand-800 transition-colors shadow-md"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Cart Items List */}
            <div className="w-full lg:w-2/3 flex flex-col gap-6">
              {items.map((item) => (
                <div key={item.id} className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-border flex flex-col sm:flex-row gap-6 items-start sm:items-center animate-in slide-in-from-bottom-4 duration-300">
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-surface flex-shrink-0">
                    <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                  </div>
                  
                  <div className="flex-1 flex flex-col w-full">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-lg text-foreground line-clamp-1">{item.product.name}</h3>
                      <span className="font-bold text-brand-900 text-lg">${(item.product.currentPrice * item.quantity).toFixed(2)}</span>
                    </div>
                    <span className="text-sm text-gray-500 uppercase tracking-wider font-bold mb-3">{item.product.brand}</span>
                    
                    <div className="flex gap-4 text-sm text-gray-600 mb-6">
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border border-border" style={{ backgroundColor: item.color }} />
                        <span className="capitalize">Color</span>
                      </div>
                      <div className="w-px h-4 bg-border" />
                      <span>Size: <span className="font-bold text-foreground">{item.size}</span></span>
                    </div>

                    <div className="flex items-center justify-between mt-auto">
                      {/* Quantity */}
                      <div className="flex items-center border border-border rounded-lg bg-surface w-32 h-10">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-brand-900 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="flex-1 text-center font-bold text-brand-900 text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-brand-900 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-1/3">
              <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-border sticky top-28">
                <h3 className="text-xl font-bold text-foreground mb-6">Order Summary</h3>
                
                {/* Coupon */}
                <div className="mb-6 pb-6 border-b border-border">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Coupon Code (e.g. BOTBARI10)" 
                      className="flex-1 h-12 px-4 rounded-xl border border-border bg-surface text-sm focus:outline-none focus:ring-1 focus:ring-brand-900 transition-all"
                    />
                    <button 
                      onClick={handleApplyCoupon}
                      className="h-12 px-6 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {couponMsg && (
                    <p className={`text-xs mt-2 font-medium ${discount > 0 ? "text-green-600" : "text-red-500"}`}>
                      {couponMsg}
                    </p>
                  )}
                </div>

                {/* Totals */}
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-bold text-foreground">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-bold text-foreground">${shipping.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600 font-medium">
                      <span>Discount</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="pt-4 border-t border-border flex justify-between items-center">
                    <span className="text-lg font-bold text-foreground">Grand Total</span>
                    <span className="text-2xl font-bold text-brand-900">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <Link 
                  href="/checkout"
                  className="w-full h-14 bg-brand-900 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-brand-800 transition-colors shadow-lg shadow-brand-900/20"
                >
                  Proceed to Checkout <ArrowRight className="w-5 h-5" />
                </Link>
                
                <div className="mt-4 text-center">
                  <Link href="/shop" className="text-sm font-semibold text-gray-500 hover:text-brand-900 underline transition-colors">
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
