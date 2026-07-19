"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Product } from "@/lib/mockApi";
import { useCart } from "@/context/CartContext";

interface StickyPurchaseBarProps {
  product: Product;
}

export default function StickyPurchaseBar({ product }: StickyPurchaseBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar when scrolled past the main purchase actions (roughly 600px down)
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAdd = () => {
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product, product.colors?.[0] || "Default", "M", 1);
      setIsAdding(false);
    }, 500);
  };

  return (
    <div 
      className={`fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-border shadow-sm z-40 transition-transform duration-300 hidden lg:block ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        
        {/* Product Info */}
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-surface">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-foreground line-clamp-1">{product.name}</h3>
            <span className="text-brand-900 font-bold">${product.currentPrice.toFixed(2)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={handleAdd}
            disabled={!product.inStock || isAdding}
            className="h-10 px-8 bg-brand-900 text-white rounded-lg font-bold text-sm hover:bg-brand-800 transition-colors shadow-md disabled:opacity-70 flex items-center justify-center min-w-[120px]"
          >
            {isAdding ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              "Add to Cart"
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
