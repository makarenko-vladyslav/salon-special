"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

// Custom SVG Icons mapping
const icons: Record<string, React.ReactNode> = {
  hair: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
      <path d="M12 22C12 22 20 18 20 12C20 6 16 2 12 2C8 2 4 6 4 12C4 18 12 22 12 22Z" />
      <path d="M12 2v20M8 6c0 6 4 10 4 10M16 6c0 6-4 10-4 10" strokeDasharray="2 4" />
    </svg>
  ),
  nails: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
      <path d="M8 10V6a4 4 0 118 0v4" />
      <rect x="4" y="10" width="16" height="12" rx="2" />
      <path d="M12 14v2M12 10v-2" />
      <circle cx="16" cy="6" r="1" fill="currentColor" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
      <path d="M19 12h2M3 12h2M12 3v2M12 19v2" />
    </svg>
  ),
  drop: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
      <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
      <path d="M12 12a2 2 0 100-4 2 2 0 000 4z" />
    </svg>
  ),
  scissors: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12" />
    </svg>
  ),
  face: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
      <path d="M12 2a10 10 0 00-10 10c0 5.523 4.477 10 10 10s10-4.477 10-10A10 10 0 0012 2z" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  )
};

export default function Services() {
  const { t } = useLocale();
  const items = t('services.items') as { id: string; title: string; description: string; icon: string }[];

  return (
    <section id="services" className="py-24 bg-bg-light relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge={t('services.badge')}
          title={t('services.title')}
          subtitle={t('services.subtitle')}
          centered
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {items.map((item, idx) => {
            const getGridClass = (i: number) => {
              switch (i) {
                case 0: return "md:col-span-2 lg:col-span-2";
                case 1: return "md:col-span-1 lg:col-span-1";
                case 2: return "md:col-span-1 lg:col-span-2";
                case 3: return "md:col-span-2 lg:col-span-1";
                case 4: return "md:col-span-1 lg:col-span-1";
                case 5: return "md:col-span-1 lg:col-span-2";
                default: return "";
              }
            };
            
            const isFeaturedLg = idx === 0 || idx === 2 || idx === 5;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`group bg-white p-8 rounded-2xl shadow-[0_4px_20px_hsl(220_20%_15%/0.05)] border border-gray-100 hover:border-accent/30 hover:shadow-[0_8px_30px_hsl(35_50%_55%/0.1)] transition-all duration-300 relative overflow-hidden flex flex-col ${
                  isFeaturedLg ? "lg:flex-row lg:items-center lg:gap-10" : ""
                } ${getGridClass(idx)}`}
              >
                {/* Decorative corner accent */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/5 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out" />
                
                <div className={`w-14 h-14 bg-bg-light rounded-xl flex items-center justify-center text-primary group-hover:text-accent group-hover:bg-accent/10 transition-colors relative z-10 shrink-0 mb-6 ${
                  isFeaturedLg ? "lg:mb-0 lg:w-20 lg:h-20" : ""
                }`}>
                  <div className={isFeaturedLg ? "lg:scale-125" : ""}>
                    {icons[item.icon]}
                  </div>
                </div>
                
                <div className="relative z-10">
                  <h3 className={`font-display font-bold text-primary mb-3 ${
                    isFeaturedLg ? "lg:text-2xl" : "text-xl"
                  }`}>
                    {item.title}
                  </h3>
                  <p className="text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}