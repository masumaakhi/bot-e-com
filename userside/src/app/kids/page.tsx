import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListing from "@/components/ProductListing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kids Clothing - BotBari",
  description: "Shop comfortable and stylish clothing for kids.",
};

export default function KidsPage() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <Navbar />
      <ProductListing 
        pageTitle="Kids Collection"
        initialFiltersOverride={{ categories: ["Kids"] }}
        breadcrumbItems={[
          { label: "Shop", href: "/shop" },
          { label: "Kids" }
        ]}
      />
      <Footer />
    </main>
  );
}
