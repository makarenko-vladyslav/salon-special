"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

interface MasterItem {
  name: string;
  role: string;
  experience?: string;
  bio: string;
  skills?: string[];
}

export default function Team() {
  const { t } = useLocale();
  const team = t('team') as {
    badge: string;
    title: string;
    subtitle: string;
    sharedImage: string;
    imageTag?: string;
    experienceTag?: string;
    items: MasterItem[];
    synergyBadge?: string;
    synergyTitle?: string;
    synergyDescription?: string;
    cta?: string;
  };

  const items = team.items || [];

  return (
    <section id="team" className="py-24 bg-bg-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeading 
          badge={team.badge}
          title={team.title}
          subtitle={team.subtitle}
          centered
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mt-16">
          {/* Shared Team Photo Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative flex flex-col"
          >
            <div className="relative h-full min-h-[460px] lg:min-h-[580px] rounded-3xl overflow-hidden shadow-xl border border-gray-200/80 bg-primary group">
              <img 
                src={team.sharedImage}
                alt="Тандем майстринь Salon Special"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle dark gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />

              {/* Floating top badge */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between gap-3">
                <span className="bg-primary/80 backdrop-blur-md border border-white/20 text-white text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full">
                  {team.imageTag || "Експертний тандем"}
                </span>
                <span className="bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                  5.0 ★ Google
                </span>
              </div>

              {/* Floating bottom info card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-6 rounded-2xl border border-white/60 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <div className="text-xs uppercase tracking-wider font-bold text-accent mb-1">
                      Salon Special
                    </div>
                    <div className="text-primary font-display font-bold text-lg">
                      Анастасія & Юлія
                    </div>
                  </div>
                  <div className="text-xs text-text-muted font-medium bg-bg-light px-3 py-1.5 rounded-lg border border-gray-200 self-start sm:self-auto">
                    {team.experienceTag || "5+ років досвіду"}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Master Bios & Synergy Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 flex flex-col justify-between gap-6"
          >
            {/* Individual Masters Cards */}
            <div className="space-y-6">
              {items.map((member, idx) => (
                <div
                  key={idx}
                  className="bg-white p-7 rounded-2xl border border-gray-100 shadow-[0_4px_20px_hsl(220_20%_15%/0.04)] hover:border-accent/30 transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                    <h3 className="text-2xl font-display font-bold text-primary">
                      {member.name}
                    </h3>
                    {member.experience && (
                      <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                        {member.experience}
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-text-main/80 mb-3">
                    {member.role}
                  </p>

                  <p className="text-sm text-text-muted leading-relaxed mb-4">
                    {member.bio}
                  </p>

                  {member.skills && member.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
                      {member.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="text-xs px-3 py-1 bg-bg-light text-primary font-medium rounded-full border border-gray-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Synergy & 4-Hands Banner */}
            <div className="bg-primary text-white p-7 rounded-2xl border border-primary-light shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-accent/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="relative z-10">
                <div className="text-accent text-xs uppercase tracking-widest font-bold mb-2">
                  {team.synergyBadge || "Швидкість без компромісів"}
                </div>
                <h4 className="text-xl font-display font-bold mb-2 text-white">
                  {team.synergyTitle || "Синхронний сервіс у 4 руки"}
                </h4>
                <p className="text-sm text-white/75 leading-relaxed mb-6">
                  {team.synergyDescription || "Спільна робота Анастасії та Юлії заощаджує ваш час: фарбування та манікюр проходять одночасно за 2 години."
                }</p>

                <a
                  href="#contact"
                  className="inline-block bg-accent hover:bg-accent-hover text-white text-sm font-bold px-6 py-3 rounded-full transition-colors shadow-md shadow-accent/20"
                >
                  {team.cta || "Записатися до майстринь"}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
