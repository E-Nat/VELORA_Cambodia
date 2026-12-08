import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Container from '../common/Container';
import LanguageSwitcher from '../common/LanguageSwitcher';
import VeloraLogo from '../common/VeloraLogo';

const PAYMENT_METHODS = ['ABA', 'ACLEDA', 'Bakong'];
const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-line bg-obsidian text-white dark:bg-[#191B20]">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <VeloraLogo dark />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-silver">
              {t('footer.description')}
            </p>
            <div className="mt-6">
              <LanguageSwitcher variant="dark" />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-silver">
              {t('footer.quickLinks')}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition-colors hover:text-white">
                  {t('nav.shop')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-silver">
              {t('footer.customerCare')}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              <li>
                <Link to="/cart" className="transition-colors hover:text-white">
                  {t('nav.cart')}
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="transition-colors hover:text-white">
                  Checkout
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="transition-colors hover:text-white">
                  {t('nav.trackOrder')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Payments */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-silver">
              {t('footer.paymentsTitle')}
            </h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {PAYMENT_METHODS.map((method) => (
                <span
                  key={method}
                  className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold tracking-wide text-white"
                >
                  {method}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-silver">
              {t('footer.paymentsNote')}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-silver sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {t('footer.copyright')}
          </p>
          <p className="text-white/80">{t('footer.sampleNotice')}</p>
        </div>
      </Container>
    </footer>
  );
}
