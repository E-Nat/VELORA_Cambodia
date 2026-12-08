import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, CheckCircle2, CreditCard, ShieldAlert, ShoppingBag } from 'lucide-react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { useCart } from '../hooks/useCart';
import { DEMO_DELIVERY_ZONES } from '../data/sampleData';
import { formatUsd } from '../utils/formatCurrency';

const DEMO_ORDERS_KEY = 'velora_demo_orders_v1';
const PAYMENT_OPTIONS = ['ABA', 'ACLEDA', 'Bakong'];

function generateDemoOrderNumber() {
  return `VLR-DEMO-${Date.now().toString().slice(-6)}`;
}

function saveDemoOrder(order) {
  try {
    const raw = window.localStorage.getItem(DEMO_ORDERS_KEY);
    const existing = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(existing) ? existing : [];
    window.localStorage.setItem(DEMO_ORDERS_KEY, JSON.stringify([order, ...list].slice(0, 10)));
  } catch {
    // Ignore storage errors
  }
}

export default function CheckoutPage() {
  const { t, i18n } = useTranslation();
  const { items, subtotalUsd, clearCart } = useCart();
  const isKm = i18n.language === 'km';

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    zoneId: DEMO_DELIVERY_ZONES[0].id,
    paymentMethod: 'ABA',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const selectedZone =
    DEMO_DELIVERY_ZONES.find((z) => z.id === form.zoneId) || DEMO_DELIVERY_ZONES[0];

  const deliveryFeeUsd =
    subtotalUsd >= selectedZone.freeAboveUsd ? 0 : selectedZone.feeUsd;
  const totalUsd = subtotalUsd + deliveryFeeUsd;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = t('checkout.errors.fullName');
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = t('checkout.errors.phone');
    }
    if (!form.address.trim()) nextErrors.address = t('checkout.errors.address');
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const orderNumber = generateDemoOrderNumber();
    const demoOrder = {
      orderNumber,
      createdAt: new Date().toISOString(),
      status: 'DEMO_CONFIRMED',
      customer: {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
      },
      deliveryZone: selectedZone,
      paymentMethod: form.paymentMethod,
      items: items.map((item) => ({
        id: item.id,
        nameEn: item.nameEn,
        nameKm: item.nameKm,
        variant: item.selectedVariant || null,
        quantity: item.quantity,
        priceUsd: item.priceUsd,
      })),
      subtotalUsd,
      deliveryFeeUsd,
      totalUsd,
    };

    saveDemoOrder(demoOrder);
    clearCart();
    setConfirmedOrder(demoOrder);
  };

  if (confirmedOrder) {
    return (
      <section className="bg-surface py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-surface-secondary p-8 sm:p-12">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-btn-primary text-btn-primary-ink">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <Badge tone="silver">{t('checkout.demoBadge')}</Badge>
                <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {t('checkout.confirmationTitle')}
                </h1>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {t('checkout.confirmationSubtitle')}
            </p>

            <div className="mt-6 rounded-2xl border border-line bg-surface-card p-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-ink-muted">{t('checkout.orderNumberLabel')}</span>
                <span className="font-semibold text-ink">{confirmedOrder.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">{t('checkout.paymentLabel')}</span>
                <span className="font-semibold text-ink">
                  {confirmedOrder.paymentMethod} ({t('checkout.demoModeTag')})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">{t('checkout.customerLabel')}</span>
                <span className="font-semibold text-ink">{confirmedOrder.customer.fullName}</span>
              </div>
              <div className="flex justify-between border-t border-line pt-3">
                <span className="font-medium text-ink">{t('checkout.totalLabel')}</span>
                <span className="text-lg font-semibold text-ink">
                  {formatUsd(confirmedOrder.totalUsd)}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={`/track-order?order=${confirmedOrder.orderNumber}`} variant="primary" size="md">
                {t('checkout.trackOrderCta')}
              </Button>
              <Button to="/shop" variant="outline" size="md" className="bg-surface-card">
                {t('cart.continueShopping')}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="bg-surface py-20">
        <Container>
          <div className="mx-auto max-w-lg rounded-3xl border border-line bg-surface-secondary p-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface-card text-ink">
              <ShoppingBag className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
              {t('cart.emptyTitle')}
            </h1>
            <p className="mt-2 text-sm text-ink-muted">{t('checkout.emptyCartNote')}</p>
            <div className="mt-6">
              <Button to="/shop" variant="primary" size="md">
                {t('cart.continueShopping')}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-surface py-12 transition-colors duration-200 sm:py-16 lg:py-20">
      <Container>
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('checkout.backToCart')}
        </Link>

        <div className="mt-6">
          <SectionHeading
            eyebrow={t('checkout.eyebrow')}
            title={t('checkout.title')}
            subtitle={t('checkout.subtitle')}
          />
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Form */}
          <div className="space-y-6 lg:col-span-7">
            {/* Customer Info */}
            <div className="rounded-3xl border border-line bg-surface-secondary p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-ink">{t('checkout.customerSection')}</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="chk-name" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {t('checkout.fullNameLabel')} *
                  </label>
                  <input
                    id="chk-name"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder={t('checkout.fullNamePlaceholder')}
                    className="mt-2 w-full rounded-xl border border-line bg-surface-card px-4 py-3 text-sm text-ink placeholder:text-silver focus:border-ink focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-red-500">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {t('checkout.phoneLabel')} *
                  </label>
                  <input
                    id="chk-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+855 12 345 678"
                    className="mt-2 w-full rounded-xl border border-line bg-surface-card px-4 py-3 text-sm text-ink placeholder:text-silver focus:border-ink focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-500">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="chk-email" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {t('checkout.emailLabel')}
                </label>
                <input
                  id="chk-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-line bg-surface-card px-4 py-3 text-sm text-ink placeholder:text-silver focus:border-ink focus:outline-none"
                />
              </div>
            </div>

            {/* Delivery Address */}
            <div className="rounded-3xl border border-line bg-surface-secondary p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-ink">{t('checkout.deliverySection')}</h2>

              <div className="mt-5">
                <label htmlFor="chk-zone" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {t('checkout.zoneLabel')}
                </label>
                <select
                  id="chk-zone"
                  name="zoneId"
                  value={form.zoneId}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-line bg-surface-card px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  {DEMO_DELIVERY_ZONES.map((zone) => (
                    <option key={zone.id} value={zone.id}>
                      {(isKm ? zone.nameKm : zone.nameEn)} — {formatUsd(zone.feeUsd)}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-ink-muted">
                  {isKm ? selectedZone.etaKm : selectedZone.etaEn}
                </p>
              </div>

              <div className="mt-4">
                <label htmlFor="chk-address" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {t('checkout.addressLabel')} *
                </label>
                <textarea
                  id="chk-address"
                  name="address"
                  rows={3}
                  value={form.address}
                  onChange={handleChange}
                  placeholder={t('checkout.addressPlaceholder')}
                  className="mt-2 w-full rounded-xl border border-line bg-surface-card px-4 py-3 text-sm text-ink placeholder:text-silver focus:border-ink focus:outline-none"
                />
                {errors.address && (
                  <p className="mt-1 text-xs font-medium text-red-500">{errors.address}</p>
                )}
              </div>
            </div>

            {/* Demo Payment Method */}
            <div className="rounded-3xl border border-line bg-surface-secondary p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-ink">{t('checkout.paymentSection')}</h2>
                <Badge tone="silver">{t('checkout.demoModeTag')}</Badge>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {PAYMENT_OPTIONS.map((method) => {
                  const active = form.paymentMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, paymentMethod: method }))}
                      className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-4 text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'border-btn-primary bg-btn-primary text-btn-primary-ink'
                          : 'border-line bg-surface-card text-ink hover:border-ink/40'
                      }`}
                    >
                      <CreditCard className="h-4 w-4" aria-hidden="true" />
                      <span>{method}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-line bg-surface-card p-3.5 text-xs text-ink-muted">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                <span>{t('checkout.paymentDisclaimer')}</span>
              </div>
            </div>
          </div>

          {/* Right Order Summary */}
          <aside className="rounded-3xl border border-line bg-surface-secondary p-6 sm:p-8 lg:col-span-5">
            <h2 className="text-xl font-semibold text-ink">{t('cart.summaryTitle')}</h2>

            <ul className="mt-5 divide-y divide-line">
              {items.map((item) => {
                const itemKey = item.cartKey || item.id;
                const name = isKm ? item.nameKm : item.nameEn;
                const variantLabel = item.selectedVariant
                  ? isKm
                    ? item.selectedVariant.labelKm
                    : item.selectedVariant.labelEn
                  : null;
                return (
                  <li key={itemKey} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <div>
                      <p className="font-medium text-ink">
                        {name} × {item.quantity}
                      </p>
                      {variantLabel && (
                        <p className="text-xs text-ink-muted">{variantLabel}</p>
                      )}
                    </div>
                    <span className="font-semibold text-ink">
                      {formatUsd(item.priceUsd * item.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <dl className="mt-4 space-y-3 border-t border-line pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-muted">{t('cart.subtotal')}</dt>
                <dd className="font-semibold text-ink">{formatUsd(subtotalUsd)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">{t('checkout.deliveryFeeLabel')}</dt>
                <dd className="font-semibold text-ink">
                  {deliveryFeeUsd === 0 ? t('checkout.freeDelivery') : formatUsd(deliveryFeeUsd)}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex items-baseline justify-between border-t border-line pt-5">
              <span className="text-base font-semibold text-ink">{t('checkout.totalLabel')}</span>
              <span className="text-2xl font-semibold text-ink">{formatUsd(totalUsd)}</span>
            </div>

            <Button type="submit" variant="primary" size="lg" className="mt-6 w-full">
              {t('checkout.placeOrderCta')}
            </Button>
          </aside>
        </form>
      </Container>
    </section>
  );
}
