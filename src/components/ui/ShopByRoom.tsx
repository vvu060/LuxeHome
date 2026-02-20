"use client";

import Image from "next/image";
import Hotspot from "../common/Hotspot";

export default function ShopByRoom() {
  const roomImage = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2500&auto=format&fit=crop";

  const hotspots = [
    {
      x: 35, y: 55,
      product: { name: "Velvet Sofa", price: "$1,200", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=200" }
    },
    {
      x: 65, y: 30,
      product: { name: "Abstract Art Print", price: "$350", image: "https://images.unsplash.com/photo-1582562124811-c8ed263c9f84?q=80&w=200" }
    },
    {
      x: 50, y: 75,
      product: { name: "Handwoven Rug", price: "$800", image: "https://images.unsplash.com/photo-1575414723279-d95c90db09f5?q=80&w=200" }
    }
  ];

  return (
    <section className="py-24 bg-surface">
        <div className="max-w-[1920px] mx-auto px-6 md:px-12 mb-12 text-center">
            <h2 className="text-3xl md:text-5xl font-display font-medium text-primary">Shop The Look</h2>
            <p className="mt-4 text-text-secondary font-sans text-sm tracking-wide">Hover to discover products</p>
        </div>

        <div className="relative w-full aspect-[16/9] max-h-[80vh] overflow-hidden group">
            <Image 
                src={roomImage} 
                alt="Shop the Room" 
                fill 
                className="object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-black/10" />

            {/* Hotspots */}
            {hotspots.map((spot, i) => (
                <Hotspot key={i} {...spot} />
            ))}
        </div>
    </section>
  );
}
