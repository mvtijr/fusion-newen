import { useEffect, useMemo, useState } from 'react';
import catalogRaw from './data/catalog.json';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ValueStrip } from './components/ValueStrip';
import { PromosSpotlight } from './components/PromosSpotlight';
import {
  BLOCK_TABS,
  BlockTabId,
  getBlockForMacroGroup,
  MenuNavigator,
  MenuViewMode,
  QuickFilterId,
} from './components/MenuNavigator';
import { MenuCatalog } from './components/MenuCatalog';
import { ProductModal } from './components/ProductModal';
import { OrderAndStorySection } from './components/OrderAndStorySection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SectionWatermark } from './components/SectionWatermark';
import { CatalogData, MenuItem } from './types/menu';

const catalog = catalogRaw as CatalogData;

function normalizeForSearch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function MenuShell() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<QuickFilterId>('all');
  const [activeBlock, setActiveBlock] = useState<BlockTabId>('sushi-nikkei');
  const [showAllInBlock, setShowAllInBlock] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const [viewMode, setViewMode] = useState<MenuViewMode>('editorial');
  const [activeCategoryId, setActiveCategoryId] = useState(
    catalog.categories[0]?.id || 'section-sushi-rolls'
  );
  const [modalItem, setModalItem] = useState<MenuItem | null>(null);

  // Open deep-linked product modal if ?item=<id> is present on initial load
  useEffect(() => {
    const itemId = new URLSearchParams(window.location.search).get('item');
    if (!itemId) return;
    const found = catalog.items.find((i) => i.id === itemId);
    if (found) {
      const cat = catalog.categories.find((c) => c.id === found.catId);
      if (cat) {
        setActiveBlock(getBlockForMacroGroup(cat.macroGroup));
      }
      setShowAllInBlock(false);
      setActiveCategoryId(found.catId);
      setModalItem(found);
    }
  }, []);

  // Keep ?item=<id> synced in URL for easy sharing without page reload
  useEffect(() => {
    const url = new URL(window.location.href);
    if (modalItem) {
      url.searchParams.set('item', modalItem.id);
    } else {
      url.searchParams.delete('item');
    }
    window.history.replaceState({}, '', url.toString());
  }, [modalItem]);

  const isGlobalSearchActive = Boolean(
    searchQuery.trim() || activeFilter !== 'all'
  );

  // Categories allowed under the active Block Tab (unless searching/filtering globally)
  const blockCategories = useMemo(() => {
    if (isGlobalSearchActive || activeBlock === 'all') {
      return catalog.categories;
    }
    const tabConfig = BLOCK_TABS.find((t) => t.id === activeBlock);
    if (!tabConfig) return catalog.categories;
    return catalog.categories.filter((c) =>
      tabConfig.macroGroups.includes(c.macroGroup)
    );
  }, [activeBlock, isGlobalSearchActive]);

  const allowedCatIds = useMemo(
    () => new Set(blockCategories.map((c) => c.id)),
    [blockCategories]
  );

  const filteredItems = useMemo(() => {
    const query = normalizeForSearch(searchQuery.trim());
    return catalog.items.filter((item) => {
      if (!isGlobalSearchActive && !allowedCatIds.has(item.catId)) {
        return false;
      }

      if (activeFilter !== 'all') {
        if (activeFilter === 'vegetariano' && !item.tags.includes('vegetariano')) {
          return false;
        }
        if (activeFilter === 'sin-arroz' && !item.tags.includes('sin-arroz')) {
          return false;
        }
        if (
          activeFilter === 'personalizable' &&
          !item.tags.includes('personalizable') &&
          item.basePrice > 0
        ) {
          return false;
        }
        if (
          activeFilter === 'promo' &&
          !item.tags.includes('promo') &&
          !item.tags.includes('junaeb')
        ) {
          return false;
        }
      }

      if (!query) return true;
      const haystack = normalizeForSearch(
        `${item.title} ${item.description} ${item.catName}`
      );
      return haystack.includes(query);
    });
  }, [searchQuery, activeFilter, isGlobalSearchActive, allowedCatIds]);

  const itemsByCategory = useMemo(() => {
    const grouped: Record<string, MenuItem[]> = {};
    for (const item of filteredItems) {
      if (!grouped[item.catId]) grouped[item.catId] = [];
      grouped[item.catId].push(item);
    }
    return grouped;
  }, [filteredItems]);

  const visibleCategories = useMemo(
    () => blockCategories.filter((cat) => (itemsByCategory[cat.id] || []).length > 0),
    [blockCategories, itemsByCategory]
  );

  const isSingleCategoryMode =
    !isGlobalSearchActive && activeBlock !== 'all' && !showAllInBlock;

  const catalogCategoriesToRender = useMemo(() => {
    if (!isSingleCategoryMode) return visibleCategories;
    const matched = visibleCategories.find((c) => c.id === activeCategoryId);
    return matched ? [matched] : visibleCategories.slice(0, 1);
  }, [isSingleCategoryMode, visibleCategories, activeCategoryId]);

  const activeIndexInBlock = visibleCategories.findIndex(
    (c) => c.id === activeCategoryId
  );
  const prevCategory =
    activeIndexInBlock > 0 ? visibleCategories[activeIndexInBlock - 1] : null;
  const nextCategory =
    activeIndexInBlock >= 0 && activeIndexInBlock < visibleCategories.length - 1
      ? visibleCategories[activeIndexInBlock + 1]
      : null;

  // Scroll-spy only when multiple categories are stacked vertically
  useEffect(() => {
    if (isSingleCategoryMode) return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-category-section]')
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-category-section');
          if (id) setActiveCategoryId(id);
        }
      },
      {
        rootMargin: '-220px 0px -60% 0px',
        threshold: 0.01,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [filteredItems, isSingleCategoryMode]);

  const scrollToElementId = (id: string) => {
    if (id === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const performScroll = (smooth: boolean) => {
      const el = document.getElementById(id);
      if (!el) return;
      const navEl = document.querySelector<HTMLElement>('[data-sticky-navigator]');
      const headerEl = document.querySelector<HTMLElement>('header');
      const headerHeight = headerEl?.offsetHeight || 64;
      const isNavTarget = navEl !== null && el === navEl;
      const stickyHeight =
        navEl && !isNavTarget ? headerHeight + navEl.offsetHeight : headerHeight;
      const offsetPadding = isNavTarget ? 0 : 16;
      const targetTop = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - stickyHeight - offsetPadding
      );
      window.scrollTo({
        top: targetTop,
        behavior: smooth ? 'smooth' : 'auto',
      });
    };

    performScroll(true);
    window.setTimeout(() => {
      const el = document.getElementById(id);
      const navEl = document.querySelector<HTMLElement>('[data-sticky-navigator]');
      if (!el || !navEl || el === navEl) return;
      const minClearance = navEl.getBoundingClientRect().bottom + 14;
      const currentTop = el.getBoundingClientRect().top;
      if (Math.abs(currentTop - minClearance) > 24) {
        performScroll(false);
      }
    }, 450);
  };

  const handleBlockChange = (block: BlockTabId) => {
    const oldIdx = BLOCK_TABS.findIndex((t) => t.id === activeBlock);
    const newIdx = BLOCK_TABS.findIndex((t) => t.id === block);
    setSlideDirection(newIdx >= oldIdx ? 'next' : 'prev');

    setActiveBlock(block);
    setShowAllInBlock(false);
    setSearchQuery('');
    setActiveFilter('all');

    const tabConfig = BLOCK_TABS.find((t) => t.id === block);
    const firstCat =
      block === 'all'
        ? catalog.categories[0]
        : catalog.categories.find((c) =>
            tabConfig?.macroGroups.includes(c.macroGroup)
          );

    if (firstCat) {
      setActiveCategoryId(firstCat.id);
    }

    // If user scrolled deep down past the menu start, snap gently to top of the active category
    const navEl = document.querySelector<HTMLElement>('[data-sticky-navigator]');
    if (navEl && navEl.getBoundingClientRect().top <= 65 && firstCat) {
      window.setTimeout(() => scrollToElementId(firstCat.id), 40);
    }
  };

  // Lateral sub-category switching (Option 1: no vertical scrolling down the page)
  const handleSelectSubCategory = (catId: string) => {
    const oldIdx = visibleCategories.findIndex((c) => c.id === activeCategoryId);
    const newIdx = visibleCategories.findIndex((c) => c.id === catId);
    if (oldIdx >= 0 && newIdx >= 0 && oldIdx !== newIdx) {
      setSlideDirection(newIdx > oldIdx ? 'next' : 'prev');
    }

    setShowAllInBlock(false);
    setActiveCategoryId(catId);

    // If in global search or Ver Todo, scroll to that category;
    // in lateral mode, if the user already scrolled down into items (sticky bar is stuck), reset to the top of the new category!
    if (isGlobalSearchActive || activeBlock === 'all') {
      scrollToElementId(catId);
    } else {
      const navEl = document.querySelector<HTMLElement>('[data-sticky-navigator]');
      if (navEl && navEl.getBoundingClientRect().top <= 68) {
        window.setTimeout(() => scrollToElementId(catId), 30);
      }
    }
  };

  // External deep links (Header, Footer, PromosSpotlight, "24 Categorías" modal)
  const handleSelectCategory = (catId: string) => {
    const cat = catalog.categories.find((c) => c.id === catId);
    const targetBlock = cat ? getBlockForMacroGroup(cat.macroGroup) : activeBlock;

    setShowAllInBlock(false);
    setActiveCategoryId(catId);

    if (cat && activeBlock !== 'all' && targetBlock !== activeBlock) {
      setSlideDirection('next');
      setActiveBlock(targetBlock);
      setSearchQuery('');
      setActiveFilter('all');
      window.setTimeout(() => scrollToElementId(catId), 60);
      return;
    }

    if (!itemsByCategory[catId] || itemsByCategory[catId].length === 0) {
      setSearchQuery('');
      setActiveFilter('all');
      window.setTimeout(() => scrollToElementId(catId), 60);
      return;
    }

    scrollToElementId(catId);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setActiveFilter('all');
  };

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <SectionWatermark fixed />
      <Header
        onNavigateSection={scrollToElementId}
        onNavigateCategory={handleSelectCategory}
      />

      <main>
        <HeroSection />

        <ValueStrip />

        <PromosSpotlight
          items={catalog.items}
          onSelectItem={setModalItem}
          onJumpToCategory={handleSelectCategory}
        />

        <MenuNavigator
          allCategories={catalog.categories}
          visibleCategories={visibleCategories}
          activeCategoryId={activeCategoryId}
          activeBlock={activeBlock}
          showAllInBlock={showAllInBlock}
          onBlockChange={handleBlockChange}
          onToggleAllInBlock={() => setShowAllInBlock((v) => !v)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onSelectCategory={handleSelectCategory}
          onSelectSubCategory={handleSelectSubCategory}
          totalMatchingCount={filteredItems.length}
          isGlobalSearchActive={isGlobalSearchActive}
        />

        <MenuCatalog
          categories={catalogCategoriesToRender}
          itemsByCategory={itemsByCategory}
          viewMode={viewMode}
          isSingleCategoryMode={isSingleCategoryMode}
          slideDirection={slideDirection}
          prevCategory={prevCategory}
          nextCategory={nextCategory}
          onPrevCategory={() => prevCategory && handleSelectSubCategory(prevCategory.id)}
          onNextCategory={() => nextCategory && handleSelectSubCategory(nextCategory.id)}
          onOpenModal={setModalItem}
          onResetFilters={resetFilters}
          hasActiveFilter={isGlobalSearchActive}
        />

        <OrderAndStorySection onJumpToCategory={handleSelectCategory} />
      </main>

      <Footer onNavigateCategory={handleSelectCategory} />

      <ProductModal item={modalItem} onClose={() => setModalItem(null)} />
      <CartDrawer onExploreMenu={() => scrollToElementId('carta-completa')} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MenuShell />
    </CartProvider>
  );
}
