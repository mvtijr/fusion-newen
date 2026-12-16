import React, { useEffect, useRef } from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

export const HeroSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof window === 'undefined' || !window.matchMedia) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      if (mq.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  return (
    <section
      id="inicio"
      className="relative z-10 flex min-h-[340px] items-end justify-center overflow-hidden bg-[#0B0B0C] sm:aspect-video sm:max-h-[600px] sm:w-full"
    >
      <h1 className="sr-only">
        Fusión Newen — Sushi Nikkei, Sanguchería y Bar en Cañete
      </h1>

      {/* Compressed Web-Optimized MP4 Video (856 KB, 720p, faststart, muted) */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/images/brand/hero-video-poster.jpg"
        aria-label="Fusión Newen — Animación de bienvenida"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center sm:object-contain"
      >
        <source src="/videos/hero-emblem.mp4" type="video/mp4" />
      </video>

      {/* Subtle Side Vignettes on Wide Desktop so 16:9 Video Blends Seamlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,#0B0B0C_0%,transparent_14%,transparent_86%,#0B0B0C_100%)] sm:block"
      />

      {/* Subtle Bottom Scrim for Location & Phone Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian/90 via-obsidian/50 to-transparent"
      />

      {/* Location & Phone Pinned Cleanly at Bottom Center */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 pb-5 text-xs font-medium text-canvas sm:pb-6 sm:text-sm">
        <a
          href={STORE_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-amber-soft"
        >
          <MapPin className="h-4 w-4 text-[#E5484D]" />
          <span>{STORE_CONFIG.city}</span>
        </a>
        <a
          href={`tel:${STORE_CONFIG.landlinePhone}`}
          className="inline-flex items-center gap-2 tabular-nums transition-colors hover:text-amber-soft"
        >
          <Phone className="h-4 w-4 text-[#E5484D]" />
          <span>{STORE_CONFIG.landlineDisplay}</span>
        </a>
      </div>

      {/* Floating Right-Edge Social / Contact Icons */}
      <div className="absolute top-1/2 right-4 z-20 hidden -translate-y-1/2 flex-col gap-2 rounded-full border border-white/15 bg-obsidian/65 p-1.5 text-white shadow-lg backdrop-blur-sm xl:flex">
        <a
          href={STORE_CONFIG.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram Fusión Newen"
          title={STORE_CONFIG.instagramHandle}
          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/15 hover:text-amber-soft"
        >
          <Instagram className="h-4 w-4" />
        </a>
        <a
          href={STORE_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ubicación Google Maps"
          title="Ver ubicación en mapa"
          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/15 hover:text-amber-soft"
        >
          <MapPin className="h-4 w-4" />
        </a>
        <a
          href={`tel:${STORE_CONFIG.landlinePhone}`}
          aria-label="Llamar al local"
          title={`Llamar ${STORE_CONFIG.landlineDisplay}`}
          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/15 hover:text-amber-soft"
        >
          <Phone className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
};
