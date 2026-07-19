"use client";

import React, { useState } from "react";
import { Search, Filter, Eye, Ban, ShieldCheck, Loader2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getGraphQLClient } from "@/lib/graphql-client";
import { GET_CUSTOMERS, UPDATE_CUSTOMER_BLOCK } from "@/lib/queries";
import toast from "react-hot-toast";

export default function CustomersPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [blockTarget, setBlockTarget] = useState<{ id: string; name: string; block: boolean } | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["customers"],
    queryFn: async () => {
      const client = getGraphQLClient();
      const res: any = await client.request(GET_CUSTOMERS, { limit: 50, offset: 0 });
      return res.user_profiles || [];
    },
  });

  const customers = (data || []).filter((c: any) => {
    const name = c.display_name || c.user?.displayName || "";
    const email = c.user?.email || "";
    return name.toLowerCase().includes(search.toLowerCase()) || email.toLowerCase().includes(search.toLowerCase());
  });

  const blockMutation = useMutation({
    mutationFn: async ({ id, is_blocked }: { id: string; is_blocked: boolean }) => {
      const client = getGraphQLClient();
      return client.request(UPDATE_CUSTOMER_BLOCK, { id, is_blocked });
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      toast.success(vars.is_blocked ? "Customer blocked" : "Customer unblocked");
      setBlockTarget(null);
    },
    onError: (err: any) => toast.error(err.message || "Failed to update"),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#111111]">Customers</h1>
        <p className="text-[#6d8ea3] text-sm mt-1">Manage your customer accounts and view their order history.</p>
      </div>

      <div className="admin-card">
        <div className="p-4 border-b border-[#e3e8ec] bg-white">
          <div className="flex items-center bg-[#f4f6f8] rounded-lg px-3 py-2 w-full max-w-md focus-within:ring-2 focus-within:ring-[#d4a373] transition-all">
            <Search size={18} className="text-[#9cb2c1]" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customers by name or email..." className="bg-transparent border-none outline-none text-sm ml-2 w-full text-[#111111] placeholder:text-[#9cb2c1]" />
          </div>
        </div>

        {isLoading ? (
          <div className="p-12 text-center"><Loader2 className="w-8 h-8 animate-spin text-[#9cb2c1] mx-auto" /></div>
        ) : customers.length === 0 ? (
          <div className="p-12 text-center"><p className="text-[#6d8ea3] font-medium">No customers found</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-[#f4f6f8] text-[#6d8ea3]">
                <tr>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium">Phone</th>
                  <th className="px-5 py-3 font-medium">Role</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3e8ec] bg-white">
                {customers.map((customer: any) => {
                  const name = customer.display_name || customer.user?.displayName || "Unknown";
                  const email = customer.user?.email || "";
                  return (
                    <tr key={customer.id} className="hover:bg-[#f9f9f9] transition-colors group">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-[#e3e8ec] flex-shrink-0 border border-[#e3e8ec] flex items-center justify-center">
                            {customer.avatar_url ? (
                              <img src={customer.avatar_url} alt={name} className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-[#4a7189] font-bold text-sm">{name.charAt(0).toUpperCase()}</span>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-[#111111]">{name}</p>
                            <p className="text-xs text-[#6d8ea3]">{email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-[#6d8ea3]">{customer.phone || "-"}</td>
                      <td className="px-5 py-4">
                        <span className={`px-2.5 py-1 rounded text-xs font-semibold ${customer.role === "super_admin" ? "bg-purple-100 text-purple-700" : customer.role === "admin" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}>
                          {customer.role?.replace("_", " ")}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${customer.is_blocked ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                          {customer.is_blocked ? "Blocked" : "Active"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          {customer.is_blocked ? (
                            <button onClick={() => setBlockTarget({ id: customer.id, name, block: false })} className="p-1.5 text-[#6d8ea3] hover:text-green-600 hover:bg-green-50 rounded-md transition-colors" title="Unblock"><ShieldCheck size={18} /></button>
                          ) : (
                            <button onClick={() => setBlockTarget({ id: customer.id, name, block: true })} className="p-1.5 text-[#6d8ea3] hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Block"><Ban size={18} /></button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Block/Unblock Confirmation */}
      {blockTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setBlockTarget(null)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-[#111111] mb-2">{blockTarget.block ? "Block" : "Unblock"} Customer?</h3>
            <p className="text-sm text-[#6d8ea3] mb-6">
              {blockTarget.block ? `${blockTarget.name} will not be able to login or place orders.` : `${blockTarget.name} will regain access to their account.`}
            </p>
            <div className="flex gap-3">
              <button onClick={() => setBlockTarget(null)} className="flex-1 bg-white border border-[#e3e8ec] text-[#111111] py-2.5 rounded-lg font-medium hover:bg-[#f4f6f8] transition-colors">Cancel</button>
              <button onClick={() => blockMutation.mutate({ id: blockTarget.id, is_blocked: blockTarget.block })} disabled={blockMutation.isPending} className={`flex-1 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2 ${blockTarget.block ? "bg-red-600 hover:bg-red-700 text-white" : "bg-green-600 hover:bg-green-700 text-white"}`}>
                {blockMutation.isPending && <Loader2 size={16} className="animate-spin" />}
                {blockTarget.block ? "Block" : "Unblock"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
