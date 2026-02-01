"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const typedWords = ["SAFARI!", "TOUR?", "TRIP!", "VACAY?"];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setWordIndex((i) => (i + 1) % typedWords.length);
    }, 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=80"
        alt="African safari landscape"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="container-medium relative z-10 text-white">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-normal text-white/90 mb-3">Where is your</h2>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal mb-8 overflow-hidden">
          NEXT <span className="text-primary-light font-semibold">{typedWords[wordIndex]}</span>
        </h1>
        <div className="flex flex-col sm:flex-row gap-4 max-w-2xl">
          <div className="flex-1 flex items-center gap-3 rounded-xl py-3 px-4 bg-white/10 border border-white/30 backdrop-blur-sm">
            <span className="text-red-300 text-lg">📍</span>
            <input
              type="text"
              placeholder="Search Destination"
              className="flex-1 bg-transparent border-0 text-white placeholder-white/70 outline-none text-sm sm:text-base"
              readOnly
              onFocus={(e) => e.target.blur()}
            />
          </div>
          <div className="flex gap-3">
            <Link
              href="/enquire"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Quick Trip Request
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-white/50 text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
