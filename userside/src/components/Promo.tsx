"use client";

import { useState, useEffect } from "react";
import { Copy, Check } from "lucide-react";

export default function Promo() {
  const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 14, minutes: 35, seconds: 0 });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText("BOTBARI20");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 bg-brand-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">Limited Time Offer</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Elevate Your Wardrobe.<br/>Get 20% Off.</h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0 text-lg font-light">
              Discover our exclusive new arrivals and timeless classics. Use the code below at checkout to redeem your special discount on premium apparel.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-10">
              <div className="bg-white/10 border border-white/20 px-6 py-4 rounded-xl flex items-center justify-between min-w-[200px]">
                <span className="font-mono text-xl font-bold tracking-wider">BOTBARI20</span>
                <button 
                  onClick={handleCopy}
                  className="ml-4 text-accent hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
                  aria-label="Copy code"
                >
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
              <button className="px-8 py-4 bg-accent text-brand-950 font-bold rounded-xl hover:bg-white transition-colors w-full sm:w-auto shadow-[0_0_20px_rgba(212,163,115,0.3)]">
                Shop The Offer
              </button>
            </div>
          </div>

          {/* Timer */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end w-full">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm w-full max-w-md">
              <h3 className="text-center text-xl font-semibold mb-6">Offer ends in</h3>
              <div className="flex justify-between gap-4">
                {[
                  { label: "Days", value: timeLeft.days },
                  { label: "Hours", value: timeLeft.hours },
                  { label: "Mins", value: timeLeft.minutes },
                  { label: "Secs", value: timeLeft.seconds },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="bg-white/10 w-16 h-16 sm:w-20 sm:h-20 rounded-xl flex items-center justify-center mb-2 shadow-inner">
                      <span className="text-2xl sm:text-4xl font-bold font-mono">{item.value.toString().padStart(2, "0")}</span>
                    </div>
                    <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
