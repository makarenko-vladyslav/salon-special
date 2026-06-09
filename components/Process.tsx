"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function Process() {
  const { t } = useLocale();
  const steps = t('process.steps') as { number: string; title: string; description: string }[];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge={t('process.badge')}
          title={t('process.title')}
          centered
        />

        <div className="relative mt-20">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-gray-200" />
          
          <div className="grid md:grid-cols-4 gap-12 md:gap-6 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative"
              >
                {/* Number Circle */}
                <div className="w-16 h-16 bg-white border-2 border-accent rounded-full flex items-center justify-center text-xl font-display font-bold text-primary mb-6 shadow-[0_0_0_8px_white] mx-auto md:mx-0">
                  {step.number}
                </div>
                
                <h4 className="text-xl font-bold text-primary mb-3 text-center md:text-left">{step.title}</h4>
                <p className="text-text-muted leading-relaxed text-center md:text-left">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
