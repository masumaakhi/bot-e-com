"use client";

import React, { useState } from "react";
import { Plus, Search, Edit, Trash2, X, UploadCloud, Loader2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getGraphQLClient } from "@/lib/graphql-client";
import { GET_CATEGORIES, INSERT_CATEGORY, UPDATE_CATEGORY, DELETE_CATEGORY } from "@/lib/queries";
import { uploadToImgBB } from "@/services/uploadService";
import toast from "react-hot-toast";

interface Category {
  id: string;
  name: string;
  image_url: string | null;
  status: string;
  created_at: string;
  products_aggregate: { aggregate: { count: number } };
}

export default function CategoriesPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formName, setFormName] = useState("");
  const [formStatus, setFormStatus] = useState("active");
  const [formImageUrl, setFormImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Fetch categories
  const { data, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const client = getGraphQLClient();
      const res: any = await client.request(GET_CATEGORIES);
      return res.categories as Category[];
    },
  });

  const categories = (data || []).filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // Insert mutation
  const insertMutation = useMutation({
    mutationFn: async (vars: { name: string; image_url: string | null; status: string }) => {
      const client = getGraphQLClient();
      return client.request(INSERT_CATEGORY, vars);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category created successfully!");
      closeModal();
    },
    onError: (err: any) => toast.error(err.message || "Failed to create category"),
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async (vars: { id: string; name: string; image_url: string | null; status: string }) => {
      const client = getGraphQLClient();
      return client.request(UPDATE_CATEGORY, vars);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category updated!");
      closeModal();
    },
    onError: (err: any) => toast.error(err.message || "Failed to update category"),
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const client = getGraphQLClient();
      return client.request(DELETE_CATEGORY, { id });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success("Category deleted");
      setDeleteId(null);
    },
    onError: (err: any) => toast.error(err.message || "Failed to delete"),
  });

  const openAddModal = () => {
    setEditingCategory(null);
    setFormName("");
    setFormStatus("active");
    setFormImageUrl("");
    setShowModal(true);
  };

  const openEditModal = (cat: Category) => {
    setEditingCategory(cat);
    setFormName(cat.name);
    setFormStatus(cat.status);
    setFormImageUrl(cat.image_url || "");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCategory(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToImgBB(file);
      setFormImageUrl(url);
      toast.success("Image uploaded!");
    } catch {
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = () => {
    if (!formName.trim()) {
      toast.error("Category name is required");
      return;
    }
    if (editingCategory) {
      updateMutation.mutate({ id: editingCategory.id, name: formName, image_url: formImageUrl || null, status: formStatus });
    } else {
      insertMutation.mutate({ name: formName, image_url: formImageUrl || null, status: formStatus });
    }
  };

  const isSaving = insertMutation.isPending || updateMutation.isPending;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Categories</h1>
          <p className="text-[#6d8ea3] text-sm mt-1">Organize your products into categories.</p>
        </div>
        <button onClick={openAddModal} className="bg-[#111111] hover:bg-[#243543] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
          <Plus size={18} /> Add Category
        </button>
      </div>

      <div className="admin-card">
        <div className="p-4 border-b border-[#e3e8ec] flex bg-white">
          <div className="flex items-center bg-[#f4f6f8] rounded-lg px-3 py-2 w-full max-w-md focus-within:ring-2 focus-within:ring-[#d4a373] transition-all">
            <Search size={18} className="text-[#9cb2c1]" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search categories..." className="bg-transparent border-none outline-none text-sm ml-2 w-full text-[#111111] placeholder:text-[#9cb2c1]" />
          </div>
        </div>

        {isLoading ? (
          <div className="p-12 text-center"><Loader2 className="w-8 h-8 animate-spin text-[#9cb2c1] mx-auto" /></div>
        ) : categories.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-[#6d8ea3] font-medium">No categories found</p>
            <button onClick={openAddModal} className="mt-3 text-sm text-[#d4a373] hover:underline font-medium">Create your first category</button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-[#f4f6f8] text-[#6d8ea3]">
                <tr>
                  <th className="px-5 py-3 font-medium">Category Name</th>
                  <th className="px-5 py-3 font-medium">Products</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3e8ec] bg-white">
                {categories.map((category) => (
                  <tr key={category.id} className="hover:bg-[#f9f9f9] transition-colors group">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#f4f6f8] flex-shrink-0">
                          {category.image_url ? (
                            <img src={category.image_url} alt={category.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[#9cb2c1] text-lg font-bold">{category.name.charAt(0)}</div>
                          )}
                        </div>
                        <span className="font-medium text-[#111111]">{category.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[#6d8ea3]">
                      <span className="font-medium text-[#111111]">{category.products_aggregate.aggregate.count}</span> products
                    </td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${category.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>
                        {category.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEditModal(category)} className="p-1.5 text-[#6d8ea3] hover:text-[#4a7189] hover:bg-[#e3e8ec] rounded-md transition-colors"><Edit size={16} /></button>
                        <button onClick={() => setDeleteId(category.id)} className="p-1.5 text-[#6d8ea3] hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={closeModal}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-[#111111]">{editingCategory ? "Edit Category" : "Add Category"}</h3>
              <button onClick={closeModal} className="text-[#9cb2c1] hover:text-[#111111]"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-1">Category Name *</label>
                <input type="text" value={formName} onChange={(e) => setFormName(e.target.value)} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" placeholder="e.g. Men's Clothing" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-1">Status</label>
                <select value={formStatus} onChange={(e) => setFormStatus(e.target.value)} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373] bg-white">
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#111111] mb-1">Category Image</label>
                {formImageUrl ? (
                  <div className="relative w-full h-32 rounded-lg overflow-hidden border border-[#e3e8ec]">
                    <img src={formImageUrl} alt="Category" className="w-full h-full object-cover" />
                    <button onClick={() => setFormImageUrl("")} className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full"><X size={14} /></button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[#c6d1da] rounded-xl cursor-pointer hover:bg-[#f4f6f8] hover:border-[#4a7189] transition-all">
                    {uploading ? <Loader2 className="w-6 h-6 animate-spin text-[#4a7189]" /> : <UploadCloud size={24} className="text-[#9cb2c1]" />}
                    <span className="text-xs text-[#6d8ea3] mt-2">{uploading ? "Uploading..." : "Click to upload"}</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                  </label>
                )}
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={closeModal} className="flex-1 bg-white border border-[#e3e8ec] text-[#111111] py-2.5 rounded-lg font-medium hover:bg-[#f4f6f8] transition-colors">Cancel</button>
              <button onClick={handleSubmit} disabled={isSaving} className="flex-1 bg-[#111111] hover:bg-[#243543] text-white py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                {isSaving && <Loader2 size={16} className="animate-spin" />}
                {editingCategory ? "Update" : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setDeleteId(null)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-[#111111] mb-2">Delete Category?</h3>
            <p className="text-sm text-[#6d8ea3] mb-6">This action cannot be undone. Products in this category will become uncategorized.</p>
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
