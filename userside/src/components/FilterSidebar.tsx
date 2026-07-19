import { FilterState } from "@/lib/mockApi";
import { Check } from "lucide-react";

interface FilterSidebarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onReset: () => void;
}

export default function FilterSidebar({ filters, setFilters, onReset }: FilterSidebarProps) {
  
  const toggleArrayItem = (array: string[], item: string) => {
    return array.includes(item) ? array.filter(i => i !== item) : [...array, item];
  };

  const categories = ["men", "women", "kids", "accessories"];
  const brands = ["Nike", "Adidas", "Puma", "H&M", "Zara", "BotBari"];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const colors = [
    { name: "Black", hex: "#000000" },
    { name: "White", hex: "#ffffff" },
    { name: "Blue", hex: "#0000ff" },
    { name: "Green", hex: "#008000" },
    { name: "Red", hex: "#ff0000" },
    { name: "Tan", hex: "#d4a373" },
    { name: "Beige", hex: "#e5e5dc" },
  ];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-foreground">Filters</h3>
        <button onClick={onReset} className="text-sm text-gray-500 hover:text-accent transition-colors underline">
          Reset All
        </button>
      </div>

      <div className="space-y-8">
        {/* Categories */}
        <div>
          <h4 className="text-sm font-bold text-brand-900 uppercase tracking-wider mb-4">Category</h4>
          <div className="space-y-3">
            {categories.map(cat => (
              <label key={cat} className="flex items-center group cursor-pointer">
                <div className="relative flex items-center justify-center w-5 h-5 border border-gray-300 rounded overflow-hidden mr-3 group-hover:border-brand-500 transition-colors">
                  <input 
                    type="checkbox" 
                    className="absolute opacity-0 cursor-pointer"
                    checked={filters.categories.includes(cat)}
                    onChange={() => setFilters(prev => ({ ...prev, categories: toggleArrayItem(prev.categories, cat) }))}
                  />
                  {filters.categories.includes(cat) && <div className="absolute inset-0 bg-brand-900 flex items-center justify-center"><Check className="w-3 h-3 text-white" /></div>}
                </div>
                <span className="text-sm text-gray-600 capitalize group-hover:text-brand-900 transition-colors">{cat}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Brands */}
        <div>
          <h4 className="text-sm font-bold text-brand-900 uppercase tracking-wider mb-4">Brand</h4>
          <div className="space-y-3">
            {brands.map(brand => (
              <label key={brand} className="flex items-center group cursor-pointer">
                <div className="relative flex items-center justify-center w-5 h-5 border border-gray-300 rounded overflow-hidden mr-3 group-hover:border-brand-500 transition-colors">
                  <input 
                    type="checkbox" 
                    className="absolute opacity-0 cursor-pointer"
                    checked={filters.brands.includes(brand)}
                    onChange={() => setFilters(prev => ({ ...prev, brands: toggleArrayItem(prev.brands, brand) }))}
                  />
                  {filters.brands.includes(brand) && <div className="absolute inset-0 bg-brand-900 flex items-center justify-center"><Check className="w-3 h-3 text-white" /></div>}
                </div>
                <span className="text-sm text-gray-600 group-hover:text-brand-900 transition-colors">{brand}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h4 className="text-sm font-bold text-brand-900 uppercase tracking-wider mb-4">Price</h4>
          <div className="flex items-center gap-2">
            <input 
              type="number" 
              min={0}
              placeholder="Min"
              className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-500"
              value={filters.minPrice || ""}
              onChange={(e) => setFilters(prev => ({ ...prev, minPrice: Number(e.target.value) || 0 }))}
            />
            <span className="text-gray-400">-</span>
            <input 
              type="number" 
              min={0}
              placeholder="Max"
              className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-500"
              value={filters.maxPrice === 1000 ? "" : filters.maxPrice}
              onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) || 1000 }))}
            />
          </div>
        </div>

        {/* Sizes */}
        <div>
          <h4 className="text-sm font-bold text-brand-900 uppercase tracking-wider mb-4">Size</h4>
          <div className="flex flex-wrap gap-2">
            {sizes.map(size => (
              <button
                key={size}
                onClick={() => setFilters(prev => ({ ...prev, sizes: toggleArrayItem(prev.sizes, size) }))}
                className={`w-10 h-10 rounded border flex items-center justify-center text-xs font-semibold transition-all ${
                  filters.sizes.includes(size) ? 'border-brand-900 bg-brand-900 text-white' : 'border-gray-200 text-gray-600 hover:border-gray-400'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div>
          <h4 className="text-sm font-bold text-brand-900 uppercase tracking-wider mb-4">Color</h4>
          <div className="flex flex-wrap gap-3">
            {colors.map(color => (
              <button
                key={color.name}
                onClick={() => setFilters(prev => ({ ...prev, colors: toggleArrayItem(prev.colors, color.hex) }))}
                className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                  filters.colors.includes(color.hex) ? 'border-brand-900 scale-110 shadow-md' : 'border-transparent hover:scale-110 shadow-sm'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              >
                {filters.colors.includes(color.hex) && (
                  <Check className={`w-4 h-4 ${color.hex === '#ffffff' ? 'text-black' : 'text-white'}`} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div>
          <h4 className="text-sm font-bold text-brand-900 uppercase tracking-wider mb-4">Rating</h4>
          <div className="space-y-2">
            {[4, 3, 2].map(rating => (
              <label key={rating} className="flex items-center group cursor-pointer">
                <input 
                  type="radio" 
                  name="rating"
                  className="mr-3 text-brand-900 focus:ring-brand-500"
                  checked={filters.minRating === rating}
                  onChange={() => setFilters(prev => ({ ...prev, minRating: rating }))}
                />
                <span className="text-sm text-gray-600 group-hover:text-brand-900 transition-colors">
                  {rating} Stars & Up
                </span>
              </label>
            ))}
          </div>
        </div>
        
        {/* Availability */}
        <div>
           <label className="flex items-center group cursor-pointer">
             <div className="relative flex items-center justify-center w-5 h-5 border border-gray-300 rounded overflow-hidden mr-3 group-hover:border-brand-500 transition-colors">
               <input 
                 type="checkbox" 
                 className="absolute opacity-0 cursor-pointer"
                 checked={filters.inStockOnly}
                 onChange={() => setFilters(prev => ({ ...prev, inStockOnly: !prev.inStockOnly }))}
               />
               {filters.inStockOnly && <div className="absolute inset-0 bg-brand-900 flex items-center justify-center"><Check className="w-3 h-3 text-white" /></div>}
             </div>
             <span className="text-sm font-semibold text-brand-900">In Stock Only</span>
           </label>
        </div>

      </div>
    </div>
  );
}
