import React from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { GrecaBand, WunelfeStar } from './GrecaBand';

interface OrderAndStorySectionProps {
  onJumpToCategory: (catId: string) => void;
}

export const OrderAndStorySection: React.FC<OrderAndStorySectionProps> = ({
  onJumpToCategory,
}) => {
  return (
    <section
      id="ubicacion-historia"
      className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mb-10 flex items-center gap-4">
        <GrecaBand tone="charcoal" height={10} className="flex-1 opacity-35" />
        <WunelfeStar tone="carmine" size={34} />
        <GrecaBand tone="charcoal" height={10} className="flex-1 opacity-35" />
      </div>

      <div className="mb-5 flex justify-end lg:hidden">
        <button
          type="button"
          onClick={() => {
            const target =
              document.querySelector<HTMLElement>('[data-category-section]') ||
              document.getElementById('destacados');
            target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-subtle bg-white px-3.5 py-1.5 text-xs font-semibold text-ink shadow-xs transition-colors hover:border-carmine hover:text-carmine"
        >
          <ArrowUp className="h-3.5 w-3.5 text-carmine" />
          <span>Volver a La Carta</span>
        </button>
      </div>

      {/* Open Editorial Story Block — glides transparently over fixed background watermark */}
      <div className="grid items-center gap-8 sm:grid-cols-12 lg:gap-12">
        <div className="sm:col-span-7 lg:col-span-7">
          <GrecaBand tone="carmine" height={7} className="mb-3 w-28 opacity-85" />
          <div className="flex items-start gap-3">
            <WunelfeStar tone="carmine" size={26} className="mt-1.5" />
            <h2 className="font-display text-3xl leading-tight text-balance text-ink sm:text-4xl">
              Raíz Local, Espíritu Nikkei
            </h2>
          </div>
          <p className="mt-4 max-w-prose text-sm leading-relaxed text-pretty text-ink-body sm:text-base">
            En <strong className="text-ink">Fusión Newen</strong> unimos la técnica
            del sushi artesanal con el sabor de la sanguchería chilena y el toque sureño:
            salchichas Llanquihue, papas fritas naturales de la zona, mayo merkén y opciones
            vegetarianas y veganas en seitán.
          </p>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-pretty text-ink-body sm:text-base">
            Todo pensado para compartir en tablas o disfrutar al paso con promociones
            semanales y alternativas JUNAEB.
          </p>

          <button
            type="button"
            onClick={() => onJumpToCategory('section-para-dos-o-mas')}
            className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold tracking-wider text-carmine uppercase hover:text-carmine-hover"
          >
            <span>Explorar Tablas para Compartir</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <div className="mt-8 flex items-center justify-between border-t border-subtle pt-4 text-xs text-ink-secondary">
            <div className="flex items-center gap-2.5">
              <img
                src={STORE_CONFIG.logoPath}
                alt="Logo Fusión Newen"
                className="h-8 w-8 rounded-full border border-ink object-cover"
              />
              <span className="font-semibold text-ink">
                {STORE_CONFIG.storeName} · {STORE_CONFIG.city}
              </span>
            </div>
            <span className="font-medium text-amber-ink">24 categorías activas</span>
          </div>
        </div>

        <div className="sm:col-span-5 lg:col-span-5">
          <div className="mx-auto max-w-md overflow-hidden rounded-2xl bg-obsidian shadow-lg shadow-ink/12">
            <img
              src="/images/products/40fcea80f70e0d5927cfb17f7c5b923a.png"
              alt="Tabla Newen de Fusión Newen"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
