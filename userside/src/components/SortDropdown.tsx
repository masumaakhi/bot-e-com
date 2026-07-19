import { SortOption } from "@/lib/mockApi";
import { ChevronDown } from "lucide-react";

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="relative group">
      <div className="flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-full shadow-sm cursor-pointer hover:border-gray-400 transition-colors">
        <span className="text-sm text-gray-500">Sort by:</span>
        <span className="text-sm font-semibold text-brand-900 capitalize">
          {value.replace("-", " ")}
        </span>
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </div>
      
      <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-border rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20 overflow-hidden">
        {[
          { label: "Newest", value: "newest" },
          { label: "Popular", value: "popular" },
          { label: "Price: Low to High", value: "price-asc" },
          { label: "Price: High to Low", value: "price-desc" },
          { label: "Highest Rated", value: "rating" },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value as SortOption)}
            className={`w-full text-left px-4 py-3 text-sm transition-colors ${
              value === option.value ? "bg-brand-50 text-brand-900 font-semibold" : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
