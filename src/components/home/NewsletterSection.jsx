import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, MessageSquare } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';

export default function NewsletterSection() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="border-t border-line bg-surface py-20 transition-colors duration-200 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-surface-secondary p-8 text-center sm:p-12">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-ink-muted">
            {t('newsletter.eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t('newsletter.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {t('newsletter.subtitle')}
          </p>

          {submitted ? (
            <div className="mx-auto mt-8 max-w-md rounded-2xl border border-line bg-surface-card px-5 py-4 text-sm font-medium text-ink">
              {t('newsletter.successMessage')}
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                {t('newsletter.emailPlaceholder')}
              </label>
              <div className="relative flex-1">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-silver"
                  aria-hidden="true"
                />
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('newsletter.emailPlaceholder')}
                  className="w-full rounded-full border border-line bg-surface-card py-3 pr-4 pl-11 text-sm text-ink placeholder:text-silver focus:border-ink focus:outline-none"
                />
              </div>
              <Button type="submit" variant="primary" size="md">
                {t('newsletter.subscribe')}
              </Button>
            </form>
          )}

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
            <p className="text-xs text-ink-muted">{t('newsletter.privacyNote')}</p>
            <Button to="/contact" variant="ghost" size="sm">
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              {t('newsletter.contactCta')}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
