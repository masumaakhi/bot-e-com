import React from "react";
import { LucideIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface KPICardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend: string;
  trendValue: number;
  trendLabel: string;
  colorClass: string;
}

export default function KPICard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendValue, 
  trendLabel,
  colorClass
}: KPICardProps) {
  const isPositive = trendValue >= 0;

  return (
    <div className="admin-card p-5 group hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-[#6d8ea3] text-sm font-medium mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-[#111111]">{value}</h3>
        </div>
        <div className={cn("p-3 rounded-lg flex items-center justify-center", colorClass)}>
          <Icon size={20} />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className={cn(
          "text-xs font-semibold px-2 py-1 rounded-full",
          isPositive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
        )}>
          {isPositive ? "+" : ""}{trendValue}%
        </span>
        <span className="text-[#9cb2c1] text-xs">{trendLabel}</span>
      </div>
    </div>
  );
}
