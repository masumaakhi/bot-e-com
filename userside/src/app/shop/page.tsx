import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListing from "@/components/ProductListing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop All Products - BotBari",
  description: "Browse our premium collection of men's, women's, kids', and accessories.",
};

export default function ShopPage() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <Navbar />
      <ProductListing />
      <Footer />
    </main>
  );
}
