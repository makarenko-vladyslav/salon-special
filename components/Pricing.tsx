"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import pricingData from "@/lib/pricing.json";
import SectionHeading from "./SectionHeading";

export default function Pricing() {
  const { t } = useLocale();
  const [activeCategory, setActiveCategory] = useState(pricingData.categories[0].id);

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading 
          badge="Прайс-лист"
          title="Прозора цінова політика"
          subtitle="Фіксована вартість послуг. Жодних прихованих доплат за миття, сушку чи матеріали."
          centered
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {pricingData.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-3 rounded-full font-semibold text-sm transition-all ${
                activeCategory === cat.id 
                  ? "bg-primary text-white shadow-lg" 
                  : "bg-bg-light text-text-muted hover:bg-gray-200"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Pricing List */}
        <div className="bg-bg-light rounded-3xl p-8 md:p-12 border border-gray-100 shadow-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {pricingData.categories.find(c => c.id === activeCategory)?.items.map((item, idx) => (
                <div key={idx} className="group relative">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 group-last:border-0 group-last:pb-0">
                    <div className="flex items-center gap-3">
                      <h4 className="text-lg font-bold text-primary">{item.name}</h4>
                      {item.popular && (
                        <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider rounded">
                          Топ
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-display font-bold text-primary">{item.price}</span>
                      <span className="text-text-muted font-medium">{pricingData.currency}</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
          
          <div className="mt-10 pt-8 border-t border-gray-200 text-center">
            <p className="text-sm text-text-muted mb-6">Точна вартість складного фарбування визначається після безкоштовної консультації та діагностики волосся.</p>
            <a href="#contact" className="inline-block bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary-light transition-colors">
              Записатися на консультацію
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
