import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListing from "@/components/ProductListing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessories - BotBari",
  description: "Shop premium accessories to complete your look.",
};

export default function AccessoriesPage() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <Navbar />
      <ProductListing 
        pageTitle="Accessories"
        initialFiltersOverride={{ categories: ["Accessories"] }}
        breadcrumbItems={[
          { label: "Shop", href: "/shop" },
          { label: "Accessories" }
        ]}
      />
      <Footer />
    </main>
  );
}
