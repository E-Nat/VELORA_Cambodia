import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import CartQuantityControls from '../components/cart/CartQuantityControls';
import { useCart } from '../hooks/useCart';
import { formatUsd } from '../utils/formatCurrency';

export default function CartPage() {
  const { t, i18n } = useTranslation();
  const { items, totalItems, subtotalUsd, updateQuantity, removeItem, clearCart } =
    useCart();
  const isKm = i18n.language === 'km';

  return (
    <section className="bg-surface py-12 transition-colors duration-200 sm:py-16 lg:py-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={t('cart.eyebrow')} title={t('cart.title')} />
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-semibold tracking-wider uppercase text-ink-muted underline underline-offset-4 hover:text-ink cursor-pointer"
            >
              {t('cart.clearCart')}
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-line bg-surface-secondary p-12 text-center sm:p-16">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface-card text-ink">
              <ShoppingBag className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
              {t('cart.emptyTitle')}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
              {t('cart.emptyDescription')}
            </p>
            <div className="mt-8">
              <Button to="/shop" variant="primary" size="lg">
                {t('cart.continueShopping')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            {/* Cart Items List */}
            <div className="space-y-4 lg:col-span-8">
              {items.map((item) => {
                const itemKey = item.cartKey || item.id;
                const title = isKm ? item.nameKm : item.nameEn;
                const subtitle = isKm ? item.subtitleKm : item.subtitleEn;
                const variantLabel = item.selectedVariant
                  ? isKm
                    ? item.selectedVariant.labelKm
                    : item.selectedVariant.labelEn
                  : null;

                return (
                  <div
                    key={itemKey}
                    className="flex flex-col gap-5 rounded-2xl border border-line bg-surface-card p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <Link
                        to={`/products/${item.slug || item.id}`}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-secondary sm:h-24 sm:w-24"
                      >
                        <img
                          src={item.image}
                          alt={title}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div>
                        {item.isSample && (
                          <Badge tone="silver" className="mb-1.5">
                            {t('featured.sampleBadge')}
                          </Badge>
                        )}
                        <Link to={`/products/${item.slug || item.id}`}>
                          <h3 className="text-base font-semibold tracking-tight text-ink hover:text-ink-muted sm:text-lg">
                            {title}
                          </h3>
                        </Link>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {subtitle}
                          {variantLabel ? ` • ${variantLabel}` : ''}
                        </p>
                        <p className="mt-2 text-sm font-medium text-ink-muted">
                          {t('cart.itemPrice')}: {formatUsd(item.priceUsd)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-6 border-t border-line pt-4 sm:border-t-0 sm:pt-0">
                      <CartQuantityControls
                        quantity={item.quantity}
                        onDecrement={() =>
                          updateQuantity(itemKey, item.quantity - 1)
                        }
                        onIncrement={() =>
                          updateQuantity(itemKey, item.quantity + 1)
                        }
                        onRemove={() => removeItem(itemKey)}
                      />

                      <div className="min-w-20 text-right">
                        <p className="text-[11px] uppercase tracking-wider text-ink-muted">
                          {t('cart.lineTotal')}
                        </p>
                        <p className="text-base font-semibold text-ink">
                          {formatUsd(item.priceUsd * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <aside className="rounded-3xl border border-line bg-surface-secondary p-6 sm:p-8 lg:col-span-4">
              <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                {t('cart.summaryTitle')}
              </h2>

              <dl className="mt-6 space-y-4 border-b border-line pb-6 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-ink-muted">{t('cart.itemsCount')}</dt>
                  <dd className="font-semibold text-ink">{totalItems}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-ink-muted">{t('cart.deliveryLabel')}</dt>
                  <dd className="text-xs text-ink-muted">
                    {t('cart.deliveryNote')}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex items-baseline justify-between">
                <span className="text-base font-medium text-ink">
                  {t('cart.subtotal')}
                </span>
                <span className="text-2xl font-semibold text-ink">
                  {formatUsd(subtotalUsd)}
                </span>
              </div>

              <p className="mt-5 rounded-xl border border-line bg-surface-card p-3.5 text-xs leading-relaxed text-ink-muted">
                {t('cart.checkoutNote')}
              </p>

              <div className="mt-6 space-y-3">
                <Button
                  to="/checkout"
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  {t('cart.proceedCheckout')}
                </Button>
                <Button
                  to="/shop"
                  variant="outline"
                  size="md"
                  className="w-full bg-surface-card"
                >
                  {t('cart.continueShopping')}
                </Button>
              </div>
            </aside>
          </div>
        )}
      </Container>
    </section>
  );
}
