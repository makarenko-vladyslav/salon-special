"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function Team() {
  const { t } = useLocale();
  const team = t('team') as any;
  const items = (team?.items || []) as {
    name: string;
    role: string;
    bio: string;
    experience?: string;
    specialties?: string[];
  }[];
  const groupPhoto = team?.groupPhoto || "";

  return (
    <section id="team" className="py-24 bg-bg-light relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge={team?.badge || "Експерти"}
          title={team?.title || "Команда професіоналів"}
          subtitle={team?.subtitle || "Майстри з досвідом від 5 років, випускники провідних академій."}
          centered
        />

        <div className="mt-16 bg-white rounded-3xl border border-gray-200/80 overflow-hidden shadow-sm">
          {/* Main Duo Editorial Photo Frame */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-primary">
            <img 
              src={groupPhoto} 
              alt="Анастасія та Юлія — Salon Special" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="inline-block px-3.5 py-1 bg-accent text-white text-xs font-bold tracking-widest uppercase rounded-full mb-3 shadow-md">
                  {team?.tagline || "Провідний дует простору Salon Special"}
                </span>
                <h3 className="text-2xl md:text-4xl font-display font-bold text-white tracking-tight">
                  Анастасія & Юлія
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-white/90 text-sm font-medium bg-primary/70 backdrop-blur-md px-4 py-2 rounded-full border border-white/15">
                  Синхронний сервіс у 4 руки
                </span>
              </div>
            </div>
          </div>

          {/* Master Bios Grid */}
          <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100 p-8 md:p-12 gap-8 md:gap-12">
            {items.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h4 className="text-2xl font-display font-bold text-primary">
                      {member.name}
                    </h4>
                    {member.experience && (
                      <span className="text-xs font-semibold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full">
                        {member.experience}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-accent font-medium text-sm tracking-wide uppercase mb-4">
                    {member.role}
                  </p>
                  
                  <p className="text-text-muted leading-relaxed mb-6">
                    {member.bio}
                  </p>
                </div>

                {member.specialties && member.specialties.length > 0 && (
                  <div className="pt-4 border-t border-gray-100">
                    <span className="text-xs font-bold tracking-wider text-text-muted uppercase block mb-3">
                      Ключові напрями:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((spec, sIdx) => (
                        <span 
                          key={sIdx}
                          className="text-xs font-medium text-primary bg-bg-light border border-gray-200/80 px-3 py-1.5 rounded-lg"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Bottom Bar: Salon Standards & Fast Booking */}
          <div className="bg-bg-tint border-t border-gray-100 px-8 py-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <span className="text-sm font-bold text-primary block">
                Комплексний візит до обох майстринь
              </span>
              <span className="text-xs text-text-muted">
                Фарбування, манікюр та догляд одночасно всього за 2 години без переплат
              </span>
            </div>
            
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center bg-primary hover:bg-primary-light text-white text-sm font-bold px-7 py-3 rounded-full transition-colors shadow-sm"
            >
              Записатися до майстринь
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
