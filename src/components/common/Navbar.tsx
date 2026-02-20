"use client";

import Link from "next/link";
import { Search, ShoppingBag, Menu, User } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-6 md:px-12",
        scrolled ? "glass-nav py-4" : "bg-transparent"
      )}
    >
      <div className="max-w-[1920px] mx-auto flex justify-between items-center">
        {/* Left: Mobile Menu / Links */}
        <div className="flex items-center gap-6">
          <button className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
          <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest">
            <Link href="/shop" className="hover:text-accent transition-colors">Shop</Link>
            <Link href="/new" className="hover:text-accent transition-colors">New Arrivals</Link>
            <Link href="/rooms" className="hover:text-accent transition-colors">Rooms</Link>
          </div>
        </div>

        {/* Center: Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <h1 className="text-2xl md:text-3xl font-display font-medium tracking-tight">LuxeHome.</h1>
        </Link>

        {/* Right: Icons */}
        <div className="flex items-center gap-6">
          <button className="hover:text-accent transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="hidden md:block hover:text-accent transition-colors">
            <User className="w-5 h-5" />
          </button>
          <button className="hover:text-accent transition-colors relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full" />
          </button>
        </div>
      </div>
    </nav>
  );
}
