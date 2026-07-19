"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  Layers, 
  ShoppingCart, 
  Users, 
  Megaphone, 
  BarChart3, 
  Settings, 
  LogOut,
  X
} from "lucide-react";

const MENU_ITEMS = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Products", href: "/products", icon: Package },
  { name: "Categories", href: "/categories", icon: Layers },
  { name: "Orders", href: "/orders", icon: ShoppingCart },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Marketing", href: "/marketing", icon: Megaphone },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

interface SidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  setIsMobileOpen: (val: boolean) => void;
}

export default function Sidebar({ isCollapsed, isMobileOpen, setIsMobileOpen }: SidebarProps) {
  const pathname = usePathname();

  const isRouteActive = (href: string) => {
    if (href === "/" && pathname !== "/") return false;
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Desktop & Mobile */}
      <aside 
        className={`
          bg-white border-r border-[#e3e8ec] h-screen flex flex-col transition-all duration-300 ease-in-out z-50 flex-shrink-0
          fixed inset-y-0 left-0
          lg:sticky lg:top-0
          ${isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}
          ${isCollapsed ? 'lg:w-[88px]' : 'lg:w-[240px]'}
        `}
      >
        {/* Sidebar Header */}
        <div className={`h-16 flex items-center gap-3 border-b border-[#e3e8ec] ${isCollapsed ? 'lg:justify-center px-0' : 'px-6'}`}>
          {/* Mobile close button (only visible on mobile) */}
          {isMobileOpen && (
            <button onClick={() => setIsMobileOpen(false)} className="lg:hidden absolute right-4 text-[#9cb2c1] hover:text-[#111111]">
              <X size={20} />
            </button>
          )}

          <div className="w-8 h-8 rounded bg-[#d4a373] flex items-center justify-center text-white font-bold text-lg flex-shrink-0 ml-4 lg:ml-0">
            B
          </div>
          
          <div className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${isCollapsed && !isMobileOpen ? 'opacity-0 w-0' : 'opacity-100 w-auto'}`}>
            <h1 className="text-lg font-bold text-[#111111] leading-tight">BotBari</h1>
            <p className="text-[9px] font-bold text-[#6d8ea3] tracking-wider uppercase">Admin Panel</p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className={`flex-1 py-6 ${isCollapsed ? 'px-3' : 'px-4'} overflow-y-auto no-scrollbar`}>
          <p className={`text-xs font-bold text-[#9cb2c1] px-2 tracking-wider transition-all duration-300 ${isCollapsed && !isMobileOpen ? 'opacity-0 h-0 overflow-hidden m-0' : 'opacity-100 h-auto mb-4'}`}>
            NAVIGATION
          </p>
          <nav className="space-y-1">
            {MENU_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  title={isCollapsed ? item.name : undefined}
                  className={`flex items-center justify-between py-3 rounded-xl transition-all font-medium text-sm ${isCollapsed ? 'px-3 justify-center' : 'px-4'} ${
                    active 
                      ? 'bg-[#f4f6f8] text-[#111111]' 
                      : 'text-[#6d8ea3] hover:bg-[#f4f6f8] hover:text-[#111111]'
                  }`}
                >
                  <div className="flex items-center gap-4 overflow-hidden whitespace-nowrap">
                    <Icon size={20} strokeWidth={active ? 2.5 : 2} className={`flex-shrink-0 ${active ? 'text-[#d4a373]' : 'text-[#9cb2c1]'}`} />
                    <span className={`transition-all duration-300 ${isCollapsed && !isMobileOpen ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100 w-auto'}`}>
                      {item.name}
                    </span>
                  </div>
                  {active && (
                    <span className={`text-[#d4a373] flex-shrink-0 transition-all duration-300 ${isCollapsed && !isMobileOpen ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100 w-auto'}`}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout Section */}
        <div className={`p-4 border-t border-[#e3e8ec] ${isCollapsed ? 'flex justify-center' : ''}`}>
          <button 
            className={`flex items-center gap-4 py-3 rounded-xl transition-all font-medium text-sm w-full ${isCollapsed ? 'px-3 justify-center' : 'px-4'} text-[#6d8ea3] hover:bg-red-50 hover:text-red-600`}
            title={isCollapsed ? "Logout" : undefined}
          >
            <LogOut size={20} strokeWidth={2} className="flex-shrink-0" />
            <span className={`transition-all duration-300 ${isCollapsed && !isMobileOpen ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100 w-auto'}`}>
              Logout
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}
