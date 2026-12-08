import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Database, DollarSign, MapPin } from 'lucide-react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';

const VALUE_CARDS = [
  { key: 'clarity', Icon: Database },
  { key: 'care', Icon: DollarSign },
  { key: 'cambodia', Icon: MapPin },
];

export default function AboutPage() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <section className="bg-surface pt-14 pb-16 transition-colors duration-200 sm:pt-20 sm:pb-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <SectionHeading
                eyebrow={t('aboutPage.eyebrow')}
                title={t('aboutPage.title')}
                subtitle={t('aboutPage.intro')}
              />

              <div className="mt-8 rounded-2xl border border-line bg-surface-secondary p-5">
                <Badge tone="silver">{t('aboutPage.noticeTitle')}</Badge>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {t('aboutPage.noticeBody')}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-3xl border border-line bg-surface-secondary">
                <img
                  src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1100&q=85"
                  alt="VELORA AI smart retail shopping"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-surface-secondary py-20 transition-colors duration-200 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {t('aboutPage.missionTitle')}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              {t('aboutPage.missionBody')}
            </p>
          </div>

          <div className="mt-16">
            <SectionHeading
              eyebrow={t('aboutPage.valuesEyebrow')}
              title={t('aboutPage.valuesTitle')}
              align="center"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {VALUE_CARDS.map(({ key, Icon }) => (
                <div
                  key={key}
                  className="rounded-2xl border border-line bg-surface-card p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-btn-primary text-btn-primary-ink">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                    {t(`aboutPage.values.${key}.title`)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {t(`aboutPage.values.${key}.description`)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-3xl border border-line bg-obsidian p-8 text-center text-white dark:bg-[#202228] sm:p-12">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t('aboutPage.ctaTitle')}
            </h2>
            <div className="mt-6">
              <Button to="/shop" variant="outlineLight" size="lg">
                {t('aboutPage.ctaButton')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
