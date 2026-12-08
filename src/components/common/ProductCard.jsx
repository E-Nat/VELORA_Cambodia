import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, ShoppingBag, Star } from 'lucide-react';
import Badge from './Badge';
import { useCart } from '../../hooks/useCart';
import { formatUsd } from '../../utils/formatCurrency';

export default function ProductCard({ product, index = 0 }) {
  const { t, i18n } = useTranslation();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const isKm = i18n.language === 'km';
  const title = isKm ? product.nameKm : product.nameEn;
  const subtitle = isKm ? product.subtitleKm : product.subtitleEn;
  const categoryName = t(`categories.items.${product.category}.name`);
  const productUrl = `/products/${product.slug}`;

  const handleAdd = () => {
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 1400);
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index, 5) * 0.04 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface-card transition-all duration-200 hover:border-ink/40 hover:shadow-[0_14px_30px_-14px_rgba(16,17,20,0.14)] dark:hover:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.55)]"
    >
      <Link
        to={productUrl}
        className="relative aspect-square w-full overflow-hidden bg-surface-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
      >
        <img
          src={product.image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {product.isSample && (
          <div className="absolute top-2.5 left-2.5">
            <Badge
              tone="silver"
              className="border-line/70 bg-surface/80 px-2.5 py-0.5 text-[10px] tracking-wider text-ink-muted backdrop-blur-xs"
            >
              {t('featured.sampleBadge')}
            </Badge>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Category + Optional Rating Row (fixed min-height for alignment) */}
        <div className="flex min-h-5 items-center justify-between gap-2">
          <span className="min-w-0 truncate text-[11px] font-semibold tracking-wider uppercase text-ink-muted">
            {categoryName}
          </span>
          {typeof product.demoRating === 'number' && (
            <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium text-ink">
              <Star className="h-3.5 w-3.5 fill-current text-ink" aria-hidden="true" />
              <span>{product.demoRating.toFixed(1)}</span>
              <span className="text-[10px] text-silver">
                ({t('featured.demoRatingLabel')})
              </span>
            </span>
          )}
        </div>

        {/* Title & Subtitle */}
        <Link
          to={productUrl}
          className="mt-2.5 block rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
        >
          <h3 className="line-clamp-2 min-h-12 text-base font-semibold leading-6 tracking-tight text-ink transition-colors group-hover:text-ink-muted">
            {title}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-1 text-xs text-ink-muted">{subtitle}</p>

        {/* Price + Actions pinned to bottom */}
        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between gap-2 border-t border-line pt-4">
            <span className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
              {formatUsd(product.priceUsd)}
            </span>
            <Link
              to={productUrl}
              className="shrink-0 whitespace-nowrap rounded-sm text-xs font-medium text-ink-muted underline underline-offset-4 transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              {t('featured.viewDetails')}
            </Link>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`mt-3.5 flex min-h-10 w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold tracking-wide transition-all duration-150 cursor-pointer active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card disabled:opacity-50 disabled:cursor-not-allowed ${
              added
                ? 'border border-ink bg-surface-secondary text-ink'
                : 'bg-btn-primary text-btn-primary-ink hover:bg-btn-primary-hover'
            }`}
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('featured.added')}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('featured.addToCart')}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
