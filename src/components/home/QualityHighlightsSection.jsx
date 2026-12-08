import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { Database, DollarSign, MapPin, UserCheck } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

const PLATFORM_PILLARS = [
  { key: 'formulation', Icon: Database },
  { key: 'transparency', Icon: DollarSign },
  { key: 'local', Icon: MapPin },
  { key: 'care', Icon: UserCheck },
];

export default function QualityHighlightsSection() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-t border-line bg-obsidian py-20 text-white dark:bg-[#191B20] lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={t('quality.eyebrow')}
          title={t('quality.title')}
          subtitle={t('quality.subtitle')}
          light
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORM_PILLARS.map(({ key, Icon }, index) => (
            <motion.div
              key={key}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="rounded-2xl border border-white/15 bg-white/5 p-6 transition-colors hover:border-silver/50 dark:bg-[#202228]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                {t(`quality.items.${key}.title`)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-silver">
                {t(`quality.items.${key}.description`)}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
