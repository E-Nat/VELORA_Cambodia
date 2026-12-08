import HeroSection from '../components/home/HeroSection';
import CategoriesSection from '../components/home/CategoriesSection';
import FeaturedProductsSection from '../components/home/FeaturedProductsSection';
import AiShoppingSection from '../components/home/AiShoppingSection';
import AboutPreviewSection from '../components/home/AboutPreviewSection';
import QualityHighlightsSection from '../components/home/QualityHighlightsSection';
import NewsPartnershipsSection from '../components/home/NewsPartnershipsSection';
import BenefitsSection from '../components/home/BenefitsSection';
import NewsletterSection from '../components/home/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedProductsSection />
      <AiShoppingSection />
      <AboutPreviewSection />
      <QualityHighlightsSection />
      <NewsPartnershipsSection />
      <BenefitsSection />
      <NewsletterSection />
    </>
  );
}
