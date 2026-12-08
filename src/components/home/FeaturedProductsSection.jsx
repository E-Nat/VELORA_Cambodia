import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import ProductCard from '../common/ProductCard';
import { getFeaturedProducts } from '../../services/productService';

export default function FeaturedProductsSection() {
  const { t } = useTranslation();
  const featuredProducts = getFeaturedProducts();

  return (
    <section className="border-t border-line bg-surface py-20 transition-colors duration-200 lg:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t('featured.eyebrow')}
            title={t('featured.title')}
            subtitle={t('featured.subtitle')}
          />
          <Button to="/shop" variant="outline" size="md">
            {t('featured.viewAll')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
