import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { CreditCard, Globe, SlidersHorizontal, Truck } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

const BENEFIT_ITEMS = [
  { key: 'delivery', Icon: Truck },
  { key: 'payments', Icon: CreditCard },
  { key: 'tracking', Icon: SlidersHorizontal },
  { key: 'bilingual', Icon: Globe },
];

export default function BenefitsSection() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-t border-line bg-surface-secondary py-20 transition-colors duration-200 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={t('benefits.eyebrow')}
          title={t('benefits.title')}
          align="center"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFIT_ITEMS.map(({ key, Icon }, index) => (
            <motion.div
              key={key}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="rounded-2xl border border-line bg-surface-card p-6 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface-secondary text-ink">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold tracking-tight text-ink sm:text-lg">
                {t(`benefits.items.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {t(`benefits.items.${key}.description`)}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
