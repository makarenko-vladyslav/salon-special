"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLocale } from "@/lib/i18n";

export default function Hero() {
  const { t } = useLocale();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);

  const stats = t('hero.stats') as { value: string; label: string }[];
  const videoUrl = t('hero.videoUrl') as string | undefined;
  const imageUrl = t('hero.imageUrl') as string;

  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-primary">
      {/* Ambient Moving Video Layer with High Contrast & Single Gradient Overlay */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {videoUrl ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={imageUrl}
            className="w-full h-full object-cover opacity-75"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : (
          <img 
            src={imageUrl} 
            alt="Salon Interior" 
            className="w-full h-full object-cover opacity-75"
          />
        )}

        {/* Exactly ONE Gradient Overlay for optimal readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center w-full py-16 md:py-24">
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
            
            <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed max-w-xl font-normal">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="bg-accent text-white px-8 py-4 rounded-full font-bold text-center hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20 text-base"
              >
                {t('hero.ctaPrimary')}
              </a>
              <a 
                href="#gallery" 
                className="px-8 py-4 rounded-full font-bold text-center text-white border border-white/30 hover:bg-white/10 transition-colors text-base"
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
            className="grid grid-cols-3 gap-6 mt-16 pt-10 border-t border-white/15"
          >
            {stats.map((stat, idx) => (
              <div key={idx}>
                <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-white/70 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Side Visual Element (Solid Trust Card) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="absolute inset-0 bg-accent/10 blur-[100px] rounded-full" />
          <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-accent shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <div className="text-primary font-bold text-lg">Гарантія якості</div>
                <div className="text-text-muted text-sm">Офіційно 7 днів на покриття</div>
              </div>
            </div>
            <div className="space-y-4">
              {[
                "Медична стерилізація в автоклаві класу B",
                "Преміальна косметика (Kérastase, Lebel, Luxio)",
                "Фіксована прозора вартість до початку роботи",
                "100% автономне живлення від генератора та Starlink"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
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
