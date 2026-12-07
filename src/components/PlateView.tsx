import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { bundles, localePrefix, withBase, type Locale } from '@/data/locales';

export function PlateView({ locale, slug }: { locale: Locale; slug: string }) {
  const t = bundles[locale];
  const prefix = localePrefix(locale);
  const idx = t.chapters.findIndex((item) => item.slug === slug);
  if (idx < 0) notFound();

  const ch = t.chapters[idx];
  const next = t.chapters[(idx + 1) % t.chapters.length];

  return (
    <article className="case" dir={t.dir} lang={locale}>
      <header className="case__header">
        <div className="case__meta-top">
          <span className="mono-meta">
            {t.plate.platePrefix} 0{idx + 1} / {ch.gate}
          </span>
          <span className="mono-meta">{ch.elevation}</span>
        </div>
        <h1 className="case__title">{ch.title}</h1>
        <p className="case__summary">{ch.summary}</p>

        <dl className="case__specs">
          <div>
            <dt className="mono-meta">{t.plate.specLocation}</dt>
            <dd>{ch.location}</dd>
          </div>
          <div>
            <dt className="mono-meta">{t.plate.specEra}</dt>
            <dd>{ch.era}</dd>
          </div>
          <div>
            <dt className="mono-meta">{t.plate.specDiscipline}</dt>
            <dd>{ch.discipline}</dd>
          </div>
        </dl>
      </header>

      <div className="case__hero-media">
        <figure
          className="case__figure"
          style={{ aspectRatio: `${ch.cover.width} / ${ch.cover.height}` }}
          data-gl
          data-gl-instant
        >
          <Image
            src={withBase(ch.cover.src)}
            alt={ch.cover.alt}
            width={ch.cover.width}
            height={ch.cover.height}
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 768px) 92vw, 88vw"
            className="case__img"
          />
        </figure>
      </div>

      <section className="case__body">
        <aside className="case__details">
          <h2 className="case__aside-title mono-meta">{t.plate.techRecord}</h2>
          <dl className="case__detail-list">
            {ch.details.map((d) => (
              <div key={d.label} className="case__detail-row">
                <dt className="mono-meta">{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className="case__prose">
          {ch.body.map((sec) => (
            <section key={sec.heading} className="case__section">
              <h2 className="case__sec-title" data-split="lines">
                {sec.heading}
              </h2>
              <p className="case__sec-text" data-reveal="up">
                {sec.text}
              </p>
            </section>
          ))}
        </div>
      </section>

      <section className="case__detail-spread">
        <div className="case__detail-notes">
          <h2 className="case__aside-title mono-meta">{ch.detailPlate.ratioTitle}</h2>
          <ul className="case__ratio-list">
            {ch.detailPlate.ratioNotes.map((note) => (
              <li key={note} className="case__ratio-item">
                {note}
              </li>
            ))}
          </ul>
          <p className="case__detail-cap mono-meta">{ch.detailPlate.caption}</p>
        </div>

        <div className="case__detail-media">
          <figure
            className="case__detail-figure"
            style={{ aspectRatio: `${ch.detailPlate.width} / ${ch.detailPlate.height}` }}
            data-gl
          >
            <Image
              src={withBase(ch.detailPlate.src)}
              alt={ch.detailPlate.alt}
              width={ch.detailPlate.width}
              height={ch.detailPlate.height}
              sizes="(max-width: 768px) 92vw, 62vw"
              className="case__img"
            />
          </figure>
        </div>
      </section>

      <nav className="case__next" aria-label={t.plate.nextAria}>
        <span className="mono-meta">{t.plate.nextLabel}</span>
        <Link href={`${prefix}/yapi/${next.slug}/`} className="case__next-link btn" data-fill>
          <span className="btn__fill" aria-hidden="true" />
          <span className="btn__label">{next.title}</span>
          <span className="btn__arrow" aria-hidden="true">
            {t.dir === 'rtl' ? '←' : '→'}
          </span>
        </Link>
      </nav>
    </article>
  );
}
