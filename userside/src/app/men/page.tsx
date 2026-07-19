import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListing from "@/components/ProductListing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Men's Clothing & Shoes - BotBari",
  description: "Shop the latest men's fashion, sneakers, and accessories.",
};

export default function MenPage() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <Navbar />
      <ProductListing 
        pageTitle="Men's Collection"
        initialFiltersOverride={{ categories: ["Men"] }}
        breadcrumbItems={[
          { label: "Shop", href: "/shop" },
          { label: "Men" }
        ]}
      />
      <Footer />
    </main>
  );
}
