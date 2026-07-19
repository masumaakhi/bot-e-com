"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, UploadCloud, X, Plus, Loader2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getGraphQLClient } from "@/lib/graphql-client";
import { GET_CATEGORIES, INSERT_PRODUCT, INSERT_PRODUCT_IMAGES, INSERT_PRODUCT_VARIANTS } from "@/lib/queries";
import { uploadToImgBB } from "@/services/uploadService";
import toast from "react-hot-toast";

interface ImagePreview {
  file?: File;
  url: string;
  uploading: boolean;
  progress: number;
}

export default function AddProductPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [brand, setBrand] = useState("");
  const [sku, setSku] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState("");
  const [salePrice, setSalePrice] = useState("");
  const [stock, setStock] = useState("");
  const [status, setStatus] = useState("draft");
  const [isFeatured, setIsFeatured] = useState(false);
  const [images, setImages] = useState<ImagePreview[]>([]);
  const [variants, setVariants] = useState([{ size: "M", color: "Black", stock: 0 }]);
  const [saving, setSaving] = useState(false);

  // Fetch categories for dropdown
  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const client = getGraphQLClient();
      const res: any = await client.request(GET_CATEGORIES);
      return res.categories as { id: string; name: string }[];
    },
  });

  const addVariant = () => setVariants([...variants, { size: "S", color: "White", stock: 0 }]);
  const removeVariant = (index: number) => setVariants(variants.filter((_, i) => i !== index));

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      const tempId = Date.now() + Math.random();
      const preview: ImagePreview = { file, url: URL.createObjectURL(file), uploading: true, progress: 0 };
      setImages((prev) => [...prev, preview]);

      try {
        const url = await uploadToImgBB(file, (p) => {
          setImages((prev) => prev.map((img) => (img.file === file ? { ...img, progress: p } : img)));
        });
        setImages((prev) => prev.map((img) => (img.file === file ? { ...img, url, uploading: false, progress: 100 } : img)));
      } catch {
        setImages((prev) => prev.filter((img) => img.file !== file));
        toast.error("Failed to upload image");
      }
    }
    e.target.value = "";
  };

  const removeImage = (index: number) => setImages(images.filter((_, i) => i !== index));

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
    if (files.length > 0) {
      const input = { target: { files } } as any;
      handleImageUpload(input);
    }
  };

  // Add paste event listener for images
  React.useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const files: File[] = [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          const file = items[i].getAsFile();
          if (file) files.push(file);
        }
      }
      if (files.length > 0) {
        const input = { target: { files } } as any;
        handleImageUpload(input);
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, []);

  const handleSubmit = async () => {
    if (!name.trim()) { toast.error("Product name is required"); return; }
    if (!price || Number(price) <= 0) { toast.error("Price is required"); return; }

    setSaving(true);
    try {
      const client = getGraphQLClient();

      // 1. Insert Product
      const res: any = await client.request(INSERT_PRODUCT, {
        name,
        description,
        brand,
        sku: sku || null,
        category_id: categoryId || null,
        price: Number(price),
        sale_price: salePrice ? Number(salePrice) : null,
        stock: stock ? Number(stock) : 0,
        status,
        is_featured: isFeatured,
      });

      const productId = res.insert_products_one.id;

      // 2. Insert Product Images
      const uploadedImages = images.filter((img) => !img.uploading);
      if (uploadedImages.length > 0) {
        await client.request(INSERT_PRODUCT_IMAGES, {
          objects: uploadedImages.map((img, i) => ({
            product_id: productId,
            image_url: img.url,
            position: i,
          })),
        });
      }

      // 3. Insert Product Variants
      if (variants.length > 0) {
        await client.request(INSERT_PRODUCT_VARIANTS, {
          objects: variants.map((v) => ({
            product_id: productId,
            size: v.size,
            color: v.color,
            stock: v.stock,
          })),
        });
      }

      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product created successfully!");
      router.push("/products");
    } catch (err: any) {
      toast.error(err.message || "Failed to create product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="flex items-center gap-4">
        <Link href="/products" className="p-2 bg-white rounded-lg border border-[#e3e8ec] hover:bg-[#f4f6f8] transition-colors">
          <ArrowLeft size={20} className="text-[#111111]" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Add New Product</h1>
          <p className="text-[#6d8ea3] text-sm">Create a new product for your store.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="admin-card p-6 bg-white">
            <h3 className="text-lg font-bold text-[#111111] mb-4">Basic Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-1">Product Name *</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" placeholder="e.g. Premium Cotton T-Shirt" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-1">Description</label>
                <textarea rows={5} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" placeholder="Product description..."></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1">Brand</label>
                  <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" placeholder="Brand name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1">Category</label>
                  <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373] bg-white">
                    <option value="">Select Category</option>
                    {(categoriesData || []).map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div className="admin-card p-6 bg-white">
            <h3 className="text-lg font-bold text-[#111111] mb-4">Pricing & Inventory</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-1">Regular Price ($) *</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" placeholder="0.00" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-1">Sale Price ($)</label>
                <input type="number" value={salePrice} onChange={(e) => setSalePrice(e.target.value)} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" placeholder="0.00" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-1">SKU</label>
                <input type="text" value={sku} onChange={(e) => setSku(e.target.value)} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" placeholder="PROD-001" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-1">Stock Quantity</label>
                <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" placeholder="0" />
              </div>
            </div>
          </div>

          {/* Variants */}
          <div className="admin-card p-6 bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-[#111111]">Product Variants</h3>
              <button onClick={addVariant} className="text-sm font-medium text-[#4a7189] hover:text-[#243543] flex items-center gap-1 transition-colors">
                <Plus size={16} /> Add Variant
              </button>
            </div>
            <div className="space-y-3">
              {variants.map((variant, index) => (
                <div key={index} className="flex items-center gap-3 bg-[#f4f6f8] p-3 rounded-lg border border-[#e3e8ec]">
                  <div className="flex-1">
                    <label className="block text-xs font-medium text-[#6d8ea3] mb-1">Size</label>
                    <select value={variant.size} onChange={(e) => { const v = [...variants]; v[index].size = e.target.value; setVariants(v); }} className="w-full border border-[#e3e8ec] rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#d4a373] bg-white">
                      {["XS", "S", "M", "L", "XL", "XXL"].map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-medium text-[#6d8ea3] mb-1">Color</label>
                    <select value={variant.color} onChange={(e) => { const v = [...variants]; v[index].color = e.target.value; setVariants(v); }} className="w-full border border-[#e3e8ec] rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#d4a373] bg-white">
                      {["Black", "White", "Blue", "Red", "Green"].map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-medium text-[#6d8ea3] mb-1">Stock</label>
                    <input type="number" value={variant.stock} onChange={(e) => { const v = [...variants]; v[index].stock = Number(e.target.value); setVariants(v); }} className="w-full border border-[#e3e8ec] rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#d4a373]" />
                  </div>
                  <button onClick={() => removeVariant(index)} className="mt-5 p-1.5 text-[#6d8ea3] hover:text-red-500 transition-colors rounded-md hover:bg-white">
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          {/* Publish */}
          <div className="admin-card p-6 bg-white">
            <h3 className="text-lg font-bold text-[#111111] mb-4">Publish</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-[#111111] mb-1">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373] bg-white">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="hidden">Hidden</option>
              </select>
            </div>
            <label className="flex items-center gap-2 text-sm font-medium text-[#111111] mb-4 cursor-pointer">
              <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="rounded border-[#e3e8ec] text-[#d4a373] focus:ring-[#d4a373]" />
              Mark as Featured
            </label>
            <div className="flex flex-col gap-3">
              <button onClick={handleSubmit} disabled={saving} className="w-full bg-[#111111] hover:bg-[#243543] text-white py-2.5 rounded-lg font-medium transition-colors shadow-sm disabled:opacity-50 flex items-center justify-center gap-2">
                {saving && <Loader2 size={16} className="animate-spin" />}
                {status === "published" ? "Publish Product" : "Save as Draft"}
              </button>
              <Link href="/products" className="w-full bg-white border border-[#e3e8ec] text-[#111111] hover:bg-[#f4f6f8] py-2.5 rounded-lg font-medium transition-colors shadow-sm text-center">
                Cancel
              </Link>
            </div>
          </div>

          {/* Product Images */}
          <div className="admin-card p-6 bg-white">
            <h3 className="text-lg font-bold text-[#111111] mb-4">Product Images</h3>
            {images.length > 0 && (
              <div className="grid grid-cols-2 gap-3 mb-4">
                {images.map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-[#e3e8ec]">
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                    {img.uploading && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="text-center text-white">
                          <Loader2 className="w-5 h-5 animate-spin mx-auto mb-1" />
                          <span className="text-xs">{img.progress}%</span>
                        </div>
                      </div>
                    )}
                    {!img.uploading && (
                      <button onClick={() => removeImage(i)} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors">
                        <X size={12} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
            <label
              className="flex flex-col items-center justify-center w-full py-8 border-2 border-dashed border-[#c6d1da] rounded-xl cursor-pointer hover:bg-[#f4f6f8] hover:border-[#4a7189] transition-all group"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
            >
              <UploadCloud size={24} className="text-[#9cb2c1] group-hover:text-[#d4a373] transition-colors" />
              <p className="text-sm font-medium text-[#111111] mt-2">Click to upload or drag & drop</p>
              <p className="text-xs text-[#6d8ea3] mt-1">PNG, JPG or GIF (max. 5MB)</p>
              <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
