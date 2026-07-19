"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import ProductSection from "@/components/ProductSection";
import Promo from "@/components/Promo";
import Footer from "@/components/Footer";
import { Product } from "@/components/ProductCard";
import { useQuery } from "@tanstack/react-query";
import { getGraphQLClient } from "@/lib/graphql-client";
import { GET_FEATURED_PRODUCTS, GET_PRODUCTS } from "@/lib/queries";

export default function Home() {
  // Fetch Featured Products
  const { data: featuredData } = useQuery({
    queryKey: ["featured-products"],
    queryFn: async () => {
      const client = getGraphQLClient();
      const res: any = await client.request(GET_FEATURED_PRODUCTS, { limit: 4 });
      return res.products;
    },
  });

  // Fetch New Arrivals (Latest products)
  const { data: newArrivalsData } = useQuery({
    queryKey: ["new-arrivals"],
    queryFn: async () => {
      const client = getGraphQLClient();
      const res: any = await client.request(GET_PRODUCTS, { limit: 4, offset: 0, where: { status: { _eq: "published" } } });
      return res.products;
    },
  });

  // Format products for the ProductCard component
  const formatProduct = (p: any): Product => ({
    id: p.id,
    name: p.name,
    brand: p.brand || "BotBari",
    currentPrice: p.sale_price || p.price,
    previousPrice: p.sale_price ? p.price : undefined,
    rating: p.avg_rating || 5.0,
    image: p.product_images?.[0]?.image_url || "/images/placeholder.png",
    colors: p.product_variants?.map((v: any) => v.color) || [],
    isNew: true, // simplified for new arrivals
  });

  const featuredProducts: Product[] = (featuredData || []).map(formatProduct);
  const newArrivals: Product[] = (newArrivalsData || []).map(formatProduct);

  return (
    <main className="flex min-h-screen flex-col w-full">
      <Navbar />
      <Hero />
      <Categories />
      
      {featuredProducts.length > 0 && (
        <ProductSection 
          title="Featured Collection" 
          subtitle="Handpicked pieces for the season" 
          products={featuredProducts} 
          viewAllLink="/featured"
        />
      )}
      
      {newArrivals.length > 0 && (
        <ProductSection 
          title="New Arrivals" 
          subtitle="The latest styles just in" 
          products={newArrivals} 
          bgColor="surface"
          viewAllLink="/shop"
        />
      )}
      
      <Promo />
      <Footer />
    </main>
  );
}
