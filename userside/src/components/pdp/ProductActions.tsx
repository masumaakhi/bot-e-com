"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { Product } from "@/lib/mockApi";
import { useCart } from "@/context/CartContext";

interface ProductActionsProps {
  product: Product;
}

export default function ProductActions({ product }: ProductActionsProps) {
  const router = useRouter();
  const [selectedColor, setSelectedColor] = useState<string>(product.colors?.[0] || "");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const { addToCart } = useCart();

  const colorsWithNames: Record<string, string> = {
    "#000000": "Black", "#ffffff": "White", "#0000ff": "Blue", 
    "#008000": "Green", "#ff0000": "Red", "#d4a373": "Tan", 
    "#e5e5dc": "Beige", "#8b4513": "Brown"
  };

  const handleAdd = () => {
    if (!selectedSize) {
      alert("Please select a size first");
      return;
    }
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product, selectedColor, selectedSize, quantity);
      setIsAdding(false);
    }, 800);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert("Please select a size first");
      return;
    }
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product, selectedColor, selectedSize, quantity);
      router.push("/checkout");
    }, 500);
  };

  return (
    <div className="flex flex-col gap-8 mb-8 border-b border-border pb-8">
      
      {/* Colors */}
      {product.colors && product.colors.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-brand-900 uppercase tracking-wider">Color</h3>
            <span className="text-sm font-medium text-gray-500">{colorsWithNames[selectedColor] || selectedColor}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {product.colors.map(color => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center ${
                  selectedColor === color ? 'border-brand-900 scale-110 shadow-md' : 'border-transparent hover:scale-110 shadow-sm'
                }`}
                style={{ backgroundColor: color }}
                title={colorsWithNames[color] || color}
                aria-label={`Select color ${colorsWithNames[color] || color}`}
              >
                {selectedColor === color && (
                  <Check className={`w-4 h-4 ${color === '#ffffff' ? 'text-black' : 'text-white'}`} />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sizes */}
      {product.sizes && product.sizes.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-brand-900 uppercase tracking-wider">Size</h3>
            <button className="text-xs text-gray-500 underline hover:text-brand-900 transition-colors">
              Size Guide
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {/* Hardcode a few typical sizes to show disabled states. Real app would use product.sizes vs availableInventory */}
            {["XS", "S", "M", "L", "XL", "XXL"].map(size => {
              const isAvailable = (product.sizes ?? []).includes(size);
              return (
                <button
                  key={size}
                  disabled={!isAvailable}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[2.5rem] h-10 px-3 rounded-lg border flex items-center justify-center text-xs font-semibold transition-all ${
                    !isAvailable 
                      ? 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed line-through decoration-gray-300' 
                      : selectedSize === size 
                        ? 'border-brand-900 bg-brand-900 text-white shadow-sm' 
                        : 'border-border bg-white text-gray-600 hover:border-gray-400'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quantity & Actions Row */}
      <div className="flex flex-col sm:flex-row gap-3 mt-2">
        {/* Quantity */}
        <div className="flex items-center justify-between border border-border rounded-lg px-3 h-12 bg-white sm:w-1/4">
          <button 
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="text-gray-400 hover:text-brand-900 transition-colors disabled:opacity-50"
            disabled={quantity <= 1}
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-semibold text-brand-900 w-6 text-center text-sm">{quantity}</span>
          <button 
            onClick={() => setQuantity(quantity + 1)}
            className="text-gray-400 hover:text-brand-900 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex-1 flex gap-2">
          {/* Add to Cart */}
          <button 
            onClick={handleAdd}
            disabled={isAdding || !product.inStock}
            className="flex-1 h-12 bg-white text-brand-900 border-2 border-brand-900 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 hover:bg-brand-50 transition-colors disabled:opacity-70"
          >
            {isAdding ? (
              <div className="w-4 h-4 border-2 border-brand-900/30 border-t-brand-900 rounded-full animate-spin" />
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </>
            )}
          </button>

          {/* Buy Now */}
          <button 
            onClick={handleBuyNow}
            disabled={isAdding || !product.inStock}
            className="flex-1 h-12 bg-brand-900 text-white rounded-lg font-semibold text-sm flex items-center justify-center hover:bg-brand-800 transition-colors shadow-sm shadow-brand-900/20 disabled:opacity-70"
          >
            Buy Now
          </button>
        </div>
      </div>

    </div>
  );
}
