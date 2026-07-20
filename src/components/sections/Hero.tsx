"use client";

import { SITE_INFO } from "@/lib/data";
import AnimatedMaya from "./AnimatedMaya";

export default function Hero() {
  return (
    <section className="min-h-screen pt-28 pb-16 flex items-center bg-[var(--background)] overflow-hidden relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1 flex flex-col gap-6 z-10 text-center lg:text-left">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-[var(--foreground)] tracking-tight">
              Կոնտենտ, որը{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888]">
                օգնում է գտնել լսարան:
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Օգնում եմ բրենդներին և անհատներին ստեղծել ուշադրություն գրավող կոնտենտ, զարգացնել սոցիալական էջերը և իրենց գաղափարները դարձնել դիտվող Reels։
            </p>
            
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start text-sm font-medium text-gray-500 mb-4">
              {SITE_INFO.roles.map((role, index) => (
                <span key={role} className="flex items-center">
                  {role}
                  {index < SITE_INFO.roles.length - 1 && (
                    <span className="mx-2 text-gray-300">•</span>
                  )}
                </span>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#portfolio"
                className="bg-gradient-to-r from-[#dc2743] to-[#bc1888] hover:opacity-90 text-white px-8 py-4 rounded-2xl font-medium text-lg transition-all text-center shadow-[0_8px_20px_rgb(220,39,67,0.3)] hover:shadow-[0_12px_25px_rgb(220,39,67,0.4)] hover:-translate-y-0.5"
              >
                Դիտել աշխատանքները
              </a>
              <a
                href="#contact"
                className="bg-white hover:bg-gray-50 text-[var(--foreground)] border border-gray-200 px-8 py-4 rounded-2xl font-medium text-lg transition-all text-center shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                Ուղարկել հարցում
              </a>
            </div>

            <p className="text-sm text-gray-500 mt-6 flex items-center justify-center lg:justify-start gap-2 bg-gray-100/50 w-fit mx-auto lg:mx-0 px-4 py-2 rounded-full border border-gray-200/50">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"></span>
              Գաղափարից մինչև նկարահանում, մոնտաժ և հրապարակում։
            </p>
          </div>

          {/* Visual Content */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <AnimatedMaya />
          </div>

        </div>
      </div>
    </section>
  );
}
