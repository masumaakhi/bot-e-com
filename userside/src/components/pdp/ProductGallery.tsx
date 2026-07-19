"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  if (!images || images.length === 0) return null;

  const activeImage = images[activeIndex];

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePosition({ x, y });
  };

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4 md:gap-6 sticky top-28 h-fit">
      
      {/* Thumbnails (Left on Desktop, Bottom on Mobile) */}
      <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible no-scrollbar w-full md:w-20 lg:w-24 flex-shrink-0">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`relative aspect-[4/5] w-20 md:w-full rounded-xl overflow-hidden flex-shrink-0 transition-all ${
              activeIndex === idx ? "ring-2 ring-brand-900 border-transparent shadow-md" : "border border-border opacity-70 hover:opacity-100"
            }`}
          >
            <Image
              src={img}
              alt={`${productName} thumbnail ${idx + 1}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div 
        className="relative aspect-[3/4] md:aspect-square w-full max-h-[700px] rounded-2xl overflow-hidden bg-surface group cursor-crosshair"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onMouseMove={handleMouseMove}
      >
        <Image
          src={activeImage}
          alt={productName}
          fill
          priority
          className={`object-cover object-center transition-all duration-300 ${isHovering ? "scale-150" : "scale-100"}`}
          style={{
            transformOrigin: isHovering ? `${mousePosition.x}% ${mousePosition.y}%` : "center center"
          }}
        />

        {/* Navigation Arrows (Mobile & Hover) */}
        {images.length > 1 && (
          <>
            <button 
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-brand-900 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white md:hidden md:group-hover:flex"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-brand-900 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white md:hidden md:group-hover:flex"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
        
        {/* Fullscreen Button */}
        <button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-500 hover:text-brand-900 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white">
           <Maximize2 className="w-5 h-5" />
        </button>

      </div>
    </div>
  );
}
