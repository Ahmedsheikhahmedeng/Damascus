import Image from 'next/image';
import Link from 'next/link';
import { bundles, localePrefix, withBase, type Locale } from '@/data/locales';

export function AboutView({ locale }: { locale: Locale }) {
  const t = bundles[locale];
  const prefix = localePrefix(locale);

  return (
    <article className="about" dir={t.dir} lang={locale}>
      <header className="about__header">
        <span className="mono-meta">{t.about.eyebrow}</span>
        <h1 className="about__title">{t.about.title}</h1>
        <p className="about__lead">{t.about.lead}</p>
      </header>

      <div className="about__grid">
        <div className="about__media">
          <figure className="about__figure" data-gl data-gl-instant>
            <Image
              src={withBase('/images/mashrabiya-kafes.jpg')}
              alt={t.about.imageAlt}
              width={1264}
              height={848}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 768px) 92vw, 48vw"
              className="about__img"
            />
          </figure>
          <div className="plate-caption">
            <span className="mono-meta">{t.about.captionLeft}</span>
            <span className="mono-meta">{t.about.captionRight}</span>
          </div>
        </div>

        <div className="about__content">
          {t.about.blocks.map((block) => (
            <section key={block.heading} className="about__block">
              <h2 className="about__h2">{block.heading}</h2>
              <p>{block.text}</p>
            </section>
          ))}

          <div className="about__actions">
            <a href={`mailto:${t.email}`} className="btn" data-fill>
              <span className="btn__fill" aria-hidden="true" />
              <span className="btn__label">{t.about.ctaEmail}</span>
              <span className="btn__arrow" aria-hidden="true">
                {t.dir === 'rtl' ? '←' : '→'}
              </span>
            </a>
            <Link href={`${prefix}/`} className="text-link draw">
              {t.about.ctaHome}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
