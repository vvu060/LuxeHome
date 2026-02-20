"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface HotspotProps {
  x: number; // Percentage
  y: number; // Percentage
  product: {
    name: string;
    price: string;
    image: string;
  };
}

export default function Hotspot({ x, y, product }: HotspotProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="absolute z-20" 
      style={{ top: `${y}%`, left: `${x}%` }}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="relative w-8 h-8 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center group hover:scale-110 transition-transform duration-300">
        <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-50" />
        <div className="relative w-3 h-3 bg-white rounded-full flex items-center justify-center">
            <Plus className="w-2 h-2 text-black" />
        </div>
      </button>

      {/* Tooltip */}
      <div 
        className={cn(
          "absolute left-10 top-1/2 -translate-y-1/2 w-64 bg-white shadow-xl p-3 flex gap-4 transition-all duration-300 origin-left",
          isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
        )}
      >
        <div className="relative w-16 h-16 shrink-0 bg-gray-100">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
        <div className="flex flex-col justify-center">
            <h4 className="text-sm font-display font-medium text-primary leading-tight">{product.name}</h4>
            <span className="text-xs font-sans text-accent mt-1">{product.price}</span>
        </div>
      </div>
    </div>
  );
}
