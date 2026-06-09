"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  const { t } = useLocale();
  const items = t('testimonials.items') as { name: string; role: string; quote: string; avatar: string; rating: number }[];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge={t('testimonials.badge')}
          title={t('testimonials.title')}
          subtitle={t('testimonials.subtitle')}
          centered
        />

        {/* Horizontal Scroll Container */}
        <div className="flex gap-6 overflow-x-auto pb-12 pt-4 snap-x snap-mandatory no-scrollbar -mx-6 px-6 md:mx-0 md:px-0">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="min-w-[320px] md:min-w-[400px] bg-bg-light p-8 rounded-3xl snap-center border border-gray-100 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6 text-accent">
                {[...Array(item.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-text-main text-lg leading-relaxed mb-8 flex-grow italic">
                "{item.quote}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={item.avatar} 
                  alt={item.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div>
                  <h5 className="font-bold text-primary">{item.name}</h5>
                  <p className="text-sm text-text-muted">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
