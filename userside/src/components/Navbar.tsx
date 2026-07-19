"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, User, Menu, ChevronDown, LogOut } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import SearchModal from "./SearchModal";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="text-2xl font-bold tracking-tight text-foreground">
                BOTBARI
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="group relative">
                <button className="flex items-center text-sm font-medium text-foreground hover:text-brand-500 transition-colors">
                  Categories <ChevronDown className="ml-1 w-4 h-4 transition-transform group-hover:rotate-180" />
                </button>
                <div className="absolute top-full left-0 w-48 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-background border border-border rounded-lg shadow-lg py-2">
                    <Link href="/men" className="block px-4 py-2 text-sm text-foreground hover:bg-brand-50 hover:text-brand-700">Men</Link>
                    <Link href="/women" className="block px-4 py-2 text-sm text-foreground hover:bg-brand-50 hover:text-brand-700">Women</Link>
                    <Link href="/kids" className="block px-4 py-2 text-sm text-foreground hover:bg-brand-50 hover:text-brand-700">Kids</Link>
                    <Link href="/accessories" className="block px-4 py-2 text-sm text-foreground hover:bg-brand-50 hover:text-brand-700">Accessories</Link>
                  </div>
                </div>
              </div>
              <Link href="/new-arrivals" className="text-sm font-medium text-foreground hover:text-brand-500 transition-colors">New Arrivals</Link>
              <Link href="/sale" className="text-sm font-medium text-accent hover:text-brand-500 transition-colors">Sale</Link>
            </div>

            {/* Search, Cart, Profile */}
            <div className="hidden md:flex items-center space-x-6">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2 sm:p-2.5 rounded-full hover:bg-gray-50 transition-colors text-gray-700 hover:text-brand-900 group hidden sm:block"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:scale-110" />
              </button>
              
              <Link href="/cart" className="relative p-2 sm:p-2.5 rounded-full hover:bg-gray-50 transition-colors text-gray-700 hover:text-brand-900 group">
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:scale-110" />
                {mounted && totalItems > 0 && (
                  <span className="absolute top-1 sm:top-1 right-1 sm:right-1 bg-red-500 text-white text-[9px] sm:text-[10px] font-bold h-3.5 w-3.5 sm:h-4 sm:w-4 flex items-center justify-center rounded-full border border-white">
                    {totalItems}
                  </span>
                )}
              </Link>

              <div className="group relative">
                <button className="text-foreground hover:text-brand-500 transition-colors flex items-center gap-2">
                  <User className="w-5 h-5" />
                  {mounted && user && <span className="text-sm font-semibold truncate max-w-[100px] hidden lg:block">{user.name}</span>}
                </button>
                <div className="absolute top-full right-0 w-48 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-background border border-border rounded-lg shadow-lg py-2">
                    {user ? (
                      <>
                        <div className="px-4 py-3 border-b border-border mb-1">
                          <p className="text-sm font-bold text-foreground truncate">{user.name}</p>
                          <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        </div>
                        <Link href="/profile" className="block px-4 py-2 text-sm text-foreground hover:bg-brand-50 hover:text-brand-700">My Profile</Link>
                        <Link href="/orders" className="block px-4 py-2 text-sm text-foreground hover:bg-brand-50 hover:text-brand-700">My Orders</Link>
                        <Link href="/wishlist" className="block px-4 py-2 text-sm text-foreground hover:bg-brand-50 hover:text-brand-700">Wishlist</Link>
                        <div className="border-t border-border my-1"></div>
                        <button onClick={logout} className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                          <LogOut className="w-4 h-4 mr-2" /> Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <Link href="/login" className="block px-4 py-2 text-sm text-foreground hover:bg-brand-50 hover:text-brand-700">Sign In</Link>
                        <Link href="/register" className="block px-4 py-2 text-sm text-foreground hover:bg-brand-50 hover:text-brand-700">Create Account</Link>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <button onClick={() => setIsSearchOpen(true)} className="text-foreground">
                <Search className="w-6 h-6" />
              </button>
              <button className="text-foreground hover:text-brand-500 transition-colors">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
