import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PackageCheck, Search } from 'lucide-react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { formatUsd } from '../utils/formatCurrency';

const DEMO_ORDERS_KEY = 'velora_demo_orders_v1';

function readDemoOrders() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DEMO_ORDERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function TrackOrderPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('order') || '';
  const [orderInput, setOrderInput] = useState(initialQuery);
  const [orders] = useState(readDemoOrders);

  const matchedOrder = orders.find(
    (o) => o.orderNumber.toLowerCase() === orderInput.trim().toLowerCase()
  );

  return (
    <section className="bg-surface py-12 transition-colors duration-200 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-2xl">
          <SectionHeading
            eyebrow={t('trackOrder.eyebrow')}
            title={t('trackOrder.title')}
            subtitle={t('trackOrder.subtitle')}
          />

          <div className="mt-8 rounded-3xl border border-line bg-surface-secondary p-6 sm:p-8">
            <label htmlFor="track-order-input" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {t('checkout.orderNumberLabel')}
            </label>
            <div className="relative mt-2">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-silver" aria-hidden="true" />
              <input
                id="track-order-input"
                type="text"
                value={orderInput}
                onChange={(e) => setOrderInput(e.target.value)}
                placeholder="VLR-DEMO-123456"
                className="w-full rounded-xl border border-line bg-surface-card py-3 pr-4 pl-11 text-sm text-ink placeholder:text-silver focus:border-ink focus:outline-none"
              />
            </div>

            {orders.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-ink-muted">{t('trackOrder.recentLabel')}</span>
                {orders.slice(0, 3).map((o) => (
                  <button
                    key={o.orderNumber}
                    type="button"
                    onClick={() => setOrderInput(o.orderNumber)}
                    className="rounded-full border border-line bg-surface-card px-3 py-1 text-xs font-semibold text-ink hover:border-ink cursor-pointer"
                  >
                    {o.orderNumber}
                  </button>
                ))}
              </div>
            )}
          </div>

          {matchedOrder ? (
            <div className="mt-8 rounded-3xl border border-line bg-surface-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <PackageCheck className="h-6 w-6 text-ink" aria-hidden="true" />
                  <h2 className="text-xl font-semibold text-ink">{matchedOrder.orderNumber}</h2>
                </div>
                <Badge tone="silver">{t('checkout.demoModeTag')}</Badge>
              </div>
              <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-muted">{t('checkout.customerLabel')}</dt>
                  <dd className="font-semibold text-ink">{matchedOrder.customer.fullName}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-muted">{t('checkout.paymentLabel')}</dt>
                  <dd className="font-semibold text-ink">{matchedOrder.paymentMethod}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-muted">{t('checkout.totalLabel')}</dt>
                  <dd className="font-semibold text-ink">{formatUsd(matchedOrder.totalUsd)}</dd>
                </div>
              </dl>
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-line bg-surface-secondary p-8 text-center">
              <p className="text-sm text-ink-muted">{t('trackOrder.emptyPrompt')}</p>
              <Button to="/shop" variant="outline" size="sm" className="mt-4 bg-surface-card">
                {t('cart.continueShopping')}
              </Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
