import React from "react";
import Image from "next/image";

const topProducts = [
  { id: 1, name: "Premium Cotton T-Shirt", sold: 124, revenue: "$3,100", stock: 45, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=100&auto=format&fit=crop" },
  { id: 2, name: "Classic Denim Jacket", sold: 98, revenue: "$8,820", stock: 12, image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=100&auto=format&fit=crop" },
  { id: 3, name: "Slim Fit Chinos", sold: 85, revenue: "$4,250", stock: 8, image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=100&auto=format&fit=crop" },
  { id: 4, name: "Winter Beanie Hat", sold: 210, revenue: "$3,150", stock: 150, image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=100&auto=format&fit=crop" },
];

export default function TopProducts() {
  return (
    <div className="admin-card overflow-hidden bg-white">
      <div className="p-5 border-b border-[#e3e8ec]">
        <h3 className="text-lg font-bold text-[#111111]">Top Products</h3>
      </div>
      <div className="p-5">
        <div className="space-y-4">
          {topProducts.map((product) => (
            <div key={product.id} className="flex items-center gap-4 p-2 hover:bg-[#f4f6f8] rounded-lg transition-colors">
              <div className="w-12 h-12 rounded-md overflow-hidden bg-[#f4f6f8] flex-shrink-0 relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#111111] truncate">{product.name}</p>
                <p className="text-xs text-[#6d8ea3]">{product.sold} sold</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-semibold text-[#111111]">{product.revenue}</p>
                <p className={`text-xs ${product.stock < 20 ? 'text-red-500 font-medium' : 'text-[#6d8ea3]'}`}>
                  {product.stock} in stock
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
