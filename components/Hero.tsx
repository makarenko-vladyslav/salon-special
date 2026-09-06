"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLocale } from "@/lib/i18n";

export default function Hero() {
  const { t } = useLocale();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  const stats = t('hero.stats') as { value: string; label: string }[];

  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-primary">
      {/* Full-bleed animated background layer with parallax and continuous movement */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-full overflow-hidden"
      >
        <motion.div
          animate={{ scale: [1, 1.08, 1], x: [0, -20, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <img 
            src={t('hero.imageUrl')} 
            alt="Salon Interior" 
            className="w-full h-full object-cover opacity-70"
          />
        </motion.div>
        {/* ONLY ONE single gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/45" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center w-full">
        
        {/* Text Content */}
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-accent/20 text-accent font-bold text-xs tracking-widest uppercase mb-6 border border-accent/30">
              {t('hero.badge')}
            </span>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-[1.1] text-balance">
              {t('hero.title')}
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed max-w-xl">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact"
                className="bg-accent text-white px-8 py-4 rounded-full font-bold text-center hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20"
              >
                {t('hero.ctaPrimary')}
              </a>
              <a 
                href="#gallery" 
                className="px-8 py-4 rounded-full font-bold text-center text-white border border-white/20 hover:bg-white/10 transition-colors"
              >
                {t('hero.ctaSecondary')}
              </a>
            </div>
          </motion.div>

          {/* Stats Row */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-3 gap-6 mt-16 pt-10 border-t border-white/10"
          >
            {stats.map((stat, idx) => (
              <div key={idx}>
                <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-white/60 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Side Visual Element */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="absolute inset-0 bg-accent/10 blur-[100px] rounded-full" />
          <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-accent">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <div className="text-primary font-bold text-lg">Гарантія якості</div>
                <div className="text-text-muted text-sm">Офіційно 7 днів</div>
              </div>
            </div>
            <div className="space-y-4">
              {[
                "Медична стерилізація інструментів",
                "Преміальна косметика (Kérastase, Luxio)",
                "Фіксована вартість до початку",
                "Працюємо під час відключень світла"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-primary text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
