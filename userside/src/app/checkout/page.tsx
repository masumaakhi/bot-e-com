"use client";

import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { createOrder } from "@/lib/mockApi";
import { CheckCircle2, ShoppingBag, Truck, CreditCard } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";

const STEPS = [
  { id: 1, name: "Cart" },
  { id: 2, name: "Shipping" },
  { id: 3, name: "Payment" },
  { id: 4, name: "Review" }
];

export default function CheckoutPage() {
  const { items, subtotal, totalItems, clearCart } = useCart();
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: ""
  });

  // Pre-fill user data
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: prev.fullName || user.name,
        email: prev.email || user.email,
      }));
    }
  }, [user]);

  const [deliveryMethod, setDeliveryMethod] = useState("Inside Dhaka (80)");
  const [paymentMethod, setPaymentMethod] = useState("Cash On Delivery (COD)");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const shipping = deliveryMethod === "Inside Dhaka (80)" ? 80 : 120;
  const discount = 0; // Mocking discount as 0 for checkout simplicity
  const grandTotal = subtotal - discount + shipping;

  if (isLoading) {
    return (
      <main className="flex min-h-screen flex-col w-full bg-surface/30">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-20 px-4">
          <p>Loading...</p>
        </div>
        <Footer />
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main className="flex min-h-screen flex-col w-full bg-surface/30">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-20 px-4">
          <h2 className="text-2xl font-bold mb-4">Please login to continue</h2>
          <p className="text-gray-500 mb-6">You need an account to place an order.</p>
          <Link href="/login" className="bg-brand-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-brand-800 transition-colors">Login / Register</Link>
        </div>
        <Footer />
      </main>
    );
  }

  if (items.length === 0 && !isSubmitting) {
    return (
      <main className="flex min-h-screen flex-col w-full bg-surface/30">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-20 px-4">
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <Link href="/shop" className="text-brand-900 font-bold hover:underline">Return to Shop</Link>
        </div>
        <Footer />
      </main>
    );
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.fullName || !formData.phone || !formData.address) {
      setError("Please fill out all required shipping fields.");
      return;
    }

    setIsSubmitting(true);
    
    try {
      const orderItems = items.map(item => ({
        id: item.id,
        productId: item.productId,
        name: item.product.name,
        image: item.product.image,
        price: item.product.currentPrice,
        quantity: item.quantity,
        color: item.color,
        size: item.size
      }));

      const newOrder = await createOrder({
        items: orderItems,
        subtotal,
        discount,
        shipping,
        total: grandTotal,
        deliveryMethod,
        paymentMethod,
        shippingAddress: formData
      }, user!.id);

      clearCart();
      toast.success("Order placed successfully!");
      router.push(`/order-tracking/${newOrder.id}`);

    } catch (err: any) {
      setError(err.message || "Failed to place order. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col w-full bg-surface/30">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1">
        
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-12 max-w-3xl mx-auto relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -z-10 -translate-y-1/2" />
          {STEPS.map((step) => (
            <div key={step.id} className="flex flex-col items-center gap-2 bg-surface/30 px-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${
                step.id <= 3 ? "bg-brand-900 border-brand-900 text-white" : "bg-white border-border text-gray-400"
              }`}>
                {step.id < 3 ? <CheckCircle2 className="w-5 h-5" /> : step.id}
              </div>
              <span className={`text-xs font-bold uppercase tracking-wider ${step.id <= 3 ? "text-brand-900" : "text-gray-400"}`}>
                {step.name}
              </span>
            </div>
          ))}
        </div>

        <form onSubmit={handlePlaceOrder} className="flex flex-col lg:flex-row gap-10">
          
          {/* Left Column - Forms */}
          <div className="w-full lg:w-2/3 flex flex-col gap-8">
            
            {/* Shipping Address */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-border">
              <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-50 text-brand-900 flex items-center justify-center">1</span>
                Shipping Address
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input 
                    required
                    type="text" 
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    className="w-full h-12 px-4 rounded-xl border border-border bg-surface text-sm focus:outline-none focus:ring-1 focus:ring-brand-900 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number *</label>
                  <input 
                    required
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full h-12 px-4 rounded-xl border border-border bg-surface text-sm focus:outline-none focus:ring-1 focus:ring-brand-900 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full h-12 px-4 rounded-xl border border-border bg-surface text-sm focus:outline-none focus:ring-1 focus:ring-brand-900 transition-all"
                  />
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Full Address *</label>
                  <textarea 
                    required
                    rows={3}
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full p-4 rounded-xl border border-border bg-surface text-sm focus:outline-none focus:ring-1 focus:ring-brand-900 transition-all resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Method */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-border">
              <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-50 text-brand-900 flex items-center justify-center">2</span>
                Delivery Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["Inside Dhaka (80)", "Outside Dhaka (120)"].map(method => (
                  <div 
                    key={method}
                    onClick={() => setDeliveryMethod(method)}
                    className={`p-4 border-2 rounded-xl cursor-pointer flex items-center gap-3 transition-colors ${
                      deliveryMethod === method ? "border-brand-900 bg-brand-50" : "border-border bg-white hover:border-brand-300"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      deliveryMethod === method ? "border-brand-900" : "border-gray-300"
                    }`}>
                      {deliveryMethod === method && <div className="w-2.5 h-2.5 rounded-full bg-brand-900" />}
                    </div>
                    <Truck className="w-5 h-5 text-brand-900" />
                    <span className="font-semibold text-sm">{method}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-border">
              <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-50 text-brand-900 flex items-center justify-center">3</span>
                Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div 
                  onClick={() => setPaymentMethod("Cash On Delivery (COD)")}
                  className={`p-4 border-2 rounded-xl cursor-pointer flex items-center gap-3 transition-colors ${
                    paymentMethod === "Cash On Delivery (COD)" ? "border-brand-900 bg-brand-50" : "border-border bg-white"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center border-brand-900`}>
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-900" />
                  </div>
                  <CreditCard className="w-5 h-5 text-brand-900" />
                  <span className="font-semibold text-sm">Cash On Delivery (COD)</span>
                </div>
                
                {/* Disabled Option Example */}
                <div className="p-4 border border-border rounded-xl flex items-center gap-3 opacity-50 bg-gray-50 cursor-not-allowed">
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                  <CreditCard className="w-5 h-5 text-gray-500" />
                  <span className="font-semibold text-sm text-gray-500">Credit Card (Coming Soon)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column - Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-border sticky top-28">
              <h3 className="text-xl font-bold text-foreground mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto no-scrollbar pr-2">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-surface flex-shrink-0">
                      <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                      <div className="absolute -top-2 -right-2 bg-gray-900 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full z-10">
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm text-foreground line-clamp-1">{item.product.name}</h4>
                      <p className="text-xs text-gray-500">{item.size} • {item.color}</p>
                      <span className="font-bold text-brand-900 text-sm">${(item.product.currentPrice * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-4 mb-8 pt-6 border-t border-border text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-foreground">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping ({deliveryMethod.split(" ")[0]})</span>
                  <span className="font-bold text-foreground">${shipping.toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-border flex justify-between items-center">
                  <span className="text-lg font-bold text-foreground">Grand Total</span>
                  <span className="text-2xl font-bold text-brand-900">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {error && (
               <div className="p-3 mb-4 text-sm font-semibold text-red-600 bg-red-50 rounded-lg border border-red-100">
                 {error}
               </div>
              )}

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 bg-brand-900 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-brand-800 transition-colors shadow-lg shadow-brand-900/20 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" /> Confirm Order
                  </>
                )}
              </button>
            </div>
          </div>
          
        </form>
      </div>

      <Footer />
    </main>
  );
}
