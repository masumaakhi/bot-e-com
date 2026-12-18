import { notFound } from "next/navigation";
import { fetchProductById, fetchRelatedProducts } from "@/lib/mockApi";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import ProductGallery from "@/components/pdp/ProductGallery";
import ProductInfo from "@/components/pdp/ProductInfo";
import ProductActions from "@/components/pdp/ProductActions";
import ProductTabs from "@/components/pdp/ProductTabs";
import ReviewSection from "@/components/pdp/ReviewSection";
import RelatedProducts from "@/components/pdp/RelatedProducts";
import StickyPurchaseBar from "@/components/pdp/StickyPurchaseBar";
import MobileBottomBar from "@/components/pdp/MobileBottomBar";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = await fetchProductById(resolvedParams.id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} | BotBari`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = await fetchProductById(resolvedParams.id);
  
  if (!product) {
    notFound();
  }

  const relatedProducts = await fetchRelatedProducts(product.category || "", product.id);

  return (
    <main className="flex min-h-screen flex-col w-full bg-white pb-24 lg:pb-0">
      <Navbar />
      
      <StickyPurchaseBar product={product} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Breadcrumb items={[
          { label: "Shop", href: "/shop" }, 
          { label: product.category || "Category", href: product.category ? `/shop?category=${product.category}` : "/shop" },
          { label: product.name }
        ]} />

        <div className="flex flex-col lg:flex-row gap-10 xl:gap-16 mt-8 mb-16">
          
          {/* Left Column - Gallery */}
          <div className="w-full lg:w-3/5">
            <ProductGallery images={product.gallery || [product.image]} productName={product.name} />
          </div>

          {/* Right Column - Product Details */}
          <div className="w-full lg:w-2/5 flex flex-col">
            <ProductInfo product={product} />
            <ProductActions product={product} />
          </div>

        </div>

        {/* Product Tabs (Full Width) */}
        <div className="mb-16">
          <ProductTabs product={product} />
        </div>

        {/* Reviews */}
        <ReviewSection rating={product.rating} reviews={product.reviews || []} />

        {/* Related Products */}
        <RelatedProducts products={relatedProducts} />
      </div>

      <MobileBottomBar product={product} />
      <Footer />
    </main>
  );
}
