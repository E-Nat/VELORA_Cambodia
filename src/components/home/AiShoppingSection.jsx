import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, SlidersHorizontal, Sparkles } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function AiShoppingSection() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const points = [
    t('aiIntro.point1'),
    t('aiIntro.point2'),
    t('aiIntro.point3'),
    t('aiIntro.point4'),
  ];

  return (
    <section className="border-t border-line bg-surface-secondary py-20 transition-colors duration-200 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Copy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <SectionHeading
              eyebrow={t('aiIntro.eyebrow')}
              title={t('aiIntro.title')}
              subtitle={t('aiIntro.description')}
            />

            <ul className="mt-7 space-y-3">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-ink"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button to="/assistant" variant="primary" size="lg">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {t('aiIntro.cta')}
              </Button>
              <Button to="/shop" variant="outline" size="lg" className="bg-surface-card">
                {t('aiIntro.secondaryCta')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>

          {/* Right Minimal AI Concept Visual */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl border border-line bg-surface-card p-6 shadow-[0_20px_50px_-20px_rgba(16,17,20,0.12)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-btn-primary text-btn-primary-ink">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {t('aiIntro.cardTitle')}
                    </p>
                    <p className="text-xs text-ink-muted">VELORA AI</p>
                  </div>
                </div>
                <Badge tone="silver">{t('aiIntro.previewBadge')}</Badge>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between rounded-2xl border border-line bg-surface-secondary px-4 py-3.5">
                  <div className="flex items-center gap-2.5 text-xs font-medium text-ink-muted">
                    <SlidersHorizontal className="h-4 w-4 text-ink" aria-hidden="true" />
                    <span>{t('aiIntro.cardBudgetLabel')}</span>
                  </div>
                  <span className="text-sm font-semibold text-ink">
                    {t('aiIntro.cardBudgetValue')}
                  </span>
                </div>

                {/* Minimalist comparison skeleton rows */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-line bg-surface p-4">
                    <span className="text-[10px] font-semibold tracking-wider uppercase text-ink-muted">
                      Electronics
                    </span>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      $24.50 – $49.00
                    </p>
                    <div className="mt-3 h-1.5 w-3/4 rounded-full bg-surface-secondary">
                      <div className="h-full w-4/5 rounded-full bg-ink" />
                    </div>
                  </div>
                  <div className="rounded-2xl border border-line bg-surface p-4">
                    <span className="text-[10px] font-semibold tracking-wider uppercase text-ink-muted">
                      Home & Living
                    </span>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      $35.00
                    </p>
                    <div className="mt-3 h-1.5 w-3/4 rounded-full bg-surface-secondary">
                      <div className="h-full w-3/5 rounded-full bg-silver" />
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-6 rounded-xl border border-line bg-surface-secondary px-4 py-3 text-xs leading-relaxed text-ink-muted">
                {t('aiIntro.cardStatus')}
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
