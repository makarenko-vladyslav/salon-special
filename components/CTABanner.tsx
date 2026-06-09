"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";

export default function CTABanner() {
  const { t } = useLocale();
  const data = t('ctaBanner') as { title: string; subtitle: string; button: string };

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary rounded-3xl p-12 md:p-16 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,hsl(35_50%_55%/0.2),transparent_50%)]" />
          <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,hsl(35_50%_55%/0.1),transparent_50%)]" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 text-balance">
              {data.title}
            </h2>
            <p className="text-lg text-white/80 mb-10">
              {data.subtitle}
            </p>
            <a 
              href="#contact" 
              className="inline-block bg-accent text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20"
            >
              {data.button}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}