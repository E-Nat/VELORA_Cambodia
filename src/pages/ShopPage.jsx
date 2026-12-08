import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import ProductCard from '../components/common/ProductCard';
import Button from '../components/common/Button';
import { getCategories, getAllProducts } from '../services/productService';
import { filterAndSortProducts } from '../utils/productFilter';

function FilterPanelContent({
  categories,
  categoryCounts,
  totalCount,
  activeCategory,
  minPrice,
  maxPrice,
  hasActiveFilters,
  onCategoryChange,
  onPriceChange,
  onClearAll,
  onApply,
  showApply = false,
  t,
}) {
  return (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-ink-muted">
          {t('shopPage.categoriesHeading')}
        </h2>
        <div className="mt-3 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-btn-primary text-btn-primary-ink'
                : 'text-ink-muted hover:bg-surface-card hover:text-ink'
            }`}
          >
            <span>{t('shopPage.allCategories')}</span>
            <span className="text-xs opacity-75">{totalCount}</span>
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryChange(cat.id)}
              className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-btn-primary text-btn-primary-ink'
                  : 'text-ink-muted hover:bg-surface-card hover:text-ink'
              }`}
            >
              <span>{t(`categories.items.${cat.key}.name`)}</span>
              <span className="text-xs opacity-75">
                {categoryCounts[cat.id] || 0}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-t border-line pt-6">
        <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-ink-muted">
          {t('shopPage.priceHeading')}
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="filter-min-price" className="sr-only">
              {t('shopPage.minPrice')}
            </label>
            <input
              id="filter-min-price"
              type="number"
              min="0"
              step="1"
              inputMode="decimal"
              value={minPrice}
              onChange={(e) => onPriceChange('min', e.target.value)}
              placeholder={t('shopPage.minPrice')}
              className="w-full rounded-xl border border-line bg-surface-card px-3 py-2 text-sm text-ink placeholder:text-silver focus:border-ink focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="filter-max-price" className="sr-only">
              {t('shopPage.maxPrice')}
            </label>
            <input
              id="filter-max-price"
              type="number"
              min="0"
              step="1"
              inputMode="decimal"
              value={maxPrice}
              onChange={(e) => onPriceChange('max', e.target.value)}
              placeholder={t('shopPage.maxPrice')}
              className="w-full rounded-xl border border-line bg-surface-card px-3 py-2 text-sm text-ink placeholder:text-silver focus:border-ink focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      {(hasActiveFilters || showApply) && (
        <div className="flex flex-col gap-2.5 border-t border-line pt-5">
          {showApply && (
            <Button onClick={onApply} variant="primary" size="md" className="w-full">
              {t('shopPage.applyFilters')}
            </Button>
          )}
          {hasActiveFilters && (
            <Button
              onClick={onClearAll}
              variant="outline"
              size="sm"
              className="w-full bg-surface-card"
            >
              {t('shopPage.clearAll')}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const activeCategory = searchParams.get('category') || 'all';
  const query = searchParams.get('q') || '';
  const minPrice = searchParams.get('min') || '';
  const maxPrice = searchParams.get('max') || '';
  const sort = searchParams.get('sort') || 'featured';

  // Draft state for mobile drawer so user can adjust and click Apply Filters
  const [draftCategory, setDraftCategory] = useState(activeCategory);
  const [draftMin, setDraftMin] = useState(minPrice);
  const [draftMax, setDraftMax] = useState(maxPrice);

  const openMobileDrawer = () => {
    setDraftCategory(activeCategory);
    setDraftMin(minPrice);
    setDraftMax(maxPrice);
    setMobileDrawerOpen(true);
  };

  useEffect(() => {
    if (!mobileDrawerOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileDrawerOpen]);

  const categories = getCategories();
  const allProducts = getAllProducts();
  const isKm = i18n.language === 'km';

  const categoryCounts = useMemo(() => {
    const counts = {};
    allProducts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [allProducts]);

  const updateParam = (key, value, { replace = false } = {}) => {
    const next = new URLSearchParams(searchParams);
    if (
      !value ||
      (key === 'category' && value === 'all') ||
      (key === 'sort' && value === 'featured')
    ) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace });
  };

  const applyDraftFilters = () => {
    const next = new URLSearchParams(searchParams);
    if (!draftCategory || draftCategory === 'all') next.delete('category');
    else next.set('category', draftCategory);

    if (!draftMin) next.delete('min');
    else next.set('min', draftMin);

    if (!draftMax) next.delete('max');
    else next.set('max', draftMax);

    setSearchParams(next);
    setMobileDrawerOpen(false);
  };

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(allProducts, {
        category: activeCategory,
        query,
        minPrice,
        maxPrice,
        sort,
        isKm,
        getCategoryLabel: (catKey) => t(`categories.items.${catKey}.name`),
      }),
    [allProducts, activeCategory, query, minPrice, maxPrice, sort, isKm, t]
  );

  const activeFilterCount = [
    activeCategory !== 'all',
    Boolean(query.trim()),
    Boolean(minPrice),
    Boolean(maxPrice),
    sort !== 'featured',
  ].filter(Boolean).length;

  const hasActiveFilters = activeFilterCount > 0;

  const resetFilters = () => {
    setDraftCategory('all');
    setDraftMin('');
    setDraftMax('');
    setSearchParams({});
  };

  return (
    <section className="bg-surface py-10 transition-colors duration-200 sm:py-14 lg:py-16">
      <Container>
        <SectionHeading
          eyebrow={t('shopPage.eyebrow')}
          title={t('shopPage.title')}
          subtitle={t('shopPage.subtitle')}
        />

        {/* Prominent AI Shopping Feature Banner */}
        <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-line bg-obsidian p-5 text-white dark:bg-[#202228] sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3.5">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-base font-semibold tracking-tight text-white">
                {t('shopPage.aiBannerTitle')}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-silver sm:text-sm">
                {t('shopPage.aiBannerBody')}
              </p>
            </div>
          </div>
          <Button
            to="/assistant"
            variant="outlineLight"
            size="md"
            className="shrink-0"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {t('shopPage.aiBannerCta')}
          </Button>
        </div>

        {/* Search & Sorting Toolbar */}
        <div className="mt-7 flex flex-col gap-3 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between sm:py-5">
          <div className="relative flex-1 sm:max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-silver"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => updateParam('q', e.target.value, { replace: true })}
              placeholder={t('shopPage.searchPlaceholder')}
              aria-label={t('shopPage.searchPlaceholder')}
              className="w-full rounded-full border border-line bg-surface-secondary py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-silver focus:border-ink focus:bg-surface-card focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
            {/* Mobile & Tablet Filter Drawer Trigger */}
            <button
              type="button"
              onClick={openMobileDrawer}
              aria-expanded={mobileDrawerOpen}
              className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-line bg-surface-secondary px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink/40 lg:hidden cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('shopPage.filtersButton')}</span>
              {activeFilterCount > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-btn-primary px-1 text-[10px] font-semibold text-btn-primary-ink">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:flex-initial">
              <label
                htmlFor="shop-sort"
                className="hidden text-xs font-medium text-ink-muted sm:inline"
              >
                {t('shopPage.sortLabel')}
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="min-h-10 w-full min-w-0 rounded-full border border-line bg-surface-secondary px-3.5 py-2 text-xs font-semibold text-ink focus:border-ink focus:outline-none cursor-pointer sm:w-auto sm:px-4"
              >
                <option value="featured">{t('shopPage.sortOptions.featured')}</option>
                <option value="price-asc">{t('shopPage.sortOptions.priceAsc')}</option>
                <option value="price-desc">{t('shopPage.sortOptions.priceDesc')}</option>
                <option value="alpha">{t('shopPage.sortOptions.alpha')}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Content: 260px Desktop Sidebar + Product Grid */}
        <div className="mt-8 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-line bg-surface-secondary p-6">
              <FilterPanelContent
                categories={categories}
                categoryCounts={categoryCounts}
                totalCount={allProducts.length}
                activeCategory={activeCategory}
                minPrice={minPrice}
                maxPrice={maxPrice}
                hasActiveFilters={hasActiveFilters}
                onCategoryChange={(cat) => updateParam('category', cat)}
                onPriceChange={(key, val) => updateParam(key, val, { replace: true })}
                onClearAll={resetFilters}
                t={t}
              />
            </div>
          </aside>

          {/* Product Grid Area */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium tracking-wider uppercase text-ink-muted">
                {t('shopPage.showingCount', { count: filteredProducts.length })}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-ink underline underline-offset-4 hover:text-ink-muted cursor-pointer"
                >
                  {t('shopPage.clearAll')}
                </button>
              )}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-3xl border border-line bg-surface-secondary p-10 text-center sm:p-12">
                <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                  {t('shopPage.emptyTitle')}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  {t('shopPage.emptyDescription')}
                </p>
                <div className="mt-6">
                  <Button onClick={resetFilters} variant="outline" size="md">
                    {t('shopPage.resetFilters')}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Mobile & Tablet Accessible Filter Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t('shopPage.filtersButton')}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 bg-obsidian/50 backdrop-blur-xs"
            />

            {/* Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="relative z-10 flex h-full w-full max-w-xs flex-col overflow-y-auto border-l border-line bg-surface p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line pb-4">
                <h2 className="text-base font-semibold text-ink">
                  {t('shopPage.filtersButton')}
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label={t('shopPage.closeFilters')}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface-secondary text-ink hover:bg-surface-card cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 flex-1">
                <FilterPanelContent
                  categories={categories}
                  categoryCounts={categoryCounts}
                  totalCount={allProducts.length}
                  activeCategory={draftCategory}
                  minPrice={draftMin}
                  maxPrice={draftMax}
                  hasActiveFilters={Boolean(
                    draftCategory !== 'all' || draftMin || draftMax || hasActiveFilters
                  )}
                  onCategoryChange={(cat) => setDraftCategory(cat)}
                  onPriceChange={(key, val) => {
                    if (key === 'min') setDraftMin(val);
                    else setDraftMax(val);
                  }}
                  onClearAll={() => {
                    resetFilters();
                    setMobileDrawerOpen(false);
                  }}
                  onApply={applyDraftFilters}
                  showApply
                  t={t}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
