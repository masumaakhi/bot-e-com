"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Search, Filter, Edit, Trash2, Eye, Loader2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getGraphQLClient } from "@/lib/graphql-client";
import { GET_PRODUCTS, DELETE_PRODUCT, DELETE_PRODUCT_IMAGES, DELETE_PRODUCT_VARIANTS } from "@/lib/queries";
import toast from "react-hot-toast";

interface Product {
  id: string;
  name: string;
  sku: string;
  brand: string;
  price: number;
  sale_price: number | null;
  stock: number;
  status: string;
  created_at: string;
  category: { id: string; name: string } | null;
  product_images: { id: string; image_url: string; position: number }[];
  product_variants: { id: string; size: string; color: string; stock: number }[];
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "published": return "bg-green-100 text-green-700";
    case "draft": return "bg-gray-100 text-gray-700";
    case "hidden": return "bg-yellow-100 text-yellow-700";
    default: return "bg-gray-100 text-gray-700";
  }
};

export default function ProductsPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const limit = 10;

  const { data, isLoading } = useQuery({
    queryKey: ["products", page, search],
    queryFn: async () => {
      const client = getGraphQLClient();
      const where: any = {};
      if (search) {
        where._or = [
          { name: { _ilike: `%${search}%` } },
          { sku: { _ilike: `%${search}%` } },
          { brand: { _ilike: `%${search}%` } },
        ];
      }
      const res: any = await client.request(GET_PRODUCTS, { limit, offset: page * limit, where });
      return {
        products: res.products as Product[],
        total: res.products_aggregate.aggregate.count as number,
      };
    },
  });

  const products = data?.products || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / limit);

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const client = getGraphQLClient();
      await client.request(DELETE_PRODUCT_IMAGES, { product_id: id });
      await client.request(DELETE_PRODUCT_VARIANTS, { product_id: id });
      await client.request(DELETE_PRODUCT, { id });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product deleted");
      setDeleteId(null);
    },
    onError: (err: any) => toast.error(err.message || "Failed to delete"),
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Products</h1>
          <p className="text-[#6d8ea3] text-sm mt-1">Manage your product catalog, pricing, and inventory.</p>
        </div>
        <Link href="/products/add" className="bg-[#111111] hover:bg-[#243543] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
          <Plus size={18} /> Add Product
        </Link>
      </div>

      <div className="admin-card">
        <div className="p-4 border-b border-[#e3e8ec] flex flex-col sm:flex-row justify-between gap-4 bg-white">
          <div className="flex items-center bg-[#f4f6f8] rounded-lg px-3 py-2 w-full max-w-md focus-within:ring-2 focus-within:ring-[#d4a373] transition-all">
            <Search size={18} className="text-[#9cb2c1]" />
            <input type="text" value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }} placeholder="Search products by name, SKU, or brand..." className="bg-transparent border-none outline-none text-sm ml-2 w-full text-[#111111] placeholder:text-[#9cb2c1]" />
          </div>
        </div>

        {isLoading ? (
          <div className="p-12 text-center"><Loader2 className="w-8 h-8 animate-spin text-[#9cb2c1] mx-auto" /></div>
        ) : products.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-[#6d8ea3] font-medium">No products found</p>
            <Link href="/products/add" className="mt-3 inline-block text-sm text-[#d4a373] hover:underline font-medium">Add your first product</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-[#f4f6f8] text-[#6d8ea3]">
                <tr>
                  <th className="px-5 py-3 font-medium">Product</th>
                  <th className="px-5 py-3 font-medium">SKU</th>
                  <th className="px-5 py-3 font-medium">Category</th>
                  <th className="px-5 py-3 font-medium">Price</th>
                  <th className="px-5 py-3 font-medium">Stock</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3e8ec] bg-white">
                {products.map((product) => {
                  const mainImage = product.product_images?.[0]?.image_url;
                  return (
                    <tr key={product.id} className="hover:bg-[#f9f9f9] transition-colors group">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-md overflow-hidden bg-[#f4f6f8] flex-shrink-0">
                            {mainImage ? (
                              <img src={mainImage} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[#9cb2c1] text-xs font-bold">{product.name.charAt(0)}</div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-[#111111]">{product.name}</p>
                            <p className="text-xs text-[#6d8ea3]">{product.brand || "No brand"}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-[#6d8ea3]">{product.sku || "-"}</td>
                      <td className="px-5 py-3 text-[#111111]">{product.category?.name || "Uncategorized"}</td>
                      <td className="px-5 py-3">
                        <div className="flex flex-col">
                          <span className={product.sale_price ? "text-red-500 font-medium" : "text-[#111111] font-medium"}>
                            ${product.sale_price || product.price}
                          </span>
                          {product.sale_price && <span className="text-xs text-[#9cb2c1] line-through">${product.price}</span>}
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`font-medium ${product.stock < 10 ? (product.stock === 0 ? "text-red-500" : "text-yellow-600") : "text-[#111111]"}`}>
                          {product.stock}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBadge(product.status)}`}>{product.status}</span>
                      </td>
                      <td className="px-5 py-3 text-center">
                        <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link href={`/products/edit/${product.id}`} className="p-1.5 text-[#6d8ea3] hover:text-[#4a7189] hover:bg-[#e3e8ec] rounded-md transition-colors"><Edit size={16} /></Link>
                          <button onClick={() => setDeleteId(product.id)} className="p-1.5 text-[#6d8ea3] hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-[#e3e8ec] flex items-center justify-between bg-white">
            <p className="text-sm text-[#6d8ea3]">
              Showing <span className="font-medium text-[#111111]">{page * limit + 1}</span> to <span className="font-medium text-[#111111]">{Math.min((page + 1) * limit, total)}</span> of <span className="font-medium text-[#111111]">{total}</span>
            </p>
            <div className="flex gap-1">
              <button disabled={page === 0} onClick={() => setPage(page - 1)} className="px-3 py-1 border border-[#e3e8ec] rounded-md text-sm text-[#6d8ea3] hover:bg-[#f4f6f8] disabled:opacity-50">Previous</button>
              <button disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)} className="px-3 py-1 border border-[#e3e8ec] rounded-md text-sm text-[#6d8ea3] hover:bg-[#f4f6f8] disabled:opacity-50">Next</button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setDeleteId(null)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-[#111111] mb-2">Delete Product?</h3>
            <p className="text-sm text-[#6d8ea3] mb-6">This will permanently delete the product and all its images and variants.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 bg-white border border-[#e3e8ec] text-[#111111] py-2.5 rounded-lg font-medium hover:bg-[#f4f6f8] transition-colors">Cancel</button>
              <button onClick={() => deleteMutation.mutate(deleteId)} disabled={deleteMutation.isPending} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                {deleteMutation.isPending && <Loader2 size={16} className="animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
