"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, ArrowRight, KeyRound } from "lucide-react";
import { useToast } from "@/context/ToastContext";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setIsSubmitting(false);
    setIsSent(true);
    addToast("Password reset link sent to your email!");
  };

  return (
    <main className="flex min-h-screen bg-surface items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden p-8 sm:p-12 relative">
        
        <div className="mb-8 flex justify-center">
          <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center text-brand-900">
            <KeyRound className="w-8 h-8" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-center text-foreground mb-2">Forgot Password</h2>
        
        {!isSent ? (
          <>
            <p className="text-gray-500 text-center mb-8 text-sm">
              Enter the email address associated with your account and we'll send you a link to reset your password.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="email" 
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-12 pl-12 pr-4 bg-surface border border-border rounded-xl text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                />
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-brand-900 text-white rounded-xl font-bold hover:bg-brand-800 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand-900/20 disabled:opacity-70 mt-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Send Reset Link <ArrowRight className="w-4 h-4" /></>
                )}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center animate-in fade-in zoom-in duration-300">
            <p className="text-brand-900 font-semibold mb-6">
              Check your email! We've sent a password reset link to <span className="text-foreground">{email}</span>.
            </p>
            <button 
              onClick={() => setIsSent(false)}
              className="text-sm font-semibold text-gray-500 hover:text-brand-900 transition-colors"
            >
              Didn't receive it? Click to resend.
            </button>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-border flex justify-center">
          <Link href="/login" className="text-sm font-bold text-gray-600 hover:text-brand-900 flex items-center gap-2 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Login
          </Link>
        </div>

      </div>
    </main>
  );
}
