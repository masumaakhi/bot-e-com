"use client";

import { Heart, ShoppingBag } from "lucide-react";
import { Product } from "@/lib/mockApi";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

interface MobileBottomBarProps {
  product: Product;
}

export default function MobileBottomBar({ product }: MobileBottomBarProps) {
  const { addToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product, product.colors?.[0] || "Default", "M", 1);
      setIsAdding(false);
    }, 500);
  };

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-border p-4 z-40 lg:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex items-center gap-3">
        
        <div className="flex flex-col flex-shrink-0">
          <span className="text-xs text-gray-500 font-medium">Total Price</span>
          <span className="text-lg font-bold text-brand-900">${product.currentPrice.toFixed(2)}</span>
        </div>

        <div className="flex-1 flex items-center justify-end gap-3">
          <button 
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="w-12 h-12 rounded-xl border border-border flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors bg-surface"
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
          </button>
          
          <button 
            onClick={handleAdd}
            disabled={!product.inStock || isAdding}
            className="flex-1 max-w-[200px] h-12 bg-brand-900 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-brand-800 transition-colors shadow-md disabled:opacity-70"
          >
            {isAdding ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" /> Add to Cart
              </>
            )}
          </button>
        </div>
        
      </div>
    </div>
  );
}
