import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductListing from "@/components/ProductListing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "New Arrivals - BotBari",
  description: "Shop our newest premium collections and styles.",
};

export default function NewArrivalsPage() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <Navbar />
      <ProductListing 
        pageTitle="New Arrivals"
        breadcrumbItems={[
          { label: "Shop", href: "/shop" },
          { label: "New Arrivals" }
        ]}
      />
      <Footer />
    </main>
  );
}
