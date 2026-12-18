"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { fetchProducts, FilterState, SortOption } from "@/lib/mockApi";
import { Product } from "./ProductCard";
import ProductCard from "./ProductCard";
import ProductSkeleton from "./ProductSkeleton";
import EmptyState from "./EmptyState";
import SortDropdown from "./SortDropdown";
import FilterSidebar from "./FilterSidebar";
import MobileFilterDrawer from "./MobileFilterDrawer";
import Breadcrumb from "./Breadcrumb";
import { SlidersHorizontal } from "lucide-react";

const defaultFilters: FilterState = {
  categories: [],
  brands: [],
  minPrice: 0,
  maxPrice: 1000,
  sizes: [],
  colors: [],
  minRating: 0,
  inStockOnly: false,
  minDiscount: 0,
};

interface ProductListingProps {
  initialFiltersOverride?: Partial<FilterState>;
  pageTitle?: string;
  breadcrumbItems?: { label: string; href?: string }[];
}

export default function ProductListing({ 
  initialFiltersOverride = {}, 
  pageTitle = "Shop All", 
  breadcrumbItems = [{ label: "Shop", href: "/shop" }, { label: "All Products" }]
}: ProductListingProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<FilterState>({ ...defaultFilters, ...initialFiltersOverride });
  const [sort, setSort] = useState<SortOption>("newest");
  const [page, setPage] = useState(1);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  
  const loaderRef = useRef<HTMLDivElement>(null);

  // Reset pagination when filters or sort change
  useEffect(() => {
    setPage(1);
    setProducts([]);
    loadProducts(1, true);
  }, [filters, sort]);

  // Handle infinite scroll observer
  const handleObserver = useCallback((entries: IntersectionObserverEntry[]) => {
    const target = entries[0];
    if (target.isIntersecting && hasMore && !isFetchingMore && !isLoading) {
      setPage((prev) => prev + 1);
    }
  }, [hasMore, isFetchingMore, isLoading]);

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: "20px",
      threshold: 0
    };
    const observer = new IntersectionObserver(handleObserver, option);
    if (loaderRef.current) observer.observe(loaderRef.current);
    
    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [handleObserver]);

  // Fetch more when page changes (infinite scroll)
  useEffect(() => {
    if (page > 1) {
      loadProducts(page, false);
    }
  }, [page]);

  const loadProducts = async (pageNum: number, isInitialLoad: boolean) => {
    if (isInitialLoad) setIsLoading(true);
    else setIsFetchingMore(true);

    try {
      const response = await fetchProducts(filters, sort, pageNum);
      if (isInitialLoad) {
        setProducts(response.products);
      } else {
        setProducts((prev) => {
          const newProducts = response.products.filter((p: Product) => !prev.some(existing => existing.id === p.id));
          return [...prev, ...newProducts];
        });
      }
      setTotalProducts(response.total);
      setHasMore(response.hasMore);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setIsLoading(false);
      setIsFetchingMore(false);
    }
  };

  const handleResetFilters = () => {
    setFilters({ ...defaultFilters, ...initialFiltersOverride });
  };

  return (
    <div className="bg-surface min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Breadcrumb */}
        <Breadcrumb items={breadcrumbItems} />

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">{pageTitle}</h1>
            <p className="text-gray-500">
              {isLoading ? "Loading products..." : `Showing ${totalProducts} Products`}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Mobile Filter Trigger */}
            <button 
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-full shadow-sm text-sm font-semibold hover:border-brand-500 transition-colors"
              onClick={() => setIsMobileDrawerOpen(true)}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>

            {/* Sort Dropdown */}
            <SortDropdown value={sort} onChange={setSort} />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28 bg-white p-6 rounded-2xl shadow-sm border border-border/50 max-h-[calc(100vh-8rem)] overflow-y-auto custom-scrollbar">
              <FilterSidebar filters={filters} setFilters={setFilters} onReset={handleResetFilters} />
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="flex-1">
            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {[...Array(8)].map((_, i) => <ProductSkeleton key={i} />)}
              </div>
            ) : products.length === 0 ? (
              <EmptyState onReset={handleResetFilters} />
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {Array.from(new Map(products.map(p => [p.id, p])).values()).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Infinite Scroll Loader */}
            {!isLoading && (
              <div ref={loaderRef} className="mt-8 mb-4 w-full">
                {isFetchingMore && (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 w-full">
                    {[...Array(4)].map((_, i) => <ProductSkeleton key={`more-${i}`} />)}
                  </div>
                )}
                {!hasMore && products.length > 0 && (
                  <div className="h-10 flex items-center justify-center">
                    <p className="text-gray-400 text-sm">You've reached the end of the catalog.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Drawer */}
      <MobileFilterDrawer 
        isOpen={isMobileDrawerOpen} 
        onClose={() => setIsMobileDrawerOpen(false)} 
        filters={filters} 
        setFilters={setFilters}
        onReset={handleResetFilters}
      />
    </div>
  );
}
