"use client";

import React from "react";
import KPICard from "@/components/dashboard/KPICard";
import RevenueChart from "@/components/dashboard/RevenueChart";
import TopProducts from "@/components/dashboard/TopProducts";
import { 
  DollarSign, 
  ShoppingCart, 
  ShoppingBag, 
  Users, 
  Package, 
  AlertTriangle,
  Loader2
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getGraphQLClient } from "@/lib/graphql-client";
import { GET_DASHBOARD_STATS, GET_ORDERS } from "@/lib/queries";
import Link from "next/link";

const getStatusColor = (status: string) => {
  const map: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-blue-100 text-blue-700",
    processing: "bg-purple-100 text-purple-700",
    shipped: "bg-indigo-100 text-indigo-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };
  return map[status] || "bg-gray-100 text-gray-700";
};
const formatStatus = (s: string) => s.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      const client = getGraphQLClient();
      return client.request(GET_DASHBOARD_STATS) as any;
    },
  });

  const { data: recentOrdersData } = useQuery({
    queryKey: ["recent-orders"],
    queryFn: async () => {
      const client = getGraphQLClient();
      const res: any = await client.request(GET_ORDERS, { limit: 5, offset: 0 });
      return res.orders;
    },
  });

  const totalProducts = stats?.products_aggregate?.aggregate?.count || 0;
  const totalOrders = stats?.orders_aggregate?.aggregate?.count || 0;
  const totalSales = stats?.orders_aggregate?.aggregate?.sum?.total_amount || 0;
  const todayOrders = stats?.today_orders?.aggregate?.count || 0;
  const totalCustomers = stats?.user_profiles_aggregate?.aggregate?.count || 0;
  const lowStock = stats?.low_stock?.aggregate?.count || 0;
  const recentOrders = recentOrdersData || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Dashboard Overview</h1>
          <p className="text-[#6d8ea3] text-sm mt-1">Welcome back, here's what's happening with BotBari today.</p>
        </div>
      </div>

      {statsLoading ? (
        <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#9cb2c1]" /></div>
      ) : (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <KPICard title="Total Sales" value={`$${Number(totalSales).toLocaleString()}`} icon={DollarSign} trend="up" trendValue={0} trendLabel="all time" colorClass="bg-blue-50 text-blue-600" />
            <KPICard title="Total Orders" value={totalOrders.toLocaleString()} icon={ShoppingCart} trend="up" trendValue={0} trendLabel="all time" colorClass="bg-purple-50 text-purple-600" />
            <KPICard title="Today's Orders" value={todayOrders.toString()} icon={ShoppingBag} trend="up" trendValue={0} trendLabel="today" colorClass="bg-[#d4a373]/10 text-[#d4a373]" />
            <KPICard title="Customers" value={totalCustomers.toLocaleString()} icon={Users} trend="up" trendValue={0} trendLabel="registered" colorClass="bg-green-50 text-green-600" />
            <KPICard title="Products" value={totalProducts.toLocaleString()} icon={Package} trend="up" trendValue={0} trendLabel="in catalog" colorClass="bg-indigo-50 text-indigo-600" />
            <KPICard title="Low Stock" value={lowStock.toString()} icon={AlertTriangle} trend="down" trendValue={0} trendLabel="items < 10" colorClass="bg-red-50 text-red-600" />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 h-[420px]"><RevenueChart /></div>
            <div className="lg:col-span-1 h-[420px]"><TopProducts /></div>
          </div>

          {/* Recent Orders */}
          <div className="admin-card overflow-hidden">
            <div className="p-5 border-b border-[#e3e8ec] flex justify-between items-center bg-white">
              <h3 className="text-lg font-bold text-[#111111]">Recent Orders</h3>
              <Link href="/orders" className="text-sm text-[#4a7189] hover:text-[#243543] font-medium transition-colors">View All →</Link>
            </div>
            {recentOrders.length === 0 ? (
              <div className="p-8 text-center text-[#6d8ea3]">No orders yet</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-[#f4f6f8] text-[#6d8ea3]">
                    <tr>
                      <th className="px-5 py-3 font-medium">Order ID</th>
                      <th className="px-5 py-3 font-medium">Customer</th>
                      <th className="px-5 py-3 font-medium">Date</th>
                      <th className="px-5 py-3 font-medium">Amount</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e3e8ec] bg-white">
                    {recentOrders.map((order: any) => (
                      <tr key={order.id} className="hover:bg-[#f9f9f9] transition-colors">
                        <td className="px-5 py-3 font-medium text-[#111111]">#{order.id.slice(0, 8)}</td>
                        <td className="px-5 py-3 text-[#111111]">{order.user?.displayName || order.user?.email || "Unknown"}</td>
                        <td className="px-5 py-3 text-[#6d8ea3]">{new Date(order.created_at).toLocaleDateString()}</td>
                        <td className="px-5 py-3 font-medium text-[#111111]">${order.total_amount}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>{formatStatus(order.status)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
