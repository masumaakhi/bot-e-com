import Link from "next/link";
import { Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col w-full bg-surface/30">
      <Navbar />
      
      <div className="flex-1 flex flex-col items-center justify-center py-20 px-4 text-center">
        <h1 className="text-9xl font-bold text-gray-200 tracking-tighter mb-4 animate-in zoom-in duration-500">404</h1>
        <h2 className="text-3xl font-bold text-foreground mb-4">Page Not Found</h2>
        <p className="text-gray-500 max-w-md mx-auto mb-8">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            href="/" 
            className="h-12 px-8 bg-brand-900 text-white rounded-xl font-bold text-sm hover:bg-brand-800 transition-colors shadow-lg shadow-brand-900/20 flex items-center justify-center"
          >
            Back to Home
          </Link>
          <Link 
            href="/shop" 
            className="h-12 px-8 bg-white border border-border text-foreground rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" /> Browse Shop
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
