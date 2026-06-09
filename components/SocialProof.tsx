"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";

export default function SocialProof() {
  const { t } = useLocale();
  const brands = t('socialProof.brands') as string[];

  return (
    <section className="py-12 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm font-bold text-text-muted uppercase tracking-widest mb-8">
          {t('socialProof.title')}
        </p>
        
        {/* Marquee Container */}
        <div className="flex overflow-hidden relative w-full">
          {/* Gradient Masks for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
          
          <motion.div 
            animate={{ x: [0, -1035] }} // Adjust based on content width
            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
            className="flex gap-16 items-center whitespace-nowrap"
          >
            {/* Duplicate array for seamless loop */}
            {[...brands, ...brands, ...brands].map((brand, idx) => (
              <div 
                key={idx} 
                className="text-2xl font-display font-bold text-gray-300 hover:text-primary transition-colors duration-300"
              >
                {brand}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
