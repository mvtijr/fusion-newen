import React from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { GrecaBand } from './GrecaBand';

interface FooterProps {
  onNavigateCategory: (catId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateCategory }) => {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-subtle bg-white/70">
      <GrecaBand tone="charcoal" height={10} className="w-full opacity-55" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src={STORE_CONFIG.logoPath}
                alt="Logo Fusión Newen"
                className="h-12 w-12 rounded-full border-2 border-ink object-cover"
              />
              <div>
                <span className="font-display block text-lg text-ink">
                  FUSIÓN NEWEN
                </span>
                <span className="block text-xs font-semibold text-ink-secondary">
                  {STORE_CONFIG.tagline}
                </span>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ink-secondary">
              Carta digital optimizada para mesa y pedidos directos en Cañete. Sushi artesanal,
              sanguchería, tablas, cervezas y barra.
            </p>
          </div>

          {/* Quick Category Links */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-ink uppercase">
              Secciones Populares
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs text-ink-secondary">
              {[
                { label: 'Sushi Rolls & Copones', id: 'section-sushi-rolls' },
                { label: 'Sushi Burguers & Sin Arroz', id: 'section-sushi-burguers' },
                { label: 'Arma tu Roll / Sándwich', id: 'section-arma-tu-roll' },
                { label: 'Sándwiches & Completos', id: 'section-sandwich' },
                { label: 'Tablas Para Dos o Más', id: 'section-para-dos-o-mas' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateCategory(link.id)}
                    className="cursor-pointer transition-colors hover:text-carmine"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Hours */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-ink uppercase">
              Modalidades & Beneficios
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs text-ink-secondary">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('section-promos-semanales')}
                  className="cursor-pointer transition-colors hover:text-carmine"
                >
                  Promos Semanales (Lun a Sáb)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('section-handroll-de-la-casa')}
                  className="cursor-pointer transition-colors hover:text-carmine"
                >
                  Menú JUNAEB ($2.350)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('section-tarjeta-de-regalo')}
                  className="cursor-pointer transition-colors hover:text-carmine"
                >
                  Tarjetas de Regalo (desde $10.000)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('section-schop')}
                  className="cursor-pointer transition-colors hover:text-carmine"
                >
                  Cervezas, Schop & Barra
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-ink uppercase">
              Ubicación & Contacto
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-xs text-ink-secondary">
              <li>
                <a
                  href={STORE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 transition-colors hover:text-carmine"
                >
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-carmine" />
                  <span>{STORE_CONFIG.regionLabel} · Ver en Google Maps</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${STORE_CONFIG.landlinePhone}`}
                  className="inline-flex items-center gap-2 tabular-nums transition-colors hover:text-carmine"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-carmine" />
                  <span>{STORE_CONFIG.landlineDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-carmine"
                >
                  <Instagram className="h-3.5 w-3.5 shrink-0 text-carmine" />
                  <span>{STORE_CONFIG.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-section-alt pt-6 text-xs text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Fusión Newen — Prototipo de Carta Digital & Pedidos</p>
          <p>24 categorías · 174 productos integrados</p>
        </div>
      </div>
    </footer>
  );
};
