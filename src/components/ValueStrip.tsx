import React from 'react';
import { Beer, Flame, GraduationCap, Utensils } from 'lucide-react';

const PILLARS = [
  {
    icon: Utensils,
    title: 'Sushi & Fusión Nikkei',
    desc: 'Rolls de 8 cortes, opciones sin arroz, copones acevichados, handrolls y tortas sushi.',
  },
  {
    icon: Flame,
    title: 'Sanguchería & Llanquihue',
    desc: 'Sándwiches y completos en lomito, churrasco, mechada, burger o seitán con mayo merkén.',
  },
  {
    icon: Beer,
    title: 'Tablas & Barra',
    desc: 'Tablas Fusión, Newen y Lafken, paila carajo, schop con michelada y coctelería.',
  },
  {
    icon: GraduationCap,
    title: 'Promos & Menú JUNAEB',
    desc: 'Promociones de lunes a sábado y alternativa estudiantil Menú JUNAEB desde $2.350.',
  },
];

export const ValueStrip: React.FC = () => {
  return (
    <section className="relative z-10 w-full border-b border-subtle bg-section-alt/80 py-8 text-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-ink/10">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`flex items-start gap-3.5 ${
                  idx > 0 ? 'lg:pl-7' : ''
                } ${idx < PILLARS.length - 1 ? 'lg:pr-7' : ''}`}
              >
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-carmine" />
                <div>
                  <h2 className="text-xs font-bold tracking-wider text-balance text-ink uppercase">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-pretty text-ink-body">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
