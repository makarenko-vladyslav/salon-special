"use client";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function VideoSection() {
  const { t } = useLocale();
  const videoData = t('video') as {
    badge: string;
    title: string;
    posterUrl: string;
    videoUrl?: string;
  };

  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleTogglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const videoSource = videoData.videoUrl || "https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-hairdresser-cutting-hair-41566-large.mp4";

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge={videoData.badge}
          title={videoData.title}
          centered
        />

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          onClick={handleTogglePlay}
          className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl mt-12 group cursor-pointer bg-primary"
        >
          <video
            ref={videoRef}
            src={videoSource}
            poster={videoData.posterUrl}
            controls={isPlaying}
            playsInline
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />

          {/* Dark Overlay & Play Button visible when not active */}
          {!isPlaying && (
            <>
              <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/25 transition-colors pointer-events-none" />
              
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleTogglePlay();
                }}
                aria-label="Відтворити відео"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 group-hover:scale-110 transition-transform"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary shadow-lg">
                  <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </button>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
