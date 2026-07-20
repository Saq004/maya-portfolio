"use client";

import { PORTFOLIO_ITEMS } from "@/lib/data";
import { Play } from "lucide-react";
import Image from "next/image";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-[var(--background)]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <p className="text-[var(--accent)] font-semibold tracking-wider uppercase text-sm mb-4">Ընտրված աշխատանքներ</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--foreground)]">
            Կոնտենտ, որը ոչ միայն գեղեցիկ է, այլ նաև աշխատում է։
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_ITEMS.map((item) => (
            <div key={item.id} className="group relative rounded-[2rem] overflow-hidden shadow-sm hover:shadow-[0_10px_40px_rgb(0,0,0,0.15)] transition-all duration-500 border border-[var(--color-border)]">
              
              {/* Media (9:16 aspect ratio) */}
              <div className="aspect-[9/16] bg-gray-100 relative overflow-hidden">
                <Image
                  src={item.imageUrl}
                  alt={item.category}
                  fill
                  className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
                
                {/* Play icon overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/10 transition-all duration-300">
                  <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-300 delay-100">
                    <Play size={32} className="text-[#dc2743] ml-1" fill="currentColor" />
                  </div>
                </div>
              </div>

              {/* Card Content Overlay (bottom) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-[var(--accent)] text-white text-xs font-bold px-2 py-1 rounded">
                    {item.category}
                  </span>
                  <span className="text-gray-300 text-xs font-medium">
                    {item.service}
                  </span>
                </div>
                
                <h3 className="text-white text-lg font-medium mb-4 line-clamp-2">
                  {item.result}
                </h3>
                
                <button className="text-white border border-white/30 hover:bg-white hover:text-black px-4 py-2 rounded-lg text-sm font-medium transition-colors w-full backdrop-blur-sm">
                  Դիտել նախագիծը
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
