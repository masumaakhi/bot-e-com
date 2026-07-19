import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListing from "@/components/ProductListing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best Sellers - BotBari",
  description: "Shop our most loved and best selling items.",
};

export default function BestSellersPage() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <Navbar />
      <ProductListing 
        pageTitle="Best Sellers"
        initialFiltersOverride={{ minRating: 4.6 }}
        breadcrumbItems={[
          { label: "Shop", href: "/shop" },
          { label: "Best Sellers" }
        ]}
      />
      <Footer />
    </main>
  );
}
