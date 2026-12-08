import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Check, ShoppingBag, Star } from 'lucide-react';
import Container from '../components/common/Container';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import ProductCard from '../components/common/ProductCard';
import CartQuantityControls from '../components/cart/CartQuantityControls';
import { getAllProducts, getProductBySlug } from '../services/productService';
import { useCart } from '../hooks/useCart';
import { formatUsd } from '../utils/formatCurrency';

export default function ProductDetailPage() {
  const { slug } = useParams();
  return <ProductDetailContent key={slug} slug={slug} />;
}

function ProductDetailContent({ slug }) {
  const { t, i18n } = useTranslation();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(null);

  const product = getProductBySlug(slug);
  const isKm = i18n.language === 'km';

  if (!product) {
    return (
      <section className="bg-surface py-24">
        <Container>
          <div className="mx-auto max-w-lg rounded-3xl border border-line bg-surface-secondary p-10 text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-ink">
              {t('productDetail.notFoundTitle')}
            </h1>
            <p className="mt-3 text-sm text-ink-muted">
              {t('productDetail.notFoundDescription')}
            </p>
            <div className="mt-6">
              <Button to="/shop" variant="primary" size="md">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t('productDetail.backToShop')}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  const gallery = product.images?.length ? product.images : [product.image];
  const activeImage = gallery[selectedImageIdx] || product.image;
  const variants = product.variants || [];
  const activeVariant =
    variants.find((v) => v.id === selectedVariantId) || variants[0] || null;
  const displayPrice = activeVariant?.priceUsd ?? product.priceUsd;

  const title = isKm ? product.nameKm : product.nameEn;
  const subtitle = isKm ? product.subtitleKm : product.subtitleEn;
  const description = isKm ? product.descriptionKm : product.descriptionEn;
  const highlights = isKm ? product.highlightsKm : product.highlightsEn;

  const relatedProducts = getAllProducts()
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addItem(product, quantity, activeVariant);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section className="bg-surface py-12 transition-colors duration-200 sm:py-16 lg:py-20">
      <Container>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('productDetail.backToShop')}
        </Link>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface-secondary">
              <img
                src={activeImage}
                alt={title}
                className="aspect-square w-full object-cover"
              />
            </div>

            {gallery.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`${title} ${idx + 1}`}
                    className={`h-20 w-20 overflow-hidden rounded-2xl border transition-all cursor-pointer ${
                      selectedImageIdx === idx
                        ? 'border-ink ring-2 ring-ink/20'
                        : 'border-line opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Controls */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              {product.isSample && (
                <Badge tone="silver">{t('featured.sampleBadge')}</Badge>
              )}
              {typeof product.demoRating === 'number' && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-ink">
                  <Star className="h-3.5 w-3.5 fill-current text-ink" aria-hidden="true" />
                  <span>{product.demoRating.toFixed(1)}</span>
                  <span className="text-silver">({t('featured.demoRatingLabel')})</span>
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-ink-muted">{subtitle}</p>

            <div className="mt-6 border-y border-line py-5">
              <p className="text-3xl font-semibold text-ink">
                {formatUsd(displayPrice)}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                {t('productDetail.currencyNote')}
              </p>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-ink-muted sm:text-base">
              {description}
            </p>

            {/* Variant Selector */}
            {variants.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-semibold tracking-wider uppercase text-ink-muted">
                  {t('productDetail.variantLabel')}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {variants.map((variant) => {
                    const isSelected = activeVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-btn-primary bg-btn-primary text-btn-primary-ink'
                            : 'border-line bg-surface-secondary text-ink hover:border-ink/40'
                        }`}
                      >
                        {isKm ? variant.labelKm : variant.labelEn}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Specifications */}
            <div className="mt-6 rounded-2xl border border-line bg-surface-secondary p-4">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-ink-muted">
                {t('productDetail.specsHeading')}
              </p>
              <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] uppercase text-ink-muted">
                    {t('productDetail.categoryLabel')}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink">
                    {t(`categories.items.${product.category}.name`)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase text-ink-muted">
                    {t('productDetail.specLabel')}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink">
                    {product.specLabel}
                  </dd>
                </div>
                {(product.specs || []).map((spec) => (
                  <div key={spec.keyEn}>
                    <dt className="text-[11px] uppercase text-ink-muted">
                      {isKm ? spec.keyKm : spec.keyEn}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-ink">
                      {isKm ? spec.valueKm : spec.valueEn}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-1.5 text-xs font-medium text-ink-muted">
                  {t('productDetail.quantityLabel')}
                </p>
                <CartQuantityControls
                  quantity={quantity}
                  onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
                  onIncrement={() => setQuantity((q) => q + 1)}
                />
              </div>

              <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  onClick={handleAddToCart}
                  variant={added ? 'silver' : 'primary'}
                  size="lg"
                  className="w-full sm:w-auto sm:flex-initial"
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      {t('productDetail.addedToCart')}
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      {t('productDetail.addToCart')}
                    </>
                  )}
                </Button>
                <Button to="/cart" variant="outline" size="lg" className="w-full sm:w-auto">
                  {t('productDetail.viewCart')}
                </Button>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-line bg-surface-secondary p-5">
              <h2 className="text-base font-semibold tracking-tight text-ink">
                {t('productDetail.highlightsTitle')}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {highlights}
              </p>
              <p className="mt-3 text-xs text-silver">
                {t('productDetail.disclaimer')}
              </p>
            </div>
          </div>
        </div>

        {/* Related Demonstration Products */}
        <div className="mt-20 border-t border-line pt-14">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {t('productDetail.relatedTitle')}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
