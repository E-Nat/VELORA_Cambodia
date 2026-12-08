import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function CategoryCard({ category, index = 0 }) {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
    >
      <Link
        to={category.href}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface-card transition-colors duration-200 hover:border-ink/40"
      >
        <div className="aspect-[4/3] overflow-hidden bg-surface-secondary">
          <img
            src={category.image}
            alt={t(`categories.items.${category.key}.name`)}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <h3 className="text-base font-semibold tracking-tight text-ink sm:text-lg">
              {t(`categories.items.${category.key}.name`)}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              {t(`categories.items.${category.key}.description`)}
            </p>
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-ink group-hover:text-ink-muted">
            <span>{t('categories.explore')}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
