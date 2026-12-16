import React from 'react';
import { MapPin, Phone, ShoppingBag, Sparkles } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import { formatCLP } from '../data/modifiers';

interface HeaderProps {
  onNavigateSection: (id: string) => void;
  onNavigateCategory: (catId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigateSection,
  onNavigateCategory,
}) => {
  const { totalItems, subtotal, openDrawer } = useCart();

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-subtle bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
        {/* Brand Emblem + Name */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('inicio');
          }}
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-ink bg-obsidian shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11">
            <img
              src={STORE_CONFIG.logoPath}
              alt="Logo Fusión Newen"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <span className="font-display block truncate text-base tracking-tight text-ink sm:text-xl">
              FUSIÓN NEWEN
            </span>
            <span className="hidden truncate text-xs font-semibold tracking-wider text-ink-secondary uppercase sm:block">
              {STORE_CONFIG.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-ink-secondary lg:flex">
          <button
            type="button"
            onClick={() => onNavigateSection('inicio')}
            className="cursor-pointer transition-colors hover:text-carmine"
          >
            Inicio
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('destacados')}
            className="cursor-pointer transition-colors hover:text-carmine"
          >
            Promos & Arma el Tuyo
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('carta-completa')}
            className="cursor-pointer font-semibold text-ink transition-colors hover:text-carmine"
          >
            La Carta
          </button>
          <button
            type="button"
            onClick={() => onNavigateCategory('section-para-dos-o-mas')}
            className="cursor-pointer transition-colors hover:text-carmine"
          >
            Tablas
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('ubicacion-historia')}
            className="cursor-pointer transition-colors hover:text-carmine"
          >
            Ubicación & Contacto
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onNavigateSection('ubicacion-historia')}
            aria-label="Ir a Ubicación y Contacto"
            title="Ir a Ubicación y Contacto"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-subtle bg-white px-2.5 text-xs font-semibold text-ink transition-colors hover:border-carmine hover:text-carmine sm:px-3 lg:hidden"
          >
            <MapPin className="h-3.5 w-3.5 text-carmine" />
            <span className="hidden sm:inline">Ubicación</span>
          </button>

          <a
            href={STORE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver ubicación en Google Maps"
            title="Cómo llegar (Cañete)"
            className="hidden h-10 w-10 items-center justify-center rounded-lg border border-subtle bg-white text-ink transition-colors hover:border-ink lg:inline-flex"
          >
            <MapPin className="h-4 w-4" />
          </a>

          <a
            href={`tel:${STORE_CONFIG.landlinePhone}`}
            aria-label={`Llamar al ${STORE_CONFIG.landlineDisplay}`}
            title={`Llamar ${STORE_CONFIG.landlineDisplay}`}
            className="hidden h-10 w-10 items-center justify-center rounded-lg border border-subtle bg-white text-ink transition-colors hover:border-ink sm:inline-flex"
          >
            <Phone className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-carmine px-3 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-carmine-hover sm:min-h-0 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            {totalItems > 0 ? (
              <>
                <ShoppingBag className="h-4 w-4 shrink-0" />
                <span className="tabular-nums sm:hidden">
                  Pedido ({totalItems})
                </span>
                <span className="hidden tabular-nums sm:inline">
                  Pedido ({totalItems}) · {formatCLP(subtotal)}
                </span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>Tu Pedido</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
