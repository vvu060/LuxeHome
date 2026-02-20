"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";

export default function HeroSection() {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Text Reveal
      tl.from(".hero-text", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
        delay: 0.5,
      });

      // Image Scale
      gsap.to(".hero-image", {
        scale: 1.1,
        scrollTrigger: {
          trigger: ".hero-container",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="hero-container relative h-screen w-full overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-80">
        <Image
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2664&auto=format&fit=crop"
          alt="Luxury Living Room"
          fill
          className="hero-image object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Text Overlay */}
      <div className="absolute bottom-24 left-6 md:left-12 z-10 max-w-4xl">
        <h1 ref={textRef} className="font-display text-5xl md:text-8xl text-white leading-[1.1] tracking-tight">
          <span className="hero-text block">Curated Living.</span>
          <span className="hero-text block text-white/90">Timeless Design.</span>
        </h1>
        <p className="hero-text mt-8 text-white/80 max-w-md text-lg font-light tracking-wide">
          Handcrafted ceramics and artisanal lighting for the modern sanctuary.
        </p>
        <div className="hero-text mt-12">
          <button className="px-8 py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-accent hover:text-white transition-colors duration-300">
            Explore Collection
          </button>
        </div>
      </div>
    </section>
  );
}
