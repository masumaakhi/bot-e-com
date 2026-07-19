"use client";

import { fetchOrderById, Order } from "@/lib/mockApi";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle2, Package, Truck, Home } from "lucide-react";
import Image from "next/image";
import { use, useEffect, useState } from "react";

export default function OrderTrackingPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderById(resolvedParams.id).then((res) => {
      setOrder(res || null);
      setLoading(false);
    });
  }, [resolvedParams.id]);

  if (loading) {
    return (
      <main className="flex min-h-screen flex-col w-full bg-surface/30">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">Loading order details...</div>
        <Footer />
      </main>
    );
  }

  if (!order) {
    notFound();
  }

  const timelineSteps = [
    { status: "Pending", icon: CheckCircle2, label: "Order Placed" },
    { status: "Processing", icon: Package, label: "Processing" },
    { status: "Shipped", icon: Truck, label: "Shipped" },
    { status: "Out For Delivery", icon: Truck, label: "Out For Delivery" },
    { status: "Delivered", icon: Home, label: "Delivered" },
  ];

  const currentStepIndex = timelineSteps.findIndex(s => s.status === order.status);
  const activeIndex = currentStepIndex === -1 ? 0 : currentStepIndex;

  return (
    <main className="flex min-h-screen flex-col w-full bg-surface/30">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1">
        
        {/* Header */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Order Confirmed!</h1>
          <p className="text-gray-500">Thank you for your purchase. Your order has been received.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content - Tracking & Items */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Tracking Timeline */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-border">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-lg font-bold text-foreground">Order Status</h2>
                <span className="px-3 py-1 bg-brand-50 text-brand-900 rounded-full text-xs font-bold uppercase tracking-wider">
                  {order.id}
                </span>
              </div>
              
              <div className="relative flex justify-between">
                {/* Connecting Line */}
                <div className="absolute top-5 left-0 w-full h-1 bg-gray-100 -z-10" />
                <div 
                  className="absolute top-5 left-0 h-1 bg-brand-900 -z-10 transition-all duration-1000 ease-in-out" 
                  style={{ width: `${(activeIndex / (timelineSteps.length - 1)) * 100}%` }} 
                />

                {timelineSteps.map((step, index) => {
                  const isActive = index <= activeIndex;
                  const Icon = step.icon;
                  return (
                    <div key={step.status} className="flex flex-col items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-500 ${
                        isActive ? "bg-brand-900 text-white shadow-md shadow-brand-900/30" : "bg-white border-2 border-gray-200 text-gray-300"
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`text-xs sm:text-sm font-bold text-center ${isActive ? "text-brand-900" : "text-gray-400"}`}>
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Ordered Items */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-border">
              <h2 className="text-lg font-bold text-foreground mb-6">Items Ordered</h2>
              <div className="space-y-6">
                {order.items.map(item => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-surface flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-foreground line-clamp-1">{item.name}</h4>
                      <p className="text-sm text-gray-500 mb-1">Color: {item.color} • Size: {item.size}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold text-gray-500">Qty: {item.quantity}</span>
                        <span className="font-bold text-brand-900">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar - Summary & Details */}
          <div className="space-y-8">
            
            {/* Order Summary */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-border">
              <h3 className="text-lg font-bold text-foreground mb-6">Payment Summary</h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-foreground">${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-bold text-foreground">${order.shipping.toFixed(2)}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Discount</span>
                    <span>-${order.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="pt-4 border-t border-border flex justify-between items-center">
                  <span className="font-bold text-foreground">Total Paid</span>
                  <span className="text-xl font-bold text-brand-900">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Shipping Details */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">Delivery Details</h3>
              <div className="text-sm text-gray-600 space-y-2">
                <p><span className="font-bold text-gray-900">Name:</span> {order.shippingAddress.fullName}</p>
                <p><span className="font-bold text-gray-900">Phone:</span> {order.shippingAddress.phone}</p>
                <p><span className="font-bold text-gray-900">Email:</span> {order.shippingAddress.email || "N/A"}</p>
                <p><span className="font-bold text-gray-900">Address:</span> {order.shippingAddress.address}</p>
                <p className="pt-4 mt-4 border-t border-border"><span className="font-bold text-gray-900">Method:</span> {order.deliveryMethod}</p>
                <p><span className="font-bold text-gray-900">Payment:</span> {order.paymentMethod}</p>
              </div>
            </div>

          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
