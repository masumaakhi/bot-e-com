"use client";

import React, { useState } from "react";
import { Plus, Search, Edit, Trash2, Tag, Copy, Image as ImageIcon, Zap, GripVertical, X, Loader2, UploadCloud } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getGraphQLClient } from "@/lib/graphql-client";
import { GET_COUPONS, INSERT_COUPON, UPDATE_COUPON, DELETE_COUPON, GET_BANNERS, INSERT_BANNER, DELETE_BANNER, GET_FLASH_SALES } from "@/lib/queries";
import { uploadToImgBB } from "@/services/uploadService";
import toast from "react-hot-toast";

export default function MarketingPage() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("coupons");

  // ===== COUPONS =====
  const { data: couponsData, isLoading: couponsLoading } = useQuery({
    queryKey: ["coupons"],
    queryFn: async () => { const client = getGraphQLClient(); const res: any = await client.request(GET_COUPONS); return res.coupons; },
    enabled: activeTab === "coupons",
  });
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [couponForm, setCouponForm] = useState({ code: "", discount_type: "percentage", discount_value: "", min_order_amount: "", usage_limit: "", expiry_date: "", status: "active" });

  const insertCouponMutation = useMutation({
    mutationFn: async () => {
      const client = getGraphQLClient();
      return client.request(INSERT_COUPON, {
        code: couponForm.code,
        discount_type: couponForm.discount_type,
        discount_value: Number(couponForm.discount_value),
        min_order_amount: couponForm.min_order_amount ? Number(couponForm.min_order_amount) : null,
        usage_limit: couponForm.usage_limit ? Number(couponForm.usage_limit) : null,
        expiry_date: couponForm.expiry_date || null,
        status: couponForm.status,
      });
    },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["coupons"] }); toast.success("Coupon created!"); setShowCouponModal(false); },
    onError: (err: any) => toast.error(err.message || "Failed"),
  });

  const deleteCouponMutation = useMutation({
    mutationFn: async (id: string) => { const client = getGraphQLClient(); return client.request(DELETE_COUPON, { id }); },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["coupons"] }); toast.success("Coupon deleted"); },
  });

  // ===== BANNERS =====
  const { data: bannersData, isLoading: bannersLoading } = useQuery({
    queryKey: ["banners"],
    queryFn: async () => { const client = getGraphQLClient(); const res: any = await client.request(GET_BANNERS); return res.banners; },
    enabled: activeTab === "banners",
  });
  const [showBannerModal, setShowBannerModal] = useState(false);
  const [bannerForm, setBannerForm] = useState({ title: "", image_url: "", link_url: "" });
  const [bannerUploading, setBannerUploading] = useState(false);

  const handleBannerImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBannerUploading(true);
    try {
      const url = await uploadToImgBB(file);
      setBannerForm((prev) => ({ ...prev, image_url: url }));
    } catch { toast.error("Upload failed"); }
    finally { setBannerUploading(false); }
  };

  const insertBannerMutation = useMutation({
    mutationFn: async () => {
      const client = getGraphQLClient();
      return client.request(INSERT_BANNER, { title: bannerForm.title, image_url: bannerForm.image_url, link_url: bannerForm.link_url || null, position: (bannersData?.length || 0) + 1, status: "active" });
    },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["banners"] }); toast.success("Banner added!"); setShowBannerModal(false); },
    onError: (err: any) => toast.error(err.message || "Failed"),
  });

  const deleteBannerMutation = useMutation({
    mutationFn: async (id: string) => { const client = getGraphQLClient(); return client.request(DELETE_BANNER, { id }); },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["banners"] }); toast.success("Banner deleted"); },
  });

  // ===== FLASH SALES =====
  const { data: flashData, isLoading: flashLoading } = useQuery({
    queryKey: ["flash_sales"],
    queryFn: async () => { const client = getGraphQLClient(); const res: any = await client.request(GET_FLASH_SALES); return res.flash_sales; },
    enabled: activeTab === "flash",
  });

  const coupons = couponsData || [];
  const banners = bannersData || [];
  const flashSales = flashData || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Marketing</h1>
          <p className="text-[#6d8ea3] text-sm mt-1">Manage promotions, banners, and flash sales.</p>
        </div>
        <button
          onClick={() => { if (activeTab === "coupons") { setCouponForm({ code: "", discount_type: "percentage", discount_value: "", min_order_amount: "", usage_limit: "", expiry_date: "", status: "active" }); setShowCouponModal(true); } else if (activeTab === "banners") { setBannerForm({ title: "", image_url: "", link_url: "" }); setShowBannerModal(true); } }}
          className="bg-[#111111] hover:bg-[#243543] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2"
        >
          <Plus size={18} />
          {activeTab === "coupons" ? "Add Coupon" : activeTab === "banners" ? "Upload Banner" : "Create Flash Sale"}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-[#e3e8ec]">
        {[{ key: "coupons", label: "Coupons", icon: Tag }, { key: "banners", label: "Banners", icon: ImageIcon }, { key: "flash", label: "Flash Sales", icon: Zap }].map((tab) => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === tab.key ? "text-[#111111]" : "text-[#6d8ea3] hover:text-[#111111]"}`}>
            <div className="flex items-center gap-2"><tab.icon size={16} /> {tab.label}</div>
            {activeTab === tab.key && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4a373] rounded-t-full"></div>}
          </button>
        ))}
      </div>

      <div className="admin-card bg-white">
        {/* Coupons */}
        {activeTab === "coupons" && (couponsLoading ? <div className="p-12 text-center"><Loader2 className="w-8 h-8 animate-spin text-[#9cb2c1] mx-auto" /></div> : coupons.length === 0 ? <div className="p-12 text-center text-[#6d8ea3]">No coupons yet</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-[#f4f6f8] text-[#6d8ea3]"><tr><th className="px-5 py-3 font-medium">Code</th><th className="px-5 py-3 font-medium">Discount</th><th className="px-5 py-3 font-medium">Usage</th><th className="px-5 py-3 font-medium">Expiry</th><th className="px-5 py-3 font-medium">Status</th><th className="px-5 py-3 font-medium text-right">Actions</th></tr></thead>
              <tbody className="divide-y divide-[#e3e8ec]">
                {coupons.map((c: any) => (
                  <tr key={c.id} className="hover:bg-[#f9f9f9] transition-colors group">
                    <td className="px-5 py-4"><span className="font-bold text-[#111111] bg-gray-100 px-2 py-1 rounded">{c.code}</span></td>
                    <td className="px-5 py-4 font-medium text-[#111111]">{c.discount_type === "percentage" ? `${c.discount_value}%` : `$${c.discount_value}`}</td>
                    <td className="px-5 py-4"><span className="font-medium text-[#111111]">{c.times_used}</span><span className="text-[#6d8ea3]"> / {c.usage_limit || "∞"}</span></td>
                    <td className="px-5 py-4 text-[#6d8ea3]">{c.expiry_date ? new Date(c.expiry_date).toLocaleDateString() : "No Expiry"}</td>
                    <td className="px-5 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${c.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{c.status}</span></td>
                    <td className="px-5 py-4 text-right"><button onClick={() => deleteCouponMutation.mutate(c.id)} className="p-1.5 text-[#6d8ea3] hover:text-red-600 hover:bg-red-50 rounded-md transition-colors opacity-0 group-hover:opacity-100"><Trash2 size={16} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

        {/* Banners */}
        {activeTab === "banners" && (bannersLoading ? <div className="p-12 text-center"><Loader2 className="w-8 h-8 animate-spin text-[#9cb2c1] mx-auto" /></div> : banners.length === 0 ? <div className="p-12 text-center text-[#6d8ea3]">No banners yet</div> : (
          <div className="p-5 space-y-4">
            {banners.map((b: any) => (
              <div key={b.id} className="flex items-center justify-between p-4 border border-[#e3e8ec] rounded-lg hover:border-[#4a7189] transition-colors group bg-white">
                <div className="flex items-center gap-4">
                  <GripVertical size={20} className="text-[#9cb2c1]" />
                  <div className="w-24 h-12 rounded bg-[#e3e8ec] overflow-hidden"><img src={b.image_url} alt={b.title} className="w-full h-full object-cover" /></div>
                  <div><h4 className="font-medium text-[#111111]">{b.title}</h4><p className="text-xs text-[#6d8ea3]">Position: {b.position}</p></div>
                </div>
                <button onClick={() => deleteBannerMutation.mutate(b.id)} className="p-2 text-[#6d8ea3] hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"><Trash2 size={16} /></button>
              </div>
            ))}
          </div>
        ))}

        {/* Flash Sales */}
        {activeTab === "flash" && (flashLoading ? <div className="p-12 text-center"><Loader2 className="w-8 h-8 animate-spin text-[#9cb2c1] mx-auto" /></div> : flashSales.length === 0 ? <div className="p-12 text-center text-[#6d8ea3]">No flash sales yet</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-[#f4f6f8] text-[#6d8ea3]"><tr><th className="px-5 py-3 font-medium">Title</th><th className="px-5 py-3 font-medium">Discount</th><th className="px-5 py-3 font-medium">Start</th><th className="px-5 py-3 font-medium">End</th><th className="px-5 py-3 font-medium">Status</th></tr></thead>
              <tbody className="divide-y divide-[#e3e8ec]">
                {flashSales.map((s: any) => (
                  <tr key={s.id} className="hover:bg-[#f9f9f9] transition-colors">
                    <td className="px-5 py-4 font-bold text-[#111111]">{s.title}</td>
                    <td className="px-5 py-4 font-medium text-[#d4a373]">{s.discount_percentage}%</td>
                    <td className="px-5 py-4 text-[#6d8ea3]">{new Date(s.start_time).toLocaleString()}</td>
                    <td className="px-5 py-4 text-[#6d8ea3]">{new Date(s.end_time).toLocaleString()}</td>
                    <td className="px-5 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${s.status === "active" ? "bg-green-100 text-green-700" : s.status === "upcoming" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"}`}>{s.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      {/* Add Coupon Modal */}
      {showCouponModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setShowCouponModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4"><h3 className="text-lg font-bold">Add Coupon</h3><button onClick={() => setShowCouponModal(false)}><X size={20} /></button></div>
            <div className="space-y-3">
              <input type="text" placeholder="Coupon Code" value={couponForm.code} onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" />
              <div className="grid grid-cols-2 gap-3">
                <select value={couponForm.discount_type} onChange={(e) => setCouponForm({ ...couponForm, discount_type: e.target.value })} className="border border-[#e3e8ec] rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[#d4a373]"><option value="percentage">Percentage</option><option value="fixed">Fixed Amount</option></select>
                <input type="number" placeholder="Discount Value" value={couponForm.discount_value} onChange={(e) => setCouponForm({ ...couponForm, discount_value: e.target.value })} className="border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input type="number" placeholder="Usage Limit" value={couponForm.usage_limit} onChange={(e) => setCouponForm({ ...couponForm, usage_limit: e.target.value })} className="border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" />
                <input type="date" value={couponForm.expiry_date} onChange={(e) => setCouponForm({ ...couponForm, expiry_date: e.target.value })} className="border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" />
              </div>
            </div>
            <button onClick={() => insertCouponMutation.mutate()} disabled={insertCouponMutation.isPending} className="w-full mt-4 bg-[#111111] hover:bg-[#243543] text-white py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
              {insertCouponMutation.isPending && <Loader2 size={16} className="animate-spin" />} Create Coupon
            </button>
          </div>
        </div>
      )}

      {/* Add Banner Modal */}
      {showBannerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setShowBannerModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4"><h3 className="text-lg font-bold">Upload Banner</h3><button onClick={() => setShowBannerModal(false)}><X size={20} /></button></div>
            <div className="space-y-3">
              <input type="text" placeholder="Banner Title" value={bannerForm.title} onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" />
              <input type="text" placeholder="Link URL (optional)" value={bannerForm.link_url} onChange={(e) => setBannerForm({ ...bannerForm, link_url: e.target.value })} className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373]" />
              {bannerForm.image_url ? (
                <div className="relative w-full h-32 rounded-lg overflow-hidden border border-[#e3e8ec]">
                  <img src={bannerForm.image_url} alt="" className="w-full h-full object-cover" />
                  <button onClick={() => setBannerForm({ ...bannerForm, image_url: "" })} className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full"><X size={14} /></button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[#c6d1da] rounded-xl cursor-pointer hover:bg-[#f4f6f8] hover:border-[#4a7189] transition-all">
                  {bannerUploading ? <Loader2 className="w-6 h-6 animate-spin text-[#4a7189]" /> : <UploadCloud size={24} className="text-[#9cb2c1]" />}
                  <span className="text-xs text-[#6d8ea3] mt-2">{bannerUploading ? "Uploading..." : "Click to upload"}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleBannerImageUpload} disabled={bannerUploading} />
                </label>
              )}
            </div>
            <button onClick={() => insertBannerMutation.mutate()} disabled={insertBannerMutation.isPending || !bannerForm.image_url} className="w-full mt-4 bg-[#111111] hover:bg-[#243543] text-white py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
              {insertBannerMutation.isPending && <Loader2 size={16} className="animate-spin" />} Add Banner
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
