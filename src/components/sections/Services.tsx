"use client";

import { SERVICES } from "@/lib/data";

export default function Services() {
  const handleServiceClick = (serviceId: string) => {
    sessionStorage.setItem("selectedService", serviceId);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    window.dispatchEvent(new Event("serviceSelected"));
  };

  return (
    <section id="services" className="py-24 bg-[var(--surface)]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <p className="text-[#dc2743] font-semibold tracking-wider uppercase text-sm mb-4">Ծառայություններ</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] tracking-tight">
            Այն ամենը, ինչ պետք է ձեր էջին աճելու համար։
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {SERVICES.map((service, idx) => (
            <div 
              key={service.id} 
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 hover:border-[#dc2743]/20 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(220,39,67,0.08)] transition-all duration-300 group flex flex-col h-full relative overflow-hidden hover:-translate-y-1"
            >
              {/* Decorative top gradient line on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-br from-[#f09433] to-[#bc1888] transition-all duration-300 w-fit">
                0{idx + 1}
              </div>
              
              <h3 className="text-2xl font-bold text-[var(--foreground)] mb-4">{service.title}</h3>
              <p className="text-gray-500 mb-8 flex-grow text-lg leading-relaxed">{service.description}</p>
              
              <button 
                onClick={() => handleServiceClick(service.id)}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-gray-50 hover:bg-gradient-to-r hover:from-[#dc2743] hover:to-[#bc1888] text-[var(--foreground)] hover:text-white border border-gray-200 hover:border-transparent px-8 py-4 rounded-2xl font-medium transition-all duration-300"
              >
                {service.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
