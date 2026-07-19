import { Star, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { Product } from "@/lib/mockApi";

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const discount = product.previousPrice 
    ? Math.round(((product.previousPrice - product.currentPrice) / product.previousPrice) * 100) 
    : null;

  return (
    <div className="flex flex-col border-b border-border pb-6 mb-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-500 font-bold tracking-widest uppercase">{product.brand}</span>
        
        {/* Availability Badge */}
        {product.inStock ? (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700">
            <CheckCircle2 className="w-3.5 h-3.5" /> In Stock
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700">
            <AlertCircle className="w-3.5 h-3.5" /> Out of Stock
          </span>
        )}
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 leading-tight">
        {product.name}
      </h1>

      <div className="flex flex-wrap items-center gap-4 mb-4">
        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-brand-900">${product.currentPrice.toFixed(2)}</span>
          {product.previousPrice && (
            <span className="text-lg text-gray-400 line-through">${product.previousPrice.toFixed(2)}</span>
          )}
        </div>
        
        {/* Discount */}
        {discount && (
          <span className="bg-red-50 text-red-600 border border-red-100 text-xs font-bold px-2 py-0.5 rounded-full">
            Save {discount}%
          </span>
        )}
      </div>

      {/* Reviews & SKU */}
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center text-accent">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star 
                key={star} 
                className={`w-4 h-4 ${star <= Math.round(product.rating) ? "fill-current" : "text-gray-300"}`} 
              />
            ))}
          </div>
          <span className="text-sm font-medium text-foreground">{product.rating.toFixed(1)} Rating</span>
          <span className="text-sm text-gray-400 underline cursor-pointer hover:text-brand-900 transition-colors">
            {product.reviews?.length || 0} Reviews
          </span>
        </div>

        {product.sku && (
           <span className="text-sm text-gray-400">SKU: {product.sku}</span>
        )}
      </div>
    </div>
  );
}
