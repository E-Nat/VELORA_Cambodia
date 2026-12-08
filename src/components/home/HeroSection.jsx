import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import HeroIllustration from './HeroIllustration';

export default function HeroSection() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const illustrationScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 24]
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-surface pt-10 pb-16 transition-colors duration-200 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Very subtle geometric grid lines (Light & Dark aware) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border-default) 1px, transparent 1px), linear-gradient(to bottom, var(--border-default) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(ellipse 80% 75% at 50% 45%, #000 50%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 50% 45%, #000 50%, transparent 100%)',
        }}
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Headline, Description, CTAs */}
          <div className="lg:col-span-6">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="mb-4 text-xs font-semibold tracking-[0.2em] uppercase text-ink-muted"
            >
              {t('hero.eyebrow')}
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: 'easeOut' }}
              className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
            >
              {t('hero.headlineStart')}
              <span className="text-ink-muted underline decoration-silver/70 decoration-2 underline-offset-8">
                {t('hero.headlineAccent')}
              </span>
              {t('hero.headlineEnd')}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: 'easeOut' }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: 'easeOut' }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button to="/shop" variant="primary" size="lg">
                {t('hero.primaryCta')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/assistant" variant="outline" size="lg" className="bg-surface-card">
                <Sparkles className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                {t('hero.secondaryCta')}
              </Button>
            </motion.div>

            {/* Key Info Strip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
              className="mt-12 grid grid-cols-3 gap-4 border-t border-line pt-7"
            >
              <div>
                <p className="text-[11px] font-medium tracking-wider uppercase text-ink-muted">
                  {t('hero.stat1Label')}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink sm:text-base">
                  {t('hero.stat1Value')}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-wider uppercase text-ink-muted">
                  {t('hero.stat2Label')}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink sm:text-base">
                  {t('hero.stat2Value')}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-wider uppercase text-ink-muted">
                  {t('hero.stat3Label')}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink sm:text-base">
                  {t('hero.stat3Value')}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: 3D Geometric Ecosystem Illustration */}
          <motion.div
            style={{ y: illustrationScrollY }}
            className="lg:col-span-6"
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
