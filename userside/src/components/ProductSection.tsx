import ProductCard, { Product } from "./ProductCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ProductSectionProps {
  title: string;
  subtitle: string;
  products: Product[];
  viewAllLink?: string;
  bgColor?: "white" | "surface";
}

export default function ProductSection({ title, subtitle, products, viewAllLink, bgColor = "white" }: ProductSectionProps) {
  return (
    <section className={`py-20 ${bgColor === "surface" ? "bg-surface" : "bg-background"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">{title}</h2>
            <p className="text-gray-500">{subtitle}</p>
          </div>
          
          {viewAllLink && (
            <Link 
              href={viewAllLink} 
              className="group flex items-center text-sm font-semibold text-brand-900 hover:text-brand-500 transition-colors"
            >
              View All 
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
