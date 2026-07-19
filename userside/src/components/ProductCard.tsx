"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Star, Heart } from "lucide-react";

export interface Product {
  id: string;
  name: string;
  brand: string;
  currentPrice: number;
  previousPrice?: number;
  rating: number;
  image: string;
  isNew?: boolean;
  colors?: string[];
  colorImages?: Record<string, string>;
}

import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(product.image);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const { addToCart } = useCart();

  const handleColorInteraction = (color: string) => {
    if (product.colorImages && product.colorImages[color]) {
      setActiveImage(product.colorImages[color]);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product, product.colors?.[0] || "Default", "M", 1);
      setIsAdding(false);
    }, 500);
  };

  const discount = product.previousPrice 
    ? Math.round(((product.previousPrice - product.currentPrice) / product.previousPrice) * 100) 
    : null;

  return (
    <div className="group relative bg-white rounded-2xl p-4 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex flex-col h-full border border-transparent hover:border-border">
      {/* Badges */}
      <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
        {product.isNew && (
          <span className="bg-brand-900 text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full">
            New
          </span>
        )}
        {discount && (
          <span className="bg-red-500 text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full">
            -{discount}%
          </span>
        )}
      </div>

      {/* Wishlist Action */}
      <button 
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsWishlisted(!isWishlisted);
        }}
        className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-colors shadow-sm opacity-0 group-hover:opacity-100 duration-300" 
        aria-label="Add to Wishlist"
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
      </button>

      {/* Image Container */}
      <Link href={`/product/${product.id}`} className="relative aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-surface block">
        <Image
          src={activeImage}
          alt={product.name}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-0 right-0 flex justify-center px-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <button 
              onClick={handleAddToCart}
              disabled={isAdding}
              className="w-full bg-white text-brand-900 h-10 rounded-full flex items-center justify-center gap-2 text-sm font-semibold hover:bg-brand-50 transition-colors shadow-sm disabled:opacity-70"
            >
              {isAdding ? (
                <div className="w-4 h-4 border-2 border-brand-900/30 border-t-brand-900 rounded-full animate-spin" />
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
          <span className="text-xs text-gray-500 font-medium tracking-wide uppercase">{product.brand}</span>
          <div className="flex items-center text-accent">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs text-gray-600 ml-1 font-medium">{product.rating.toFixed(1)}</span>
          </div>
        </div>
        
        <Link href={`/product/${product.id}`} className="text-base font-semibold text-foreground hover:text-brand-500 transition-colors mb-2 line-clamp-1">
          {product.name}
        </Link>
        
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-foreground">${product.currentPrice.toFixed(2)}</span>
            {product.previousPrice && (
              <span className="text-sm text-gray-400 line-through">${product.previousPrice.toFixed(2)}</span>
            )}
          </div>
          
          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex gap-1 z-20 relative">
              {product.colors.map((color, idx) => (
                <div 
                  key={idx} 
                  className="w-4 h-4 rounded-full border border-gray-200 cursor-pointer hover:scale-125 transition-transform hover:shadow-sm"
                  style={{ backgroundColor: color }}
                  onMouseEnter={() => handleColorInteraction(color)}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleColorInteraction(color);
                  }}
                  title="View color"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
