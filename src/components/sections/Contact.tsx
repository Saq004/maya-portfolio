"use client";

import { useState, useEffect } from "react";

const SERVICE_OPTIONS = [
  "Reel-ի ստեղծում",
  "Reels-ի փաթեթ",
  "Սոցիալական էջի վարում",
  "Մոբայլ լուսանկարչություն",
  "Թիրախավորված գովազդ",
  "Դեռ վստահ չեմ",
];

const BUDGET_OPTIONS = [
  "Մինչև 50,000 դրամ",
  "50,000–100,000 դրամ",
  "100,000–250,000 դրամ",
  "250,000 դրամից ավելի",
  "Նախ ցանկանում եմ խորհրդակցել",
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    instagram: "",
    contact: "",
    service: "",
    budget: "",
    details: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    // Listen for service selection from Services section
    const updateSelectedService = () => {
      const selected = sessionStorage.getItem("selectedService");
      if (selected) {
        // Map id to text if possible, or just set it
        const map: Record<string, string> = {
          reels: "Reel-ի ստեղծում",
          smm: "Սոցիալական էջի վարում",
          photo: "Մոբայլ լուսանկարչություն",
          target: "Թիրախավորված գովազդ",
        };
        if (map[selected]) {
          setFormData(prev => ({ ...prev, service: map[selected] }));
        }
        // clear it after setting
        sessionStorage.removeItem("selectedService");
      }
    };
    
    updateSelectedService();
    window.addEventListener("serviceSelected", updateSelectedService);
    return () => window.removeEventListener("serviceSelected", updateSelectedService);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error for this field
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Անունը պարտադիր է";
    if (!formData.contact.trim()) newErrors.contact = "Կոնտակտային տվյալը պարտադիր է";
    if (!formData.service) newErrors.service = "Խնդրում ենք ընտրել ծառայությունը";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[var(--surface)] border-t border-[var(--color-border)]">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Final CTA Section */}
        <div className="bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white rounded-[2.5rem] p-10 md:p-16 mb-20 text-center relative overflow-hidden shadow-2xl">
          {/* Decorative abstract circle */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white/20 rounded-full blur-[40px]"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-white/10 rounded-full blur-[50px]"></div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10 tracking-tight">
            Ունե՞ք գաղափար։ Եկեք այն դարձնենք դիտվող կոնտենտ։
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed">
            Ուղարկեք ձեր հարցումը, և միասին կընտրենք ձեր նախագծի լավագույն ձևաչափը։
          </p>
          <a
            href="#form"
            className="inline-block bg-white text-[#dc2743] hover:bg-gray-50 px-10 py-4 rounded-full font-bold text-lg transition-all shadow-[0_8px_20px_rgb(0,0,0,0.15)] hover:shadow-[0_12px_25px_rgb(0,0,0,0.2)] hover:-translate-y-1 relative z-10"
          >
            Սկսել նախագիծը
          </a>
        </div>

        {/* Contact Form Section */}
        <div id="form" className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#dc2743] font-semibold tracking-wider uppercase text-sm mb-4">Համագործակցություն</p>
            <h3 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4 tracking-tight">
              Պատմեք ձեր նախագծի մասին։
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Լրացրեք կարճ հարցումը, և Մայան կկապվի ձեզ հետ՝ մանրամասները քննարկելու համար։
            </p>
          </div>

          {isSuccess ? (
            <div className="bg-green-50 border border-green-200 p-8 rounded-[2rem] text-center shadow-sm">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="text-3xl font-bold text-green-800 mb-3">Շնորհակալություն</h4>
              <p className="text-green-700 text-lg mb-6">
                Ձեր հարցումը հաջողությամբ ուղարկվել է։ Մայան շուտով կկապվի ձեզ հետ։
              </p>
              <button 
                onClick={() => {
                  setIsSuccess(false);
                  setFormData({ name: "", business: "", instagram: "", contact: "", service: "", budget: "", details: "" });
                }}
                className="text-green-800 font-medium underline hover:text-green-900 transition-colors"
              >
                Ուղարկել նոր հարցում
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block font-medium text-[var(--foreground)]">Անուն և ազգանուն *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full p-4 bg-gray-50/50 border ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#dc2743] focus:ring-[#dc2743]'} rounded-2xl focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all`}
                    placeholder="Ձեր անունը"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                {/* Business */}
                <div className="space-y-2">
                  <label htmlFor="business" className="block font-medium text-[var(--foreground)]">Բիզնեսի կամ էջի անվանում</label>
                  <input
                    type="text"
                    id="business"
                    name="business"
                    value={formData.business}
                    onChange={handleChange}
                    className="w-full p-4 bg-gray-50/50 border border-gray-200 rounded-2xl focus:outline-none focus:border-[#dc2743] focus:ring-2 focus:ring-[#dc2743] focus:ring-opacity-20 transition-all"
                    placeholder="Օրինակ՝ սրճարան, խանութ"
                  />
                </div>

                {/* Instagram */}
                <div className="space-y-2">
                  <label htmlFor="instagram" className="block font-medium text-[var(--foreground)]">Instagram-ի էջ</label>
                  <input
                    type="text"
                    id="instagram"
                    name="instagram"
                    value={formData.instagram}
                    onChange={handleChange}
                    className="w-full p-4 bg-gray-50/50 border border-gray-200 rounded-2xl focus:outline-none focus:border-[#dc2743] focus:ring-2 focus:ring-[#dc2743] focus:ring-opacity-20 transition-all"
                    placeholder="@username"
                  />
                </div>

                {/* Contact */}
                <div className="space-y-2">
                  <label htmlFor="contact" className="block font-medium text-[var(--foreground)]">Հեռախոսահամար կամ էլ. փոստ *</label>
                  <input
                    type="text"
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    className={`w-full p-4 bg-gray-50/50 border ${errors.contact ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#dc2743] focus:ring-[#dc2743]'} rounded-2xl focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all`}
                    placeholder="+374..."
                  />
                  {errors.contact && <p className="text-red-500 text-sm mt-1">{errors.contact}</p>}
                </div>
              </div>

              {/* Service */}
              <div className="space-y-2">
                <label htmlFor="service" className="block font-medium text-[var(--foreground)]">Ընտրեք ծառայությունը *</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={`w-full p-4 bg-gray-50/50 border ${errors.service ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#dc2743] focus:ring-[#dc2743]'} rounded-2xl focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all appearance-none`}
                >
                  <option value="" disabled>Ընտրեք տարբերակը</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <label htmlFor="budget" className="block font-medium text-[var(--foreground)]">Նախատեսվող բյուջե</label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50/50 border border-gray-200 rounded-2xl focus:outline-none focus:border-[#dc2743] focus:ring-2 focus:ring-[#dc2743] focus:ring-opacity-20 transition-all appearance-none"
                >
                  <option value="" disabled>Ընտրեք տարբերակը</option>
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Details */}
              <div className="space-y-2">
                <label htmlFor="details" className="block font-medium text-[var(--foreground)]">Նախագծի մանրամասներ</label>
                <textarea
                  id="details"
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  rows={4}
                  className="w-full p-4 bg-gray-50/50 border border-gray-200 rounded-2xl focus:outline-none focus:border-[#dc2743] focus:ring-2 focus:ring-[#dc2743] focus:ring-opacity-20 transition-all resize-none"
                  placeholder="Հակիրճ նկարագրեք ձեր նպատակը..."
                ></textarea>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full text-white px-8 py-5 rounded-2xl font-bold text-lg transition-all ${
                    isSubmitting 
                      ? "bg-gray-400 cursor-not-allowed" 
                      : "bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] shadow-[0_8px_20px_rgb(220,39,67,0.3)] hover:shadow-[0_12px_25px_rgb(220,39,67,0.4)] hover:-translate-y-0.5"
                  }`}
                >
                  {isSubmitting ? "Ուղարկվում է..." : "Ուղարկել հարցումը"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
