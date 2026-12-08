import { useTranslation } from 'react-i18next';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import CategoryCard from '../common/CategoryCard';
import { getCategories } from '../../services/productService';

export default function CategoriesSection() {
  const { t } = useTranslation();
  const categories = getCategories();

  return (
    <section
      id="categories"
      className="scroll-mt-20 border-t border-line bg-surface-secondary py-20 transition-colors duration-200 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow={t('categories.eyebrow')}
          title={t('categories.title')}
          subtitle={t('categories.subtitle')}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
