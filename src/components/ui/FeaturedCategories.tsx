"use client";

import Link from "next/link";
import Image from "next/image";

const categories = [
  { name: "Ceramics", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=2070&auto=format&fit=crop" },
  { name: "Lighting", image: "https://images.unsplash.com/photo-1513506003011-38f45e86c434?q=80&w=2070&auto=format&fit=crop" },
  { name: "Furniture", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2158&auto=format&fit=crop" },
];

export default function FeaturedCategories() {
  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {categories.map((cat, idx) => (
          <Link href={`/shop/${cat.name.toLowerCase()}`} key={idx} className="group relative aspect-[4/5] overflow-hidden">
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
            <div className="absolute bottom-8 left-8">
              <h3 className="text-white font-display text-3xl">{cat.name}</h3>
              <span className="text-white/80 text-xs uppercase tracking-widest mt-2 block opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">
                View Collection
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
