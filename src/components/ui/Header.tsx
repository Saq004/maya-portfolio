"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Գլխավոր", href: "#" },
    { name: "Ծառայություններ", href: "#services" },
    { name: "Աշխատանքներ", href: "#portfolio" },
    { name: "Իմ մասին", href: "#about" },
    { name: "Կապ", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[var(--surface)]/90 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 max-w-6xl flex items-center justify-between">
        <a href="#" className="text-2xl font-bold tracking-widest text-[var(--foreground)]">
          MAYA
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[var(--foreground)] hover:text-[#dc2743] font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-[0_4px_15px_rgb(220,39,67,0.3)] hover:shadow-[0_6px_20px_rgb(220,39,67,0.4)] hover:-translate-y-0.5"
          >
            Սկսել համագործակցություն
          </a>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-[var(--foreground)] p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 py-4 px-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-[var(--foreground)] py-2 border-b border-gray-100 last:border-0"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white px-6 py-3 rounded-2xl font-medium text-center mt-2 shadow-md"
          >
            Սկսել համագործակցություն
          </a>
        </div>
      )}
    </header>
  );
}
