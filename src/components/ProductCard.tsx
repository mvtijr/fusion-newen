import React from 'react';
import { Leaf, Plus, SlidersHorizontal } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import {
  getDisplayPriceInfo,
  getModifierGroupsForItem,
  hasRequiredUserChoice,
} from '../data/modifiers';
import { MenuItem } from '../types/menu';

interface ProductCardProps {
  item: MenuItem;
  onOpenModal: (item: MenuItem) => void;
  variant?: 'gallery' | 'row';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  item,
  onOpenModal,
  variant = 'gallery',
}) => {
  const { addItem } = useCart();
  const priceInfo = getDisplayPriceInfo(item);
  const modGroups = getModifierGroupsForItem(item);
  const hasModifiers = modGroups.length > 0;
  const requiresChoice = hasRequiredUserChoice(item);

  const isVeggie = item.tags.includes('vegetariano');
  const isVegan = item.tags.includes('vegano');
  const isJunaeb = item.tags.includes('junaeb');
  const isSinArroz = item.tags.includes('sin-arroz');

  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!item.available) return;
    if (requiresChoice || hasModifiers) {
      onOpenModal(item);
    } else {
      addItem(item, 1, [], '');
    }
  };

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenModal(item);
    }
  };

  if (variant === 'row') {
    return (
      <article
        role="button"
        tabIndex={0}
        onClick={() => onOpenModal(item)}
        onKeyDown={handleCardKeyDown}
        className={`group flex cursor-pointer items-center gap-4 border-b border-subtle py-4 transition-colors hover:border-ink/35 focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-carmine ${
          item.available ? '' : 'opacity-65'
        }`}
      >
        {/* Compact Clean Thumbnail (no outer card box) */}
        <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl bg-obsidian shadow-xs sm:h-20 sm:w-20">
          {item.localImage ? (
            <img
              src={item.localImage}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-obsidian">
              <img
                src={STORE_CONFIG.logoPath}
                alt="Fusión Newen"
                className="h-10 w-10 rounded-full object-cover opacity-65"
              />
            </div>
          )}
        </div>

        {/* Open Typographic Row */}
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-sm font-bold tracking-tight text-balance text-ink uppercase transition-colors group-hover:text-carmine">
              {item.title}
            </h3>
            <span className="shrink-0 text-sm font-bold text-carmine tabular-nums">
              {priceInfo.label}
            </span>
          </div>

          {item.description && item.available && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-pretty text-ink-body">
              {item.description}
            </p>
          )}
          {!item.available && (
            <p className="mt-1 text-xs font-medium text-carmine">
              Temporalmente agotado
            </p>
          )}

          {/* Inline subtle tags + minimal action link */}
          <div className="mt-2 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              {isJunaeb && <span className="text-amber-ink">· JUNAEB</span>}
              {(isVegan || isVeggie) && (
                <span className="inline-flex items-center gap-1 text-emerald-800">
                  <Leaf className="h-3 w-3" />
                  <span>{isVegan ? 'Vegano' : 'Vegetariano'}</span>
                </span>
              )}
              {isSinArroz && <span className="text-ink-secondary">· Sin Arroz</span>}
            </div>

            <button
              type="button"
              disabled={!item.available}
              onClick={handleActionClick}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-bold transition-colors ${
                !item.available
                  ? 'cursor-not-allowed text-ink-muted'
                  : 'text-ink hover:text-carmine'
              }`}
            >
              {requiresChoice ? (
                <>
                  <SlidersHorizontal className="h-3.5 w-3.5 text-carmine" />
                  <span>Armar →</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5 text-carmine" />
                  <span>{hasModifiers ? 'Opciones' : 'Agregar'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </article>
    );
  }

  /* Default: Frameless Open Gallery Item (zero card box, zero border) */
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpenModal(item)}
      onKeyDown={handleCardKeyDown}
      className={`group flex cursor-pointer flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-carmine ${
        item.available ? '' : 'opacity-70'
      }`}
    >
      {/* Floating Photo */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-obsidian shadow-sm shadow-ink/10">
        {item.localImage ? (
          <img
            src={item.localImage}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-obsidian p-4 text-center">
            <img
              src={STORE_CONFIG.logoPath}
              alt="Fusión Newen"
              className="h-16 w-16 rounded-full border border-white/15 object-cover opacity-55"
            />
            <span className="mt-2 text-[11px] font-semibold tracking-wider text-[#D6D3CE]/80 uppercase">
              {item.catName}
            </span>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
          {!item.available && (
            <span className="rounded-full bg-obsidian/90 px-2.5 py-0.5 text-xs font-bold text-white">
              No disponible
            </span>
          )}
          {isJunaeb && (
            <span className="rounded-full bg-amber-soft px-2.5 py-0.5 text-xs font-bold text-amber-ink shadow-xs">
              JUNAEB
            </span>
          )}
          {(isVegan || isVeggie) && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-950/85 px-2.5 py-0.5 text-xs font-semibold text-emerald-100 backdrop-blur-xs">
              <Leaf className="h-3 w-3 text-emerald-300" />
              <span>{isVegan ? 'Vegano' : 'Vegetariano'}</span>
            </span>
          )}
          {isSinArroz && (
            <span className="rounded-full bg-obsidian/85 px-2.5 py-0.5 text-xs font-semibold text-white">
              Sin Arroz
            </span>
          )}
        </div>
      </div>

      {/* Open Content Below Photo (zero box padding/background) */}
      <div className="flex flex-1 flex-col justify-between pt-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-bold leading-snug tracking-tight text-balance text-ink uppercase transition-colors group-hover:text-carmine">
              {item.title}
            </h3>
            <span className="shrink-0 text-sm font-bold text-carmine tabular-nums">
              {priceInfo.label}
            </span>
          </div>
          {item.description && item.available && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-pretty text-ink-body">
              {item.description}
            </p>
          )}
          {!item.available && (
            <p className="mt-1 text-xs font-medium text-carmine">
              Temporalmente agotado en carta
            </p>
          )}
        </div>

        {/* Clean Bottom Hairline + Minimal Action */}
        <div className="mt-2.5 flex items-center justify-between border-t border-subtle/80 pt-2">
          <span className="text-xs font-medium text-ink-secondary">
            {requiresChoice ? 'Personalizable' : 'Toca para ver detalle'}
          </span>

          <button
            type="button"
            disabled={!item.available}
            onClick={handleActionClick}
            className={`inline-flex cursor-pointer items-center gap-1 text-xs font-bold transition-colors ${
              !item.available
                ? 'cursor-not-allowed text-ink-muted'
                : 'text-ink hover:text-carmine'
            }`}
          >
            {requiresChoice ? (
              <>
                <SlidersHorizontal className="h-3.5 w-3.5 text-carmine" />
                <span>Armar →</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5 text-carmine" />
                <span>{hasModifiers ? 'Opciones' : 'Agregar'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
