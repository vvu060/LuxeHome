import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["100", "300", "400", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

import SmoothScroll from "@/components/common/SmoothScroll";

export const metadata: Metadata = {
  title: "LuxeHome | Premium Home Decor",
  description: "Curated collection of handcrafted luxury home decor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${lato.variable} antialiased bg-white text-black`}
      >
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
