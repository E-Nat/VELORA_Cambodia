import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function AboutPreviewSection() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-t border-line bg-surface py-20 transition-colors duration-200 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-line bg-surface-secondary">
              <img
                src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1100&q=85"
                alt="Smart retail discovery and modern commerce"
                loading="lazy"
                className="aspect-[5/4] w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <SectionHeading
              eyebrow={t('aboutPreview.eyebrow')}
              title={t('aboutPreview.title')}
            />

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              <p>{t('aboutPreview.paragraph1')}</p>
              <p>{t('aboutPreview.paragraph2')}</p>
            </div>

            <p className="mt-6 rounded-xl border border-line bg-surface-secondary px-4 py-3 text-xs leading-relaxed text-ink-muted">
              {t('aboutPreview.placeholderNote')}
            </p>

            <div className="mt-8">
              <Button to="/about" variant="primary" size="md">
                {t('aboutPreview.cta')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
