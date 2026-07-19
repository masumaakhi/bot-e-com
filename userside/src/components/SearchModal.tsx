"use client";

import { useState, useEffect, useRef } from "react";
import { Search, X, Clock, TrendingUp, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const POPULAR_SEARCHES = ["Summer Collection", "Bomber Jackets", "Men's Sneakers", "White T-Shirts"];
const MOCK_RESULTS = [
  { id: "prod-1", name: "Premium Beige Bomber Jacket", price: 129.99, image: "/images/product_jacket_1784189185593.png" },
  { id: "prod-2", name: "Classic Navy Bomber", price: 90.00, image: "/images/product_jacket_1784189186411.png" },
  { id: "prod-3", name: "Minimalist Gray Jacket", price: 110.00, image: "/images/product_jacket_1784189187123.png" },
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      const stored = localStorage.getItem("botbari_recent_searches");
      if (stored) {
        try {
          setRecentSearches(JSON.parse(stored));
        } catch (e) {}
      }
    }
  }, [isOpen]);

  const handleSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) return;
    
    // Save to recent
    const updatedRecent = [searchTerm, ...recentSearches.filter(s => s !== searchTerm)].slice(0, 5);
    setRecentSearches(updatedRecent);
    localStorage.setItem("botbari_recent_searches", JSON.stringify(updatedRecent));
    
    onClose();
    router.push(`/shop?q=${encodeURIComponent(searchTerm)}`);
  };

  const clearRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem("botbari_recent_searches");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Search Container dropping from top */}
      <div className="w-full bg-white rounded-b-3xl shadow-2xl animate-in slide-in-from-top-8 duration-300">
        
        {/* Top Search Bar - Smaller height */}
        <div className="w-full border-b border-border px-4 py-3 sm:py-4">
          <div className="max-w-5xl mx-auto flex items-center gap-3">
            <Search className="w-5 h-5 text-brand-900 flex-shrink-0" />
            <input 
              ref={inputRef}
              type="text" 
              placeholder="Search for products, categories, or trends..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch(query)}
              className="flex-1 h-10 bg-transparent text-base sm:text-lg font-medium focus:outline-none placeholder:text-gray-400"
            />
            {query && (
              <button onClick={() => setQuery("")} className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-4 h-4" />
              </button>
            )}
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-red-500 transition-colors border border-border rounded-full ml-2 bg-surface">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="w-full overflow-y-auto max-h-[70vh] p-4 sm:p-8">
          <div className="max-w-5xl mx-auto">
            
            {query.length > 0 ? (
              // Instant Search Suggestions / Results (Even for 1 character)
              <div className="animate-in fade-in duration-200">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Products matching "{query}"</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {MOCK_RESULTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase())).map(product => (
                    <div 
                      key={product.id} 
                      onClick={() => { onClose(); router.push(`/product/${product.id}`); }}
                      className="flex items-center gap-4 p-3 rounded-2xl hover:bg-surface transition-colors cursor-pointer border border-transparent hover:border-border group"
                    >
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-surface flex-shrink-0">
                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-sm text-foreground line-clamp-1 group-hover:text-brand-900 transition-colors">{product.name}</h4>
                        <span className="text-brand-900 font-bold text-sm">${product.price.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                  
                  {MOCK_RESULTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase())).length === 0 && (
                    <div className="col-span-full py-8 text-center text-gray-500 text-sm font-medium">
                      No products found for "{query}". Try another term.
                    </div>
                  )}
                </div>
              </div>
            ) : (
              // Default View (Recent & Popular)
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                
                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Recent Searches</h3>
                      <button onClick={clearRecent} className="text-xs font-semibold text-gray-400 hover:text-red-500 transition-colors">Clear All</button>
                    </div>
                    <div className="flex flex-col gap-1">
                      {recentSearches.map((search, idx) => (
                        <button 
                          key={idx}
                          onClick={() => handleSearch(search)}
                          className="flex items-center gap-3 w-full p-2.5 rounded-xl hover:bg-surface text-left transition-colors text-foreground font-medium group"
                        >
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="flex-1 text-sm">{search}</span>
                          <ArrowRight className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Popular Searches */}
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Popular Right Now</h3>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_SEARCHES.map((search, idx) => (
                      <button 
                        key={idx}
                        onClick={() => handleSearch(search)}
                        className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:border-brand-900 hover:bg-brand-50 transition-colors text-sm font-semibold text-gray-700 hover:text-brand-900"
                      >
                        <TrendingUp className="w-4 h-4" /> {search}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </div>
        </div>
      </div>
      
      {/* Click outside to close */}
      <div className="flex-1" onClick={onClose} />
    </div>
  );
}
