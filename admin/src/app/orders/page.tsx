"use client";

import React, { useState } from "react";
import { Search, Filter, Eye, Download, Loader2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getGraphQLClient } from "@/lib/graphql-client";
import { GET_ORDERS, UPDATE_ORDER_STATUS } from "@/lib/queries";
import toast from "react-hot-toast";

const ORDER_STATUSES = ["pending", "confirmed", "processing", "packed", "shipped", "out_for_delivery", "delivered", "cancelled"];

const getStatusColor = (status: string) => {
  const map: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-blue-100 text-blue-700",
    processing: "bg-purple-100 text-purple-700",
    packed: "bg-indigo-100 text-indigo-700",
    shipped: "bg-cyan-100 text-cyan-700",
    out_for_delivery: "bg-orange-100 text-orange-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };
  return map[status] || "bg-gray-100 text-gray-700";
};

const getPaymentColor = (s: string) => {
  const map: Record<string, string> = { paid: "text-green-600 bg-green-50", unpaid: "text-yellow-600 bg-yellow-50", refunded: "text-red-600 bg-red-50" };
  return map[s] || "text-gray-600 bg-gray-50";
};

const formatStatus = (s: string) => s.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

export default function OrdersPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const limit = 10;

  const { data, isLoading } = useQuery({
    queryKey: ["orders", page, search],
    queryFn: async () => {
      const client = getGraphQLClient();
      const where: any = {};
      if (search) {
        where._or = [{ id: { _eq: search.replace("#", "") } }];
      }
      const res: any = await client.request(GET_ORDERS, { limit, offset: page * limit, where: Object.keys(where).length ? where : undefined });
      return { orders: res.orders, total: res.orders_aggregate.aggregate.count };
    },
  });

  const orders = data?.orders || [];
  const total = data?.total || 0;

  const statusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const client = getGraphQLClient();
      const paymentStatus = status === "delivered" ? "paid" : status === "cancelled" ? "refunded" : undefined;
      return client.request(UPDATE_ORDER_STATUS, { id, status, payment_status: paymentStatus });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      toast.success("Order status updated!");
      setSelectedOrder(null);
    },
    onError: (err: any) => toast.error(err.message || "Failed to update"),
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Orders</h1>
          <p className="text-[#6d8ea3] text-sm mt-1">Manage and fulfill customer orders.</p>
        </div>
      </div>

      <div className="admin-card">
        <div className="p-4 border-b border-[#e3e8ec] flex bg-white">
          <div className="flex items-center bg-[#f4f6f8] rounded-lg px-3 py-2 w-full max-w-md focus-within:ring-2 focus-within:ring-[#d4a373] transition-all">
            <Search size={18} className="text-[#9cb2c1]" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by Order ID..." className="bg-transparent border-none outline-none text-sm ml-2 w-full text-[#111111] placeholder:text-[#9cb2c1]" />
          </div>
        </div>

        {isLoading ? (
          <div className="p-12 text-center"><Loader2 className="w-8 h-8 animate-spin text-[#9cb2c1] mx-auto" /></div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center"><p className="text-[#6d8ea3] font-medium">No orders found</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-[#f4f6f8] text-[#6d8ea3]">
                <tr>
                  <th className="px-5 py-3 font-medium">Order ID</th>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Payment</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Total</th>
                  <th className="px-5 py-3 font-medium text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3e8ec] bg-white">
                {orders.map((order: any) => (
                  <tr key={order.id} className="hover:bg-[#f9f9f9] transition-colors group">
                    <td className="px-5 py-4 font-medium text-[#111111]">#{order.id.slice(0, 8)}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#d4a373]/20 flex items-center justify-center text-[#d4a373] font-bold text-xs">
                          {(order.user?.displayName || order.user?.email || "?").charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium text-[#111111]">{order.user?.displayName || order.user?.email || "Unknown"}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[#6d8ea3]">{new Date(order.created_at).toLocaleDateString()}</td>
                    <td className="px-5 py-4">
                      <div className="flex flex-col gap-1">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-semibold w-fit ${getPaymentColor(order.payment_status)}`}>{formatStatus(order.payment_status)}</span>
                        <span className="text-xs text-[#9cb2c1]">{order.payment_method?.toUpperCase()}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>{formatStatus(order.status)}</span>
                    </td>
                    <td className="px-5 py-4 font-medium text-[#111111]">${order.total_amount}</td>
                    <td className="px-5 py-4 text-center">
                      <button onClick={() => setSelectedOrder(order)} className="p-1.5 text-[#6d8ea3] hover:text-[#4a7189] hover:bg-[#e3e8ec] rounded-md transition-colors"><Eye size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto p-4" onClick={() => setSelectedOrder(null)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 my-auto" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-[#111111] mb-1">Order #{selectedOrder.id.slice(0, 8)}</h3>
            <p className="text-xs text-[#6d8ea3] mb-6">{new Date(selectedOrder.created_at).toLocaleString()}</p>

            {/* Items */}
            <div className="space-y-3 mb-6">
              {selectedOrder.order_items?.map((item: any) => (
                <div key={item.id} className="flex items-center gap-3 p-2 bg-[#f4f6f8] rounded-lg">
                  {item.product_image && <img src={item.product_image} alt="" className="w-10 h-10 rounded object-cover" />}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#111111] truncate">{item.product_name}</p>
                    <p className="text-xs text-[#6d8ea3]">{item.size} / {item.color} × {item.quantity}</p>
                  </div>
                  <span className="font-medium text-sm">${item.price}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#e3e8ec] pt-4 mb-6 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-[#6d8ea3]">Subtotal</span><span className="font-medium">${selectedOrder.subtotal || selectedOrder.total_amount}</span></div>
              {selectedOrder.discount_amount > 0 && <div className="flex justify-between"><span className="text-[#6d8ea3]">Discount</span><span className="text-green-600 font-medium">-${selectedOrder.discount_amount}</span></div>}
              <div className="flex justify-between font-bold text-base"><span>Total</span><span>${selectedOrder.total_amount}</span></div>
            </div>

            {/* Update Status */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-[#111111] mb-2">Update Status</label>
              <div className="flex flex-wrap gap-2">
                {ORDER_STATUSES.map((s) => (
                  <button
                    key={s}
                    onClick={() => statusMutation.mutate({ id: selectedOrder.id, status: s })}
                    disabled={statusMutation.isPending || selectedOrder.status === s}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                      selectedOrder.status === s ? "bg-[#111111] text-white border-[#111111]" : "bg-white border-[#e3e8ec] text-[#6d8ea3] hover:border-[#4a7189] hover:text-[#111111]"
                    } disabled:opacity-50`}
                  >
                    {formatStatus(s)}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => setSelectedOrder(null)} className="w-full bg-white border border-[#e3e8ec] text-[#111111] py-2.5 rounded-lg font-medium hover:bg-[#f4f6f8] transition-colors mt-4">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
