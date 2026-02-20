"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

const products = [
  { name: "Ceramic Vase", price: "$120", image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=800" },
  { name: "Marble Lamp", price: "$250", image: "https://images.unsplash.com/photo-1507473888900-52e1adad5420?q=80&w=800" },
  { name: "Linen Throw", price: "$90", image: "https://images.unsplash.com/photo-1517166357932-d2049588773d?q=80&w=800" },
  { name: "Wooden Stool", price: "$180", image: "https://images.unsplash.com/photo-1503602642458-2321114453ad?q=80&w=800" }
];

export default function NewArrivals() {
  return (
    <section className="py-32 px-6 md:px-12 max-w-[1920px] mx-auto">
      <div className="flex justify-between items-center mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-medium text-primary">New Arrivals</h2>
        <button className="hidden md:flex items-center gap-2 text-xs uppercase tracking-widest hover:text-accent transition-colors">
            View All <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {products.map((p, i) => (
            <div key={i} className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-secondary mb-4 overflow-hidden">
                    <Image 
                        src={p.image} 
                        alt={p.name} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <button className="absolute bottom-0 left-0 w-full py-3 bg-white text-black text-xs uppercase tracking-widest translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        Quick Add
                    </button>
                </div>
                <h3 className="text-lg font-display text-primary">{p.name}</h3>
                <p className="text-sm font-sans text-text-secondary mt-1">{p.price}</p>
            </div>
        ))}
      </div>
    </section>
  );
}
