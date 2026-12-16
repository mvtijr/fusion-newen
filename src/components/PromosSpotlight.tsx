import React from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { formatCLP, getDisplayPriceInfo } from '../data/modifiers';
import { MenuItem } from '../types/menu';
import { GrecaBand, WunelfeStar } from './GrecaBand';

interface PromosSpotlightProps {
  items: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
  onJumpToCategory: (catId: string) => void;
}

const FEATURED_IDS = [
  'section-arma-tu-roll--24--sushi-roll',
  'section-arma-tu-sandwich-o-completo--53--arma-tu-sandwich',
  'section-arma-tu-sandwich-o-completo--54--arma-tu-completo',
  'section-handroll-de-la-casa--32--menu-junaeb',
  'section-para-dos-o-mas--75--tabla-lafken',
];

export const PromosSpotlight: React.FC<PromosSpotlightProps> = ({
  items,
  onSelectItem,
  onJumpToCategory,
}) => {
  const featuredItems = FEATURED_IDS.map((id) => items.find((i) => i.id === id)).filter(
    (item): item is MenuItem => Boolean(item)
  );

  const weeklyPromos = items.filter((i) => i.catId === 'section-promos-semanales');

  return (
    <section
      id="destacados"
      className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
    >
      {/* Row 1: Frameless 5-item showcase ("Arma a tu Gusto & Favoritos") */}
      <div>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-subtle pb-4">
          <div>
            <GrecaBand tone="carmine" height={7} className="mb-2.5 w-24 opacity-85" />
            <div className="flex items-center gap-3">
              <WunelfeStar tone="carmine" size={26} />
              <h2 className="font-display text-2xl tracking-tight text-ink sm:text-3xl">
                Arma a tu Gusto & Favoritos
              </h2>
            </div>
            <p className="mt-1 text-sm text-ink-body">
              Personaliza ingredientes, envolturas y proteínas al instante o elige uno de los imperdibles de la casa.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onJumpToCategory('section-sushi-rolls')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold tracking-wider text-carmine uppercase transition-colors hover:text-carmine-hover"
          >
            <span>Ver Carta Completa</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {featuredItems.map((item) => {
            const priceInfo = getDisplayPriceInfo(item);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item)}
                className="group flex cursor-pointer flex-col text-left"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-obsidian shadow-md shadow-ink/10">
                  {item.localImage ? (
                    <img
                      src={item.localImage}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col justify-between pt-3.5">
                  <div>
                    <span className="block text-xs font-semibold tracking-wider text-amber-ink uppercase">
                      {item.catName}
                    </span>
                    <h3 className="mt-1 text-sm font-bold tracking-tight text-ink uppercase transition-colors group-hover:text-carmine">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-body">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-subtle/80 pt-2.5">
                    <span className="text-sm font-bold text-carmine tabular-nums">
                      {priceInfo.label}
                    </span>
                    <span className="text-xs font-bold text-ink transition-colors group-hover:text-carmine">
                      Armar →
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2: Open Editorial Ledger for Weekly Promos */}
      <div className="mt-14 border-t border-subtle pt-9">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <CalendarDays className="h-5 w-5 text-carmine" />
            <div>
              <h3 className="font-display text-2xl text-ink">
                Promos Semanales (Lunes a Sábado)
              </h3>
              <p className="text-xs text-ink-body">
                Toca cualquier promo del día para elegir variantes y agregarla al pedido.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onJumpToCategory('section-promos-semanales')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold tracking-wider text-carmine uppercase transition-colors hover:text-carmine-hover"
          >
            <span>Ir a Promos Semanales</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
          {weeklyPromos.map((promo) => (
            <button
              key={promo.id}
              type="button"
              onClick={() => onSelectItem(promo)}
              className="group flex cursor-pointer items-start justify-between gap-4 border-b border-subtle/85 py-3.5 text-left transition-colors hover:border-carmine"
            >
              <div className="min-w-0">
                <span className="block text-xs font-bold tracking-wider text-amber-ink uppercase group-hover:text-carmine">
                  {promo.title.replace(/^PROMO\s+/i, '')}
                </span>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-body">
                  {promo.description}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <span className="block text-sm font-bold text-carmine tabular-nums">
                  {formatCLP(promo.basePrice)}
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-ink group-hover:text-carmine">
                  Armar +
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
