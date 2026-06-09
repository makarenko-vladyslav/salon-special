"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/lib/i18n";

export default function Header() {
  const { t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.services'), href: "#services" },
    { name: t('nav.pricing'), href: "#pricing" },
    { name: t('nav.advantages'), href: "#advantages" },
    { name: t('nav.team'), href: "#team" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <svg className={`w-8 h-8 transition-colors ${scrolled ? "text-primary" : "text-white"}`} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M16 4L22 14H10L16 4Z" />
            <path d="M16 28L10 18H22L16 28Z" />
            <circle cx="16" cy="16" r="3" fill="currentColor" />
          </svg>
          <span className={`font-display font-bold text-xl tracking-wide transition-colors ${scrolled ? "text-primary" : "text-white"}`}>
            SALON SPECIAL
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-accent ${
                scrolled ? "text-text-main" : "text-white/90"
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Phone */}
        <div className="hidden md:flex items-center gap-6">
          <a 
            href="tel:+380502770008" 
            className={`font-semibold transition-colors hover:text-accent ${scrolled ? "text-primary" : "text-white"}`}
          >
            +380 50 277 0008
          </a>
          <a 
            href="#contact"
            className="bg-accent text-white px-6 py-2.5 rounded-full font-semibold hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20"
          >
            {t('nav.book')}
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`md:hidden p-2 ${scrolled ? "text-primary" : "text-white"}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-medium text-primary py-2 border-b border-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:+380502770008" 
              className="text-lg font-bold text-primary py-2"
            >
              +380 50 277 0008
            </a>
            <a 
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-accent text-white text-center px-6 py-3 rounded-full font-semibold mt-4"
            >
              {t('nav.book')}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
