"use client";

import React from "react";
import { Search, Bell, PanelLeftClose, PanelLeftOpen, Menu } from "lucide-react";

interface TopNavProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
  toggleMobileSidebar: () => void;
}

export default function TopNav({ isCollapsed, toggleSidebar, toggleMobileSidebar }: TopNavProps) {
  return (
    <header className="h-16 bg-white border-b border-[#e3e8ec] flex items-center justify-between px-4 lg:px-6 z-20 sticky top-0">
      <div className="flex items-center gap-4 flex-1">
        {/* Mobile Toggle */}
        <button 
          onClick={toggleMobileSidebar}
          className="lg:hidden p-2 text-[#6d8ea3] hover:text-[#111111] hover:bg-[#f4f6f8] rounded-lg transition-colors"
        >
          <Menu size={24} strokeWidth={1.5} />
        </button>

        {/* Desktop Toggle */}
        <button 
          onClick={toggleSidebar}
          className="hidden lg:block p-2 text-[#6d8ea3] hover:text-[#111111] hover:bg-[#f4f6f8] rounded-lg transition-colors"
        >
          {isCollapsed ? <PanelLeftOpen size={24} strokeWidth={1.5} /> : <PanelLeftClose size={24} strokeWidth={1.5} />}
        </button>

        {/* Global Search */}
        <div className="hidden sm:flex items-center bg-[#f4f6f8] rounded-lg px-3 py-2 w-full max-w-md focus-within:ring-2 focus-within:ring-[#d4a373] transition-all">
          <Search size={18} className="text-[#9cb2c1]" />
          <input 
            type="text" 
            placeholder="Search products, orders, or customers..." 
            className="bg-transparent border-none outline-none text-sm ml-2 w-full text-[#111111] placeholder:text-[#9cb2c1]"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 lg:gap-6">
        {/* Notifications */}
        <button className="relative p-2 text-[#6d8ea3] hover:text-[#243543] hover:bg-[#f4f6f8] rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>

        {/* Profile Dropdown */}
        <div className="flex items-center gap-3 cursor-pointer pl-4 border-l border-[#e3e8ec]">
          <div className="w-9 h-9 rounded-full bg-[#f4f6f8] overflow-hidden flex items-center justify-center border border-[#e3e8ec]">
            <span className="text-[#4a7189] font-medium text-sm">A</span>
          </div>
          <div className="hidden md:block text-sm text-right">
            <p className="font-bold text-[#111111] leading-tight">Admin User</p>
            <p className="text-[10px] font-bold text-[#6d8ea3] uppercase tracking-wider">Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
