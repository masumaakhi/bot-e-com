import Image from "next/image";
import Link from "next/link";
import fs from "fs";
import path from "path";

export default function Hero() {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_banner_1784189119886.png"
          alt="BotBari Premium Collection"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">
          Elevate Your Style.
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl font-light drop-shadow-md">
          Discover the new season's collection. Minimalist design, premium quality, crafted for the modern individual.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            href="/shop" 
            className="px-8 py-4 bg-white text-brand-900 font-semibold rounded-full hover:bg-brand-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200"
          >
            Shop Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
