import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListing from "@/components/ProductListing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Women's Clothing & Shoes - BotBari",
  description: "Shop the latest women's fashion, dresses, and accessories.",
};

export default function WomenPage() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <Navbar />
      <ProductListing 
        pageTitle="Women's Collection"
        initialFiltersOverride={{ categories: ["Women"] }}
        breadcrumbItems={[
          { label: "Shop", href: "/shop" },
          { label: "Women" }
        ]}
      />
      <Footer />
    </main>
  );
}
