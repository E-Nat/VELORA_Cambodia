import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import Container from '../components/common/Container';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';

export default function PlaceholderPage({ title }) {
  const { t } = useTranslation();

  return (
    <section className="bg-surface py-24 transition-colors duration-200 sm:py-32">
      <Container>
        <div className="mx-auto max-w-xl rounded-3xl border border-line bg-surface-secondary p-10 text-center sm:p-14">
          <Badge tone="silver">{t('placeholder.comingSoon')}</Badge>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            {t('placeholder.description')}
          </p>
          <div className="mt-8">
            <Button to="/" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t('placeholder.backHome')}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
