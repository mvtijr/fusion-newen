import React, { useEffect, useRef } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight, RotateCcw, SearchX } from 'lucide-react';
import { Category, MenuItem } from '../types/menu';
import { MenuViewMode } from './MenuNavigator';
import { ProductCard } from './ProductCard';
import { GrecaBand, WunelfeStar } from './GrecaBand';

interface MenuCatalogProps {
  categories: Category[];
  itemsByCategory: Record<string, MenuItem[]>;
  viewMode: MenuViewMode;
  isSingleCategoryMode: boolean;
  slideDirection: 'next' | 'prev';
  prevCategory: Category | null;
  nextCategory: Category | null;
  onPrevCategory: () => void;
  onNextCategory: () => void;
  onOpenModal: (item: MenuItem) => void;
  onResetFilters: () => void;
  hasActiveFilter: boolean;
}

const COMPACT_ROW_CATEGORIES = new Set([
  'section-cervezas-botellin',
  'section-cervezas-sin-alcohol',
  'section-vinos',
  'section-destilados',
  'section-sin-alcohol',
  'section-bebidas-calientes',
]);

export const MenuCatalog: React.FC<MenuCatalogProps> = ({
  categories,
  itemsByCategory,
  viewMode,
  isSingleCategoryMode,
  slideDirection,
  prevCategory,
  nextCategory,
  onPrevCategory,
  onNextCategory,
  onOpenModal,
  onResetFilters,
  hasActiveFilter,
}) => {
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const visibleCategories = categories.filter(
    (cat) => (itemsByCategory[cat.id] || []).length > 0
  );

  const visibleKey = visibleCategories.map((c) => c.id).join(',');

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [visibleKey, isSingleCategoryMode]);

  if (visibleCategories.length === 0) {
    return (
      <section className="relative z-10 mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="py-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-section-alt text-carmine">
            <SearchX className="h-6 w-6" />
          </div>
          <h3 className="font-display mt-4 text-2xl text-ink">
            No encontramos productos con ese filtro
          </h3>
          <p className="mt-2 text-sm text-ink-body">
            Prueba otra palabra clave o vuelve a ver las 24 categorías completas de Fusión Newen.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-carmine px-5 py-2.5 text-sm font-semibold text-white hover:bg-carmine-hover"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Mostrar toda la carta</span>
          </button>
        </div>
      </section>
    );
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isSingleCategoryMode || e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isSingleCategoryMode || !touchStartRef.current || e.changedTouches.length !== 1) {
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0 && nextCategory) {
        onNextCategory();
      } else if (dx > 0 && prevCategory) {
        onPrevCategory();
      }
    }
  };

  const singleCatId = isSingleCategoryMode ? visibleCategories[0]?.id : '';
  const slideAnimClass = isSingleCategoryMode
    ? slideDirection === 'next'
      ? 'animate-slide-next'
      : 'animate-slide-prev'
    : '';

  return (
    <div
      className="relative z-10 overflow-x-hidden bg-transparent py-8 sm:py-12"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        key={isSingleCategoryMode ? `${singleCatId}-${slideDirection}` : 'multi-list'}
        ref={!isSingleCategoryMode ? scrollContainerRef : undefined}
        className={`mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8 ${
          !isSingleCategoryMode
            ? 'max-h-[64vh] overflow-y-auto overscroll-y-auto pr-2 sm:max-h-[68vh] sm:pr-3'
            : ''
        } ${slideAnimClass}`}
      >
        {visibleCategories.map((cat) => {
          const catItems = itemsByCategory[cat.id] || [];
          const useRowLayout =
            viewMode === 'editorial' || COMPACT_ROW_CATEGORIES.has(cat.id);

          return (
            <section
              key={cat.id}
              id={cat.id}
              data-category-section={cat.id}
              className="scroll-mt-72 py-2 sm:scroll-mt-60"
            >
              {/* Unified Box-Free Editorial Category Heading + Lateral Prev/Next Controls */}
              <div className="mb-6">
                <div className="flex flex-col justify-between gap-3 pb-3 sm:flex-row sm:items-end">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <WunelfeStar tone="carmine" size={24} />
                    <h2 className="font-display text-2xl text-ink sm:text-3xl">
                      {cat.name}
                    </h2>
                    <span className="text-xs font-bold text-carmine tabular-nums">
                      · {catItems.length}
                    </span>
                  </div>
                  {cat.subtitle && (
                    <p className="mt-1 text-xs text-ink-body sm:text-sm">
                      {cat.subtitle}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                  {isSingleCategoryMode && (prevCategory || nextCategory) && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={!prevCategory}
                        onClick={onPrevCategory}
                        aria-label={
                          prevCategory
                            ? `Ir a ${prevCategory.name}`
                            : 'No hay categoría anterior'
                        }
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border border-subtle bg-white/80 px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-carmine hover:text-carmine disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-0 sm:px-3 sm:py-1.5"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span className="max-w-[110px] truncate">
                          {prevCategory ? prevCategory.name : 'Anterior'}
                        </span>
                      </button>

                      <button
                        type="button"
                        disabled={!nextCategory}
                        onClick={onNextCategory}
                        aria-label={
                          nextCategory
                            ? `Ir a ${nextCategory.name}`
                            : 'No hay categoría siguiente'
                        }
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border border-subtle bg-white/80 px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-carmine hover:text-carmine disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-0 sm:px-3 sm:py-1.5"
                      >
                        <span className="max-w-[110px] truncate">
                          {nextCategory ? nextCategory.name : 'Siguiente'}
                        </span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  {hasActiveFilter && (
                    <button
                      type="button"
                      onClick={onResetFilters}
                      className="text-xs font-semibold text-carmine hover:underline"
                    >
                      Limpiar filtro
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      document
                        .getElementById('ubicacion-historia')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border border-subtle bg-white/85 px-3.5 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:border-carmine hover:text-carmine lg:hidden"
                  >
                    <ArrowDown className="h-3.5 w-3.5 text-carmine" />
                    <span>Ubicación</span>
                  </button>
                </div>
                </div>
                <GrecaBand tone="charcoal" height={7} className="w-full opacity-25" />
              </div>

              {/* Box-Free Grid: Open Gallery (4 cols) or Open Editorial Ledger (2 cols) */}
              {/* Bounded internal scroll so scrolling outside products moves the page straight to bottom sections */}
              <div
                ref={isSingleCategoryMode ? scrollContainerRef : undefined}
                className={
                  isSingleCategoryMode
                    ? 'max-h-[60vh] overflow-y-auto overscroll-y-auto pr-1.5 sm:max-h-[64vh] sm:pr-2'
                    : ''
                }
              >
                {useRowLayout ? (
                  <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-2">
                    {catItems.map((item) => (
                      <ProductCard
                        key={item.id}
                        item={item}
                        onOpenModal={onOpenModal}
                        variant="row"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {catItems.map((item) => (
                      <ProductCard
                        key={item.id}
                        item={item}
                        onOpenModal={onOpenModal}
                        variant="gallery"
                      />
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
