'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  bundles,
  LOCALES,
  localeFromPath,
  localePrefix,
  switchLocalePath,
  type Locale,
} from '@/data/locales';

const LOCALE_LABELS: Record<Locale, string> = {
  tr: 'TR',
  en: 'EN',
  ar: 'AR',
};

export function Header() {
  const pathname = usePathname() || '/';
  const locale = localeFromPath(pathname);
  const t = bundles[locale];
  const prefix = localePrefix(locale);
  const homeHref = `${prefix}/`;

  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenPath((prev) => {
      const current = prev === pathname;
      const resolved = typeof next === 'function' ? next(current) : next;
      return resolved ? pathname : null;
    });
  };
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Sync <html lang> and <html dir> cleanly across client route transitions
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = t.dir;
    html.classList.add('nav-just-done');
    const clear = () => html.classList.remove('nav-just-done');
    addEventListener('pointermove', clear, { once: true, passive: true });
    return () => removeEventListener('pointermove', clear);
  }, [pathname, locale, t.dir]);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const drawer = drawerRef.current;
    const focusables = drawer?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenPath(null);
        return;
      }
      if (e.key === 'Tab' && focusables && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      prevFocus?.focus();
    };
  }, [open]);

  const isHome = pathname === '/' || pathname === '/en' || pathname === '/en/' || pathname === '/ar' || pathname === '/ar/';
  const isAbout = pathname.includes('/hakkinda');

  return (
    <>
      <header className="site-header" data-layer="header" dir={t.dir} lang={locale}>
        <div className="site-header__left">
          <Link
            href={homeHref}
            className="site-brand"
            aria-current={isHome ? 'page' : undefined}
          >
            <span className="site-brand__mark" aria-hidden="true" />
            <span>{t.brand}</span>
          </Link>
          <span className="site-coords" aria-hidden="true">
            {t.coordinates}
          </span>
        </div>

        <nav className="site-nav" aria-label={t.nav.ariaLabel}>
          <Link href={`${homeHref}#atlas`} className="site-nav__link draw">
            {t.nav.atlas}
          </Link>
          <Link
            href={`${prefix}/hakkinda/`}
            className="site-nav__link draw"
            aria-current={isAbout ? 'page' : undefined}
          >
            {t.nav.about}
          </Link>

          <div className="lang-switch" role="group" aria-label={t.nav.langSwitcherLabel}>
            {LOCALES.map((code) => (
              <Link
                key={code}
                href={switchLocalePath(pathname, code)}
                className={`lang-switch__item ${locale === code ? 'is-active' : ''}`}
                aria-current={locale === code ? 'true' : undefined}
                hrefLang={code}
              >
                {LOCALE_LABELS[code]}
              </Link>
            ))}
          </div>

          <span className="site-sun" data-sun-angle data-sun-prefix={t.sunPrefix} aria-hidden="true">
            {t.sunPrefix} 68°
          </span>
        </nav>

        <div className="site-header__mobile-right">
          <span className="site-sun site-sun--mobile" aria-hidden="true">
            {t.sunPrefix} 68°
          </span>
          <button
            ref={triggerRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.nav.close : t.nav.menu}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={drawerRef}
        className={`mobile-drawer ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        dir={t.dir}
        lang={locale}
      >
        <div className="mobile-drawer__top">
          <span className="mono-meta">{t.coordinates}</span>
          <button type="button" className="menu-close" onClick={() => setOpen(false)}>
            {t.nav.close}
          </button>
        </div>
        <nav className="mobile-drawer__nav" aria-label={t.nav.mobileAriaLabel}>
          <Link href={homeHref} className="mobile-drawer__link" onClick={() => setOpen(false)}>
            {t.nav.home}
          </Link>
          <Link href={`${homeHref}#atlas`} className="mobile-drawer__link" onClick={() => setOpen(false)}>
            {t.nav.atlas}
          </Link>
          <Link href={`${prefix}/hakkinda/`} className="mobile-drawer__link" onClick={() => setOpen(false)}>
            {t.nav.aboutFull}
          </Link>
          <a href={`mailto:${t.email}`} className="mobile-drawer__link">
            {t.nav.contact}
          </a>
        </nav>
        <div className="mobile-drawer__foot">
          <div className="lang-switch lang-switch--drawer" role="group" aria-label={t.nav.langSwitcherLabel}>
            {LOCALES.map((code) => (
              <Link
                key={code}
                href={switchLocalePath(pathname, code)}
                className={`lang-switch__item ${locale === code ? 'is-active' : ''}`}
                aria-current={locale === code ? 'true' : undefined}
                onClick={() => setOpen(false)}
                hrefLang={code}
              >
                {LOCALE_LABELS[code]}
              </Link>
            ))}
          </div>
          <span className="mono-meta">{t.subtitle}</span>
        </div>
      </div>
    </>
  );
}
