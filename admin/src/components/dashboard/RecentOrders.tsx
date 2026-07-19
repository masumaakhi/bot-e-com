import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const recentOrders = [
  { id: "#ORD-001", customer: "John Doe", date: "Today, 10:45 AM", amount: "$120.00", status: "Pending" },
  { id: "#ORD-002", customer: "Jane Smith", date: "Today, 09:30 AM", amount: "$85.50", status: "Processing" },
  { id: "#ORD-003", customer: "Robert Johnson", date: "Yesterday, 04:15 PM", amount: "$210.00", status: "Shipped" },
  { id: "#ORD-004", customer: "Emily Davis", date: "Yesterday, 11:20 AM", amount: "$45.00", status: "Delivered" },
  { id: "#ORD-005", customer: "Michael Brown", date: "Oct 15, 02:10 PM", amount: "$150.00", status: "Cancelled" },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Pending": return "bg-yellow-100 text-yellow-700";
    case "Confirmed": return "bg-blue-100 text-blue-700";
    case "Processing": return "bg-purple-100 text-purple-700";
    case "Shipped": return "bg-indigo-100 text-indigo-700";
    case "Delivered": return "bg-green-100 text-green-700";
    case "Cancelled": return "bg-red-100 text-red-700";
    default: return "bg-gray-100 text-gray-700";
  }
};

export default function RecentOrders() {
  return (
    <div className="admin-card overflow-hidden">
      <div className="p-5 border-b border-[#e3e8ec] flex justify-between items-center bg-white">
        <h3 className="text-lg font-bold text-[#111111]">Recent Orders</h3>
        <Link href="/orders" className="text-sm text-[#4a7189] hover:text-[#243543] font-medium flex items-center transition-colors">
          View All <ChevronRight size={16} />
        </Link>
      </div>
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
            {recentOrders.map((order) => (
              <tr key={order.id} className="hover:bg-[#f9f9f9] transition-colors">
                <td className="px-5 py-3 font-medium text-[#111111]">{order.id}</td>
                <td className="px-5 py-3 text-[#111111]">{order.customer}</td>
                <td className="px-5 py-3 text-[#6d8ea3]">{order.date}</td>
                <td className="px-5 py-3 font-medium text-[#111111]">{order.amount}</td>
                <td className="px-5 py-3">
                  <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold", getStatusColor(order.status))}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
