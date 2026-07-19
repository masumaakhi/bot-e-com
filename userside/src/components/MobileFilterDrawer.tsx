import { X } from "lucide-react";
import FilterSidebar from "./FilterSidebar";
import { FilterState } from "@/lib/mockApi";

interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onReset: () => void;
}

export default function MobileFilterDrawer({ isOpen, onClose, filters, setFilters, onReset }: MobileFilterDrawerProps) {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-[90%] max-w-sm bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out overflow-y-auto ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="p-6">
          <div className="flex justify-end mb-4">
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Close filters">
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
          <FilterSidebar filters={filters} setFilters={setFilters} onReset={onReset} />
          
          <div className="mt-8 sticky bottom-0 bg-white pt-4 border-t border-gray-100 pb-4">
             <button 
               onClick={onClose}
               className="w-full py-4 bg-brand-900 text-white font-bold rounded-xl hover:bg-brand-800 transition-colors shadow-lg"
             >
               Apply & Close
             </button>
          </div>
        </div>
      </div>
    </>
  );
}
