"use client";

import React, { useState } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { Calendar, Download, TrendingUp, Users, ShoppingBag } from "lucide-react";

// Dummy Data
const salesData = [
  { name: "Jan", sales: 4000, orders: 240 },
  { name: "Feb", sales: 3000, orders: 139 },
  { name: "Mar", sales: 2000, orders: 980 },
  { name: "Apr", sales: 2780, orders: 390 },
  { name: "May", sales: 1890, orders: 480 },
  { name: "Jun", sales: 2390, orders: 380 },
  { name: "Jul", sales: 3490, orders: 430 },
];

const categoryData = [
  { name: "Men's Clothing", value: 400 },
  { name: "Women's Clothing", value: 300 },
  { name: "Accessories", value: 300 },
  { name: "Footwear", value: 200 },
];
const COLORS = ['#4a7189', '#d4a373', '#9cb2c1', '#16222b'];

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState("Last 7 Days");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Analytics</h1>
          <p className="text-[#6d8ea3] text-sm mt-1">Detailed business insights and performance metrics.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-[#e3e8ec] rounded-lg px-3 py-2 shadow-sm">
            <Calendar size={16} className="text-[#9cb2c1]" />
            <select 
              value={dateRange} 
              onChange={(e) => setDateRange(e.target.value)}
              className="text-sm font-medium text-[#111111] bg-transparent border-none outline-none cursor-pointer"
            >
              <option>Today</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>This Year</option>
              <option>Custom Range...</option>
            </select>
          </div>
          <button className="bg-[#111111] hover:bg-[#243543] text-white p-2 rounded-lg transition-colors shadow-sm" title="Export Report">
            <Download size={18} />
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="admin-card p-6 bg-white">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[#6d8ea3] text-sm font-medium mb-1">Total Revenue</p>
              <h3 className="text-2xl font-bold text-[#111111]">$84,250.00</h3>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><TrendingUp size={20} /></div>
          </div>
          <p className="text-sm mt-4 flex items-center gap-2">
            <span className="text-green-600 font-medium">+14.5%</span> 
            <span className="text-[#9cb2c1]">vs previous period</span>
          </p>
        </div>
        <div className="admin-card p-6 bg-white">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[#6d8ea3] text-sm font-medium mb-1">Total Orders</p>
              <h3 className="text-2xl font-bold text-[#111111]">1,245</h3>
            </div>
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg"><ShoppingBag size={20} /></div>
          </div>
          <p className="text-sm mt-4 flex items-center gap-2">
            <span className="text-green-600 font-medium">+8.2%</span> 
            <span className="text-[#9cb2c1]">vs previous period</span>
          </p>
        </div>
        <div className="admin-card p-6 bg-white">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[#6d8ea3] text-sm font-medium mb-1">New Customers</p>
              <h3 className="text-2xl font-bold text-[#111111]">342</h3>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-lg"><Users size={20} /></div>
          </div>
          <p className="text-sm mt-4 flex items-center gap-2">
            <span className="text-red-500 font-medium">-2.1%</span> 
            <span className="text-[#9cb2c1]">vs previous period</span>
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="admin-card p-6 bg-white h-[400px] flex flex-col">
          <h3 className="text-lg font-bold text-[#111111] mb-6">Revenue Overview</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e3e8ec" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9cb2c1', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9cb2c1', fontSize: 12 }} />
                <RechartsTooltip 
                  cursor={{ fill: '#f4f6f8' }} 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="sales" fill="#4a7189" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="admin-card p-6 bg-white h-[400px] flex flex-col">
          <h3 className="text-lg font-bold text-[#111111] mb-6">Sales by Category</h3>
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {/* Legend */}
          <div className="flex justify-center gap-4 flex-wrap mt-4">
            {categoryData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                <span className="text-xs font-medium text-[#6d8ea3]">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
