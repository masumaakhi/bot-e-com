"use client";

import React, { useState } from "react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

const dataDaily = [
  { name: "Mon", revenue: 4000 },
  { name: "Tue", revenue: 3000 },
  { name: "Wed", revenue: 2000 },
  { name: "Thu", revenue: 2780 },
  { name: "Fri", revenue: 1890 },
  { name: "Sat", revenue: 2390 },
  { name: "Sun", revenue: 3490 },
];

const dataWeekly = [
  { name: "Week 1", revenue: 14000 },
  { name: "Week 2", revenue: 23000 },
  { name: "Week 3", revenue: 12000 },
  { name: "Week 4", revenue: 19780 },
];

const dataMonthly = [
  { name: "Jan", revenue: 44000 },
  { name: "Feb", revenue: 53000 },
  { name: "Mar", revenue: 62000 },
  { name: "Apr", revenue: 49780 },
  { name: "May", revenue: 71000 },
  { name: "Jun", revenue: 82000 },
];

export default function RevenueChart() {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly">("daily");

  const getData = () => {
    switch (timeframe) {
      case "daily": return dataDaily;
      case "weekly": return dataWeekly;
      case "monthly": return dataMonthly;
    }
  };

  return (
    <div className="admin-card p-6 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h3 className="text-lg font-bold text-[#111111]">Revenue Overview</h3>
          <p className="text-sm text-[#6d8ea3]">Track your business revenue over time</p>
        </div>
        <div className="flex bg-[#f4f6f8] rounded-lg p-1 mt-3 sm:mt-0">
          <button 
            onClick={() => setTimeframe("daily")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${timeframe === "daily" ? "bg-white text-[#111111] shadow-sm" : "text-[#6d8ea3] hover:text-[#111111]"}`}
          >
            Daily
          </button>
          <button 
            onClick={() => setTimeframe("weekly")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${timeframe === "weekly" ? "bg-white text-[#111111] shadow-sm" : "text-[#6d8ea3] hover:text-[#111111]"}`}
          >
            Weekly
          </button>
          <button 
            onClick={() => setTimeframe("monthly")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${timeframe === "monthly" ? "bg-white text-[#111111] shadow-sm" : "text-[#6d8ea3] hover:text-[#111111]"}`}
          >
            Monthly
          </button>
        </div>
      </div>
      
      <div className="flex-1 min-h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={getData()}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4a7189" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4a7189" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e3e8ec" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9cb2c1', fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9cb2c1', fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              itemStyle={{ color: '#111111', fontWeight: 600 }}
              formatter={(value) => [`$${value}`, 'Revenue']}
            />
            <Area type="monotone" dataKey="revenue" stroke="#4a7189" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
