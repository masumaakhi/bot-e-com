import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListing from "@/components/ProductListing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Featured Collection - BotBari",
  description: "Shop our featured premium pieces for the season.",
};

export default function FeaturedPage() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <Navbar />
      <ProductListing 
        pageTitle="Featured Collection"
        initialFiltersOverride={{ minRating: 4.8 }}
        breadcrumbItems={[
          { label: "Shop", href: "/shop" },
          { label: "Featured" }
        ]}
      />
      <Footer />
    </main>
  );
}
