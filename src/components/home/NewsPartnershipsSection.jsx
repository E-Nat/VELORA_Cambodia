import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import Badge from '../common/Badge';
import { SAMPLE_NEWS } from '../../data/sampleData';

export default function NewsPartnershipsSection() {
  const { t, i18n } = useTranslation();
  const isKm = i18n.language === 'km';
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-t border-line bg-surface py-20 transition-colors duration-200 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={t('news.eyebrow')}
          title={t('news.title')}
          subtitle={t('news.subtitle')}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SAMPLE_NEWS.map((item, index) => {
            const title = isKm ? item.titleKm : item.titleEn;
            const excerpt = isKm ? item.excerptKm : item.excerptEn;
            const date = isKm ? item.dateKm : item.dateEn;

            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface-card transition-colors duration-200 hover:border-ink/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-secondary">
                  <img
                    src={item.image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  {item.isSample && (
                    <div className="absolute top-3 left-3">
                      <Badge tone="silver" className="bg-surface-card/95">
                        {t('news.sampleTag')}
                      </Badge>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium tracking-wider uppercase text-ink-muted">
                    {date}
                  </p>
                  <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-ink">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {excerpt}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
