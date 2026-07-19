import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListing from "@/components/ProductListing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sale - BotBari",
  description: "Shop premium clothing on sale. Limited time offers.",
};

export default function SalePage() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <Navbar />
      <ProductListing 
        pageTitle="Sale"
        initialFiltersOverride={{ minDiscount: 10 }}
        breadcrumbItems={[
          { label: "Shop", href: "/shop" },
          { label: "Sale" }
        ]}
      />
      <Footer />
    </main>
  );
}
