import React, { useEffect, useRef, useState } from 'react';
import { LayoutGrid, List, Search, X } from 'lucide-react';
import { Category, MacroGroupId } from '../types/menu';

export type QuickFilterId =
  | 'all'
  | 'vegetariano'
  | 'sin-arroz'
  | 'personalizable'
  | 'promo';

export type MenuViewMode = 'gallery' | 'editorial';

export type BlockTabId =
  | 'sushi-nikkei'
  | 'sangucheria'
  | 'compartir-ninos'
  | 'promos'
  | 'cervezas-barra'
  | 'bebidas-dulces'
  | 'all';

export const BLOCK_TABS: {
  id: BlockTabId;
  label: string;
  macroGroups: MacroGroupId[];
}[] = [
  { id: 'sushi-nikkei', label: 'Sushi & Nikkei', macroGroups: ['sushi-nikkei'] },
  { id: 'sangucheria', label: 'Sanguchería', macroGroups: ['sangucheria'] },
  { id: 'compartir-ninos', label: 'Tablas & Niñ@s', macroGroups: ['compartir-ninos'] },
  { id: 'promos', label: 'Promos', macroGroups: ['promos'] },
  { id: 'cervezas-barra', label: 'Cervezas & Barra', macroGroups: ['cervezas-barra'] },
  {
    id: 'bebidas-dulces',
    label: 'Bebidas, Café & Dulces',
    macroGroups: ['bebidas-cafe', 'dulces-regalos'],
  },
  { id: 'all', label: 'Ver Todo (24)', macroGroups: [] },
];

export function getBlockForMacroGroup(macroGroup: MacroGroupId): BlockTabId {
  const found = BLOCK_TABS.find((t) => t.macroGroups.includes(macroGroup));
  return found ? found.id : 'all';
}

interface MenuNavigatorProps {
  allCategories: Category[];
  visibleCategories: Category[];
  activeCategoryId: string;
  activeBlock: BlockTabId;
  showAllInBlock: boolean;
  onBlockChange: (block: BlockTabId) => void;
  onToggleAllInBlock: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeFilter: QuickFilterId;
  onFilterChange: (filter: QuickFilterId) => void;
  viewMode: MenuViewMode;
  onViewModeChange: (mode: MenuViewMode) => void;
  onSelectCategory: (catId: string) => void;
  onSelectSubCategory: (catId: string) => void;
  totalMatchingCount: number;
  isGlobalSearchActive: boolean;
}

const QUICK_FILTERS: { id: QuickFilterId; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'vegetariano', label: 'Veggie / Vegano' },
  { id: 'sin-arroz', label: 'Sin Arroz' },
  { id: 'personalizable', label: 'Arma el Tuyo' },
  { id: 'promo', label: 'Promos & JUNAEB' },
];

export const MenuNavigator: React.FC<MenuNavigatorProps> = ({
  allCategories,
  visibleCategories,
  activeCategoryId,
  activeBlock,
  showAllInBlock,
  onBlockChange,
  onToggleAllInBlock,
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  viewMode,
  onViewModeChange,
  onSelectCategory,
  onSelectSubCategory,
  totalMatchingCount,
  isGlobalSearchActive,
}) => {
  const [isGridOpen, setIsGridOpen] = useState(false);
  const pillRailRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const rail = pillRailRef.current;
    const activeBtn = pillRefs.current[activeCategoryId];
    if (!rail || !activeBtn) return;

    // Scroll only the horizontal sub-category rail so we never trigger vertical page scroll on load
    const railRect = rail.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const targetLeft =
      rail.scrollLeft +
      (btnRect.left - railRect.left) -
      (rail.clientWidth - btnRect.width) / 2;

    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeCategoryId]);

  return (
    <>
      <div
        id="carta-completa"
        data-sticky-navigator
        className="sticky top-16 z-30 border-y border-subtle bg-canvas/95 backdrop-blur-md"
      >
        <div className="mx-auto max-w-7xl px-4 pt-3 pb-0 sm:px-6 lg:px-8">
          {/* Top Row: Underline Search + View Switcher + All 24 Categories Button */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3 lg:w-96">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-1 h-4 w-4 -translate-y-1/2 text-ink-secondary" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Buscar en toda la carta (174)..."
                  aria-label="Buscar en la carta de Fusión Newen"
                  className="w-full border-b border-ink/20 bg-transparent py-2 pr-8 pl-7 text-sm text-ink placeholder-ink-muted transition-colors focus:border-carmine focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute top-1/2 right-1 -translate-y-1/2 cursor-pointer p-1 text-ink-secondary hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Compact 24-Category Drawer Trigger */}
              <button
                type="button"
                onClick={() => setIsGridOpen(true)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-obsidian px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-carmine"
              >
                <LayoutGrid className="h-3.5 w-3.5 text-amber-gold" />
                <span>24 Categorías</span>
              </button>
            </div>

            {/* Filter Text Tabs + 2-Option Box-Free View Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-4 overflow-x-auto pb-0.5 no-scrollbar">
                {QUICK_FILTERS.map((f) => {
                  const isActive = activeFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onFilterChange(f.id)}
                      className={`shrink-0 cursor-pointer border-b-2 pb-1 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'border-carmine text-carmine'
                          : 'border-transparent text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden text-xs font-medium text-ink-muted tabular-nums xl:inline">
                  {totalMatchingCount} {totalMatchingCount === 1 ? 'producto' : 'productos'}
                </span>

                {/* Two Box-Free View Modes: Lista Editorial (default) vs Galería Abierta */}
                <div
                  role="group"
                  aria-label="Estilo de vista de la carta"
                  className="inline-flex items-center gap-1 border-l border-subtle pl-3"
                >
                  <button
                    type="button"
                    onClick={() => onViewModeChange('editorial')}
                    aria-pressed={viewMode === 'editorial'}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                      viewMode === 'editorial'
                        ? 'bg-obsidian text-white'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                    <span>Lista</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onViewModeChange('gallery')}
                    aria-pressed={viewMode === 'gallery'}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                      viewMode === 'gallery'
                        ? 'bg-obsidian text-white'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    <span>Galería</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Primary Block Tabs (Real Filtering Tabs on Mobile & Desktop) */}
          <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto border-t border-subtle/70 pt-2 pb-1 no-scrollbar">
            {BLOCK_TABS.map((tab) => {
              const isTabActive = !isGlobalSearchActive && activeBlock === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onBlockChange(tab.id)}
                  className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isTabActive
                      ? 'bg-carmine text-white shadow-2xs'
                      : 'text-ink-secondary hover:bg-section-alt hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}

            {isGlobalSearchActive && (
              <span className="ml-2 shrink-0 text-xs font-semibold text-amber-ink">
                · Buscando en las 24 categorías
              </span>
            )}
          </div>

          {/* Sub-Category Underline Rail (Lateral tabs inside active block) */}
          <div
            ref={pillRailRef}
            className="mt-1 flex items-center gap-5 overflow-x-auto border-t border-subtle/50 pt-2 no-scrollbar"
          >
            {!isGlobalSearchActive &&
              activeBlock !== 'all' &&
              visibleCategories.length > 1 && (
                <button
                  type="button"
                  onClick={onToggleAllInBlock}
                  className={`shrink-0 cursor-pointer border-b-2 pb-2 text-xs transition-all ${
                    showAllInBlock
                      ? 'border-carmine font-bold text-ink'
                      : 'border-transparent font-medium text-ink-secondary hover:text-ink'
                  }`}
                >
                  Todas ({visibleCategories.length})
                </button>
              )}

            {visibleCategories.map((cat) => {
              const isActive =
                cat.id === activeCategoryId &&
                (!showAllInBlock || isGlobalSearchActive || activeBlock === 'all');
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    pillRefs.current[cat.id] = el;
                  }}
                  type="button"
                  onClick={() => onSelectSubCategory(cat.id)}
                  className={`shrink-0 cursor-pointer border-b-2 pb-2 text-xs transition-all ${
                    isActive
                      ? 'border-carmine font-bold text-ink'
                      : 'border-transparent font-medium text-ink-secondary hover:text-ink'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`ml-1 text-xs tabular-nums ${
                      isActive ? 'text-carmine' : 'text-ink-muted'
                    }`}
                  >
                    {cat.itemCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* All 24 Categories Quick-Jump Modal Sheet */}
      {isGridOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-obsidian/65 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setIsGridOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-canvas p-5 shadow-2xl sm:rounded-3xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between border-b border-subtle pb-4">
              <div>
                <h3 className="font-display text-2xl text-ink">
                  Todas las Categorías (24)
                </h3>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  Selecciona cualquier apartado para saltar directo en la carta.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsGridOpen(false)}
                aria-label="Cerrar índice de categorías"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-subtle bg-white text-ink hover:bg-section-alt"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 md:grid-cols-3">
              {allCategories.map((cat) => {
                const isActive = cat.id === activeCategoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setIsGridOpen(false);
                      onSelectCategory(cat.id);
                    }}
                    className={`flex cursor-pointer items-center justify-between border-b border-subtle py-3 text-left transition-colors ${
                      isActive
                        ? 'border-carmine text-carmine'
                        : 'text-ink hover:border-ink/40 hover:text-carmine'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <span className="block truncate text-sm font-bold">
                        {cat.name}
                      </span>
                      <span className="block text-xs text-ink-secondary">
                        {cat.macroLabel}
                      </span>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-ink-muted tabular-nums">
                      {cat.itemCount}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
