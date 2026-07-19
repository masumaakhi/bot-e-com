"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function WishlistPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) return <div className="min-h-screen bg-surface" />;

  return (
    <main className="flex min-h-screen flex-col w-full bg-surface/30">
      <Navbar />
      
      <div className="flex-1 flex flex-col items-center justify-center py-20 px-4 text-center max-w-7xl mx-auto w-full">
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6">
          <Heart className="w-10 h-10 text-red-500" />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-4">Your Wishlist is Empty</h2>
        <p className="text-gray-500 max-w-md mx-auto mb-8">
          Save your favorite items here to review and purchase them later.
        </p>

        <Link 
          href="/shop" 
          className="h-12 px-8 bg-brand-900 text-white rounded-xl font-bold text-sm hover:bg-brand-800 transition-colors shadow-lg shadow-brand-900/20 flex items-center justify-center gap-2"
        >
          Explore Products <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <Footer />
    </main>
  );
}
