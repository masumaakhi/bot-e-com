"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Product } from "@/lib/mockApi";

interface ProductTabsProps {
  product: Product;
}

export default function ProductTabs({ product }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState("description");

  const tabs = [
    { id: "description", label: "Description" },
    { id: "specifications", label: "Specifications" },
    { id: "care", label: "Material & Care" },
    { id: "size", label: "Size Chart" },
  ];

  return (
    <div className="mb-16">
      {/* Tab Headers */}
      <div className="flex border-b border-border overflow-x-auto no-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-4 text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors relative ${
              activeTab === tab.id ? "text-brand-900" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-900" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="py-8 text-gray-600 leading-relaxed text-sm md:text-base">
        
        {activeTab === "description" && (
          <div className="animate-in fade-in duration-300">
            <p className="mb-4">{product.description}</p>
            <p>Designed with meticulous attention to detail, this piece offers a perfect balance of comfort and style. It is made for those who appreciate premium quality and timeless aesthetics.</p>
          </div>
        )}

        {activeTab === "specifications" && (
          <div className="animate-in fade-in duration-300">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
              {product.specifications && Object.entries(product.specifications).map(([key, value]) => (
                <li key={key} className="flex justify-between border-b border-border pb-2">
                  <span className="font-semibold text-gray-900">{key}</span>
                  <span className="text-gray-500">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "care" && (
          <div className="animate-in fade-in duration-300">
            <h4 className="font-bold text-gray-900 mb-4">Care Instructions</h4>
            <ul className="list-disc pl-5 space-y-2">
              {product.careInstructions?.map((instruction, idx) => (
                <li key={idx}>{instruction}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "size" && (
          <div className="animate-in fade-in duration-300 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[400px]">
              <thead>
                <tr className="bg-surface text-gray-900 border-b border-border">
                  <th className="py-3 px-4 font-bold">Size</th>
                  <th className="py-3 px-4 font-bold">Chest (in)</th>
                  <th className="py-3 px-4 font-bold">Waist (in)</th>
                  <th className="py-3 px-4 font-bold">Length (in)</th>
                </tr>
              </thead>
              <tbody>
                {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
                  <tr key={size} className="border-b border-border hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-semibold text-brand-900">{size}</td>
                    <td className="py-3 px-4">{(34 + Math.random() * 10).toFixed(1)}</td>
                    <td className="py-3 px-4">{(28 + Math.random() * 10).toFixed(1)}</td>
                    <td className="py-3 px-4">{(26 + Math.random() * 4).toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}
