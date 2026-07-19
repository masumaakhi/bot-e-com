"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import nhost from "@/lib/nhost";
import { Lock, Mail, Loader2, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { session, error } = await nhost.auth.signIn({ email, password });
      
      if (error) {
        throw new Error(error.message);
      }
      
      // In a real app, you would check if the user has admin role here
      // const user = session?.user;
      
      toast.success("Welcome to BotBari Admin");
      router.push("/");
    } catch (error: any) {
      toast.error(error.message || "Invalid login credentials");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6f8] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[#111111] mb-2">BotBari Admin</h1>
            <p className="text-[#6d8ea3] text-sm">Sign in to access the control panel</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-sm font-medium text-[#111111]">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9cb2c1]" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 bg-[#f4f6f8] border border-[#e3e8ec] rounded-lg text-sm focus:outline-none focus:border-[#4a7189] focus:ring-1 focus:ring-[#4a7189] transition-all"
                  placeholder="admin@botbari.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-[#111111]">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9cb2c1]" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 bg-[#f4f6f8] border border-[#e3e8ec] rounded-lg text-sm focus:outline-none focus:border-[#4a7189] focus:ring-1 focus:ring-[#4a7189] transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 bg-[#111111] hover:bg-[#243543] text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 mt-4 disabled:opacity-70"
            >
              {isSubmitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>Sign In <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>
        </div>
        <div className="bg-[#f4f6f8] p-4 text-center border-t border-[#e3e8ec]">
          <p className="text-xs text-[#6d8ea3]">Secure Admin Access Only</p>
        </div>
      </div>
    </div>
  );
}
