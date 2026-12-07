'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { bundles, localeFromPath, localePrefix } from '@/data/locales';

const GATE_PLATE_SLUGS = [
  'ablak-ve-bahra',
  'bab-tuma-gecidi',
  'eyvan-tonozu',
  'eyvan-tonozu',
  'ablak-ve-bahra',
  'sedef-ve-bazalt',
  'bab-tuma-gecidi',
] as const;

export function Footer() {
  const pathname = usePathname() || '/';
  const locale = localeFromPath(pathname);
  const t = bundles[locale];
  const prefix = localePrefix(locale);

  return (
    <footer className="site-footer" data-layer="content" dir={t.dir} lang={locale}>
      <div className="site-footer__grid">
        <div className="site-footer__col">
          <p className="footer-heading">{t.footer.gatesHeading}</p>
          <ul className="gates-list">
            {t.footer.gatesList.map((gate, idx) => (
              <li key={gate} className="gates-list__item">
                <Link
                  href={`${prefix}/yapi/${GATE_PLATE_SLUGS[idx]}/`}
                  className="gates-list__link draw"
                >
                  <span className="mono-meta">0{idx + 1}</span>
                  <span>{gate}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <p className="footer-heading">{t.footer.platesHeading}</p>
          <ul className="footer-links">
            {t.chapters.map((ch) => (
              <li key={ch.slug}>
                <Link href={`${prefix}/yapi/${ch.slug}/`} className="footer-link draw">
                  {ch.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <p className="footer-heading">{t.footer.monographHeading}</p>
          <ul className="footer-links">
            <li>
              <Link href={`${prefix}/hakkinda/`} className="footer-link draw">
                {t.footer.colophonLink}
              </Link>
            </li>
            <li>
              <a href={`mailto:${t.email}`} className="footer-link draw">
                {t.email}
              </a>
            </li>
          </ul>
          <p className="footer-note">{t.footer.note}</p>
        </div>
      </div>

      <div className="site-footer__finale">
        <div className="site-footer__meta">
          <span className="mono-meta">{t.coordinates}</span>
          <span className="mono-meta">{t.altitudeLabel}</span>
          <span className="mono-meta">{t.studioName}</span>
        </div>
        <div className="site-footer__wordmark" data-locale={locale} aria-hidden="true">
          {t.brand}
        </div>
      </div>
    </footer>
  );
}
