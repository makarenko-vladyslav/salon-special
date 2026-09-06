"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function VideoSection() {
  const { t } = useLocale();
  const videoData = t('video') as { badge: string; title: string; posterUrl: string };
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge={videoData.badge}
          title={videoData.title}
          centered
        />

        <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl mt-12 group">
          {!isPlaying ? (
            <div 
              role="button"
              tabIndex={0}
              aria-label="Переглянути відео про сервіс салону"
              onClick={() => setIsPlaying(true)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setIsPlaying(true); }}
              className="relative w-full h-full cursor-pointer focus:outline-none"
            >
              <motion.img 
                initial={{ scale: 1 }}
                src={videoData.posterUrl} 
                alt="Video poster" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/35 group-hover:bg-primary/20 transition-colors" />
              
              {/* Play Button */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 group-hover:scale-110 transition-transform shadow-xl">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary shadow-lg">
                  <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative w-full h-full bg-black flex items-center justify-center">
              <video 
                autoPlay 
                controls 
                className="w-full h-full object-cover"
                poster={videoData.posterUrl}
              >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-stylist-combing-hair-of-a-woman-in-a-salon-42999-large.mp4" type="video/mp4" />
                Ваш браузер не підтримує відео.
              </video>
              <button
                type="button"
                onClick={() => setIsPlaying(false)}
                aria-label="Закрити відео"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center text-xl font-bold transition-colors"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
