import { PackageX } from "lucide-react";

interface EmptyStateProps {
  onReset: () => void;
}

export default function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center px-4">
      <div className="w-24 h-24 bg-brand-50 rounded-full flex items-center justify-center mb-6">
        <PackageX className="w-12 h-12 text-brand-300" />
      </div>
      <h3 className="text-2xl font-bold text-foreground mb-2">No Products Found</h3>
      <p className="text-gray-500 mb-8 max-w-md">
        We couldn't find any products matching your current filters. Try adjusting your selections or resetting them completely.
      </p>
      <button 
        onClick={onReset}
        className="px-6 py-3 bg-brand-900 text-white font-semibold rounded-full hover:bg-brand-700 transition-colors shadow-sm"
      >
        Reset All Filters
      </button>
    </div>
  );
}
