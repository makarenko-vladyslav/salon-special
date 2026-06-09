"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function Advantages() {
  const { t } = useLocale();
  const items = t('advantages.items') as { title: string; description: string }[];

  return (
    <section id="advantages" className="py-24 bg-bg-tint relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge={t('advantages.badge')}
          title={t('advantages.title')}
          centered
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative group"
            >
              <div className="text-5xl font-display font-bold text-accent/20 mb-6 group-hover:text-accent/30 transition-colors">
                0{idx + 1}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
              <p className="text-text-muted leading-relaxed">{item.description}</p>
              
              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-8 right-8 h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
