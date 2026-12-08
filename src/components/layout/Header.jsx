import { useState, useEffect, useMemo } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, Search, ShoppingBag, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Container from '../common/Container';
import LanguageSwitcher from '../common/LanguageSwitcher';
import ThemeToggle, { MobileThemeSelector } from '../common/ThemeToggle';
import VeloraLogo from '../common/VeloraLogo';
import Button from '../common/Button';
import { useCart } from '../../hooks/useCart';
import { getAllProducts, getCategories } from '../../services/productService';
import { formatUsd } from '../../utils/formatCurrency';

const CENTER_LINKS = [
  { to: '/', key: 'nav.home', type: 'route' },
  { to: '/shop', key: 'nav.shop', type: 'route' },
  { to: '/assistant', key: 'nav.aiAssistant', type: 'route', icon: Sparkles },
  { to: '/#categories', key: 'nav.categories', type: 'hash' },
  { to: '/about', key: 'nav.about', type: 'route' },
];

export default function Header() {
  const { t, i18n } = useTranslation();
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isKm = i18n.language === 'km';
  const categories = getCategories();
  const currentSearchParams = new URLSearchParams(location.search);
  const showCategoryBar =
    location.pathname.startsWith('/shop') || location.pathname.startsWith('/products');
  const activeShopCategory =
    location.pathname === '/shop' ? currentSearchParams.get('category') || 'all' : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  const quickMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return getAllProducts()
      .filter((product) => {
        const name = (isKm ? product.nameKm : product.nameEn).toLowerCase();
        const cat = t(`categories.items.${product.category}.name`).toLowerCase();
        return name.includes(q) || cat.includes(q);
      })
      .slice(0, 4);
  }, [searchQuery, isKm, t]);

  const handleCategoriesClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    setSearchOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-line transition-colors duration-200 ${
          scrolled ? 'bg-surface/95 backdrop-blur-md' : 'bg-surface'
        }`}
      >
        <Container>
          <div className="flex h-16 items-center justify-between gap-3 sm:h-18">
            {/* LEFT: VELORA Logo / Wordmark */}
            <Link
              to="/"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(false);
              }}
              className="shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <VeloraLogo />
            </Link>

            {/* CENTER: Desktop Navigation (lg+ to avoid crowding on 768px tablet) */}
            <nav
              className="hidden items-center gap-5 xl:gap-7 lg:flex"
              aria-label="Main navigation"
            >
              {CENTER_LINKS.map((item) =>
                item.type === 'hash' ? (
                  <a
                    key={item.to}
                    href={item.to}
                    onClick={handleCategoriesClick}
                    className="whitespace-nowrap py-1 text-sm font-medium tracking-tight text-ink-muted transition-colors hover:text-ink"
                  >
                    {t(item.key)}
                  </a>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `relative inline-flex items-center gap-1.5 whitespace-nowrap py-1 text-sm font-medium tracking-tight transition-colors ${
                        isActive
                          ? 'text-ink font-semibold'
                          : 'text-ink-muted hover:text-ink'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.icon && (
                          <item.icon className="h-3.5 w-3.5 text-silver" aria-hidden="true" />
                        )}
                        {t(item.key)}
                        {isActive && (
                          <motion.span
                            layoutId="nav-underline"
                            className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-ink"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                )
              )}
            </nav>

            {/* RIGHT: Search, Language, Theme, Cart, Sign In, Shop Now */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setMobileOpen(false);
                }}
                aria-label={t('nav.searchLabel')}
                aria-expanded={searchOpen}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                  searchOpen
                    ? 'border-btn-primary bg-btn-primary text-btn-primary-ink'
                    : 'border-line bg-surface-card text-ink hover:border-ink/40'
                }`}
              >
                {searchOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Search className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <div className="hidden lg:block">
                <LanguageSwitcher variant="light" />
              </div>

              <div className="hidden lg:block">
                <ThemeToggle />
              </div>

              <Link
                to="/cart"
                aria-label={t('nav.cart')}
                className="relative inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface-card px-2.5 text-sm font-medium text-ink transition-colors hover:border-ink/40"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-btn-primary px-1.5 text-[11px] font-semibold text-btn-primary-ink">
                  {totalItems}
                </span>
              </Link>

              <Link
                to="/signin"
                className="hidden whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium text-ink-muted transition-colors hover:bg-surface-secondary hover:text-ink xl:inline-flex"
              >
                {t('nav.signIn')}
              </Link>

              <Button
                to="/shop"
                variant="primary"
                size="sm"
                className="hidden whitespace-nowrap sm:inline-flex"
              >
                {t('nav.shopNow')}
              </Button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen((prev) => !prev);
                  setSearchOpen(false);
                }}
                aria-label={mobileOpen ? t('nav.close') : t('nav.menu')}
                aria-expanded={mobileOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface-card text-ink transition-colors hover:bg-surface-secondary lg:hidden cursor-pointer"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </Container>

        {/* Expandable Search Panel */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="overflow-hidden border-t border-line bg-surface-secondary"
            >
              <Container className="py-4">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
                >
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-silver"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t('nav.searchPlaceholder')}
                      aria-label={t('nav.searchLabel')}
                      className="w-full rounded-full border border-line bg-surface-card py-2.5 pr-4 pl-11 text-sm text-ink placeholder:text-silver focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Button type="submit" variant="primary" size="sm" className="flex-1 sm:flex-initial">
                      {t('nav.searchButton')}
                    </Button>
                    <button
                      type="button"
                      onClick={closeSearch}
                      aria-label={t('nav.close')}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface-card text-ink-muted hover:text-ink cursor-pointer"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>

                {searchQuery.trim() && (
                  <div className="mt-3 rounded-2xl border border-line bg-surface-card p-3">
                    {quickMatches.length > 0 ? (
                      <ul className="divide-y divide-line">
                        {quickMatches.map((product) => {
                          const title = isKm ? product.nameKm : product.nameEn;
                          return (
                            <li key={product.id}>
                              <Link
                                to={`/products/${product.slug}`}
                                onClick={closeSearch}
                                className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-secondary"
                              >
                                <div className="flex items-center gap-3">
                                  <img
                                    src={product.image}
                                    alt={title}
                                    className="h-10 w-10 rounded-lg object-cover bg-surface-secondary"
                                  />
                                  <div>
                                    <p className="text-sm font-medium text-ink">
                                      {title}
                                    </p>
                                    <p className="text-xs text-ink-muted">
                                      {t(`categories.items.${product.category}.name`)}
                                    </p>
                                  </div>
                                </div>
                                <span className="text-sm font-semibold text-ink">
                                  {formatUsd(product.priceUsd)}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <p className="px-3 py-2 text-xs text-ink-muted">
                        {t('nav.searchNoResults')}
                      </p>
                    )}
                  </div>
                )}
              </Container>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile & Tablet Drawer (< lg) */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="overflow-hidden border-t border-line bg-surface lg:hidden"
            >
              <Container className="py-5">
                <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
                  {CENTER_LINKS.map((item) =>
                    item.type === 'hash' ? (
                      <a
                        key={item.to}
                        href={item.to}
                        onClick={handleCategoriesClick}
                        className="rounded-xl px-4 py-3 text-base font-medium text-ink-muted transition-colors hover:bg-surface-secondary hover:text-ink"
                      >
                        {t(item.key)}
                      </a>
                    ) : (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `inline-flex items-center gap-2 rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                            isActive
                              ? 'bg-btn-primary text-btn-primary-ink'
                              : 'text-ink-muted hover:bg-surface-secondary hover:text-ink'
                          }`
                        }
                      >
                        {item.icon && <item.icon className="h-4 w-4" aria-hidden="true" />}
                        {t(item.key)}
                      </NavLink>
                    )
                  )}
                  <NavLink
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-btn-primary text-btn-primary-ink'
                          : 'text-ink-muted hover:bg-surface-secondary hover:text-ink'
                      }`
                    }
                  >
                    {t('nav.contact')}
                  </NavLink>
                  <NavLink
                    to="/signin"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-btn-primary text-btn-primary-ink'
                          : 'text-ink-muted hover:bg-surface-secondary hover:text-ink'
                      }`
                    }
                  >
                    {t('nav.signIn')}
                  </NavLink>
                </nav>

                <div className="mt-4 space-y-4 border-t border-line pt-4">
                  <MobileThemeSelector />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <LanguageSwitcher variant="light" />
                    <Link
                      to="/track-order"
                      onClick={() => setMobileOpen(false)}
                      className="text-xs font-medium text-ink-muted underline underline-offset-4 hover:text-ink"
                    >
                      {t('nav.trackOrder')}
                    </Link>
                  </div>
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Secondary Category Navigation Bar (Shown only on Shop & Product pages) */}
      {showCategoryBar && (
        <nav
          aria-label="Category navigation"
          className="border-b border-line bg-surface-secondary/70 transition-colors duration-200"
        >
          <Container>
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-2.5 sm:gap-3">
              <Link
                to="/shop"
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  activeShopCategory === 'all'
                    ? 'bg-btn-primary text-btn-primary-ink font-semibold'
                    : 'text-ink-muted hover:bg-surface-card hover:text-ink'
                }`}
              >
                {t('shopPage.allCategories')}
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={cat.href}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    activeShopCategory === cat.id
                      ? 'bg-btn-primary text-btn-primary-ink font-semibold'
                      : 'text-ink-muted hover:bg-surface-card hover:text-ink'
                  }`}
                >
                  {t(`categories.items.${cat.key}.name`)}
                </Link>
              ))}
            </div>
          </Container>
        </nav>
      )}
    </>
  );
}
