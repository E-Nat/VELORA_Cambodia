import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, Mail, MapPin, Send } from 'lucide-react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';

export default function ContactPage() {
  const { t } = useTranslation();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    topic: 'general',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    setSubmitted(true);
    setFormState({ name: '', email: '', topic: 'general', message: '' });
  };

  return (
    <section className="bg-surface py-12 transition-colors duration-200 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow={t('contactPage.eyebrow')}
          title={t('contactPage.title')}
          subtitle={t('contactPage.subtitle')}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Contact Information */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-line bg-obsidian p-8 text-white dark:bg-[#202228]">
              <h2 className="text-2xl font-semibold tracking-tight">
                {t('contactPage.infoTitle')}
              </h2>

              <div className="mt-8 space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-silver" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-silver">
                      {t('contactPage.locationLabel')}
                    </p>
                    <p className="mt-1 text-white/90">{t('contactPage.locationValue')}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-silver" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-silver">
                      {t('contactPage.hoursLabel')}
                    </p>
                    <p className="mt-1 text-white/90">{t('contactPage.hoursValue')}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-silver" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-silver">
                      {t('contactPage.emailLabel')}
                    </p>
                    <p className="mt-1 text-white/90">{t('contactPage.emailValue')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="rounded-3xl border border-line bg-surface-secondary p-8 sm:p-10 lg:col-span-7">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              {t('contactPage.formTitle')}
            </h2>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-line bg-surface-card p-6">
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  {t('contactPage.successTitle')}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  {t('contactPage.successBody')}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wider uppercase text-ink-muted"
                    >
                      {t('contactPage.nameLabel')}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder={t('contactPage.namePlaceholder')}
                      className="mt-2 w-full rounded-xl border border-line bg-surface-card px-4 py-3 text-sm text-ink placeholder:text-silver focus:border-ink focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-wider uppercase text-ink-muted"
                    >
                      {t('contactPage.emailInputLabel')}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder={t('contactPage.emailInputPlaceholder')}
                      className="mt-2 w-full rounded-xl border border-line bg-surface-card px-4 py-3 text-sm text-ink placeholder:text-silver focus:border-ink focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold tracking-wider uppercase text-ink-muted"
                  >
                    {t('contactPage.topicLabel')}
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={formState.topic}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-line bg-surface-card px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                  >
                    <option value="general">{t('contactPage.topicOptions.general')}</option>
                    <option value="product">{t('contactPage.topicOptions.product')}</option>
                    <option value="partnership">{t('contactPage.topicOptions.partnership')}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-wider uppercase text-ink-muted"
                  >
                    {t('contactPage.messageLabel')}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formState.message}
                    onChange={handleChange}
                    placeholder={t('contactPage.messagePlaceholder')}
                    className="mt-2 w-full rounded-xl border border-line bg-surface-card px-4 py-3 text-sm text-ink placeholder:text-silver focus:border-ink focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="primary" size="lg">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {t('contactPage.submit')}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
