import Image from 'next/image';
import Link from 'next/link';
import { CourtyardPlan } from '@/components/CourtyardPlan';
import { bundles, localePrefix, withBase, type Locale } from '@/data/locales';

export function HomeView({ locale }: { locale: Locale }) {
  const t = bundles[locale];
  const prefix = localePrefix(locale);
  const craftPlate = t.chapters[2];

  return (
    <div dir={t.dir} lang={locale} className="locale-shell">
      <section className="hero">
        <div className="hero__wordmark-row">
          <h1 className="hero__title" data-locale={locale}>
            {t.brand}
          </h1>
          <div className="hero__stamp">
            <span className="mono-meta">{t.hero.stampCode}</span>
            <span className="mono-meta">{t.subtitle}</span>
          </div>
        </div>

        <div className="hero__rule" aria-hidden="true" />

        <div className="hero__body">
          <div className="hero__copy">
            <p className="hero__lead">{t.hero.lead}</p>
            <div className="hero__actions">
              <a href="#atlas" className="btn" data-fill data-no-transition>
                <span className="btn__fill" aria-hidden="true" />
                <span className="btn__label">{t.hero.ctaPrimary}</span>
                <span className="btn__arrow" aria-hidden="true">↘</span>
              </a>
              <Link href={`${prefix}/hakkinda/`} className="text-link draw">
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </div>

          <div className="hero__media-wrap">
            <Link
              href={`${prefix}/yapi/${t.chapters[0].slug}/`}
              className="hero__media-link"
              data-cursor={t.hero.cursorLabel}
              aria-label={t.hero.mediaAria}
            >
              <figure className="hero__figure" data-gl data-gl-instant>
                <Image
                  src={withBase('/images/emeviler-revak.jpg')}
                  alt={t.hero.mediaAlt}
                  width={1264}
                  height={848}
                  preload
                  quality={68}
                  sizes="(max-width: 768px) 92vw, 54vw"
                  className="hero__img"
                />
              </figure>
            </Link>
            <div className="plate-caption">
              <span className="mono-meta">{t.hero.captionLeft}</span>
              <span className="mono-meta">{t.altitudeLabel}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="statement__grid">
          <div className="statement__label">
            <span className="mono-meta">{t.statement.label}</span>
          </div>
          <div className="statement__content">
            <h2 className="statement__headline" data-split="lines">
              {t.statement.headline}
            </h2>
            <p className="statement__text" data-reveal="up">
              {t.statement.text}
            </p>
          </div>
        </div>
      </section>

      <section className="anatomy" data-basalt-band>
        <div className="anatomy__grid">
          <div className="anatomy__sticky">
            <div className="anatomy__header">
              <span className="mono-meta">{t.anatomy.eyebrow}</span>
              <h2 className="anatomy__title">{t.anatomy.title}</h2>
            </div>
            <CourtyardPlan locale={locale} />
          </div>

          <div className="anatomy__chapters">
            {t.anatomy.stages.map((stage) => (
              <article key={stage.code} className="chapter" data-chapter>
                <div className="chapter__meta">
                  <span className="chapter__code">{stage.code}</span>
                  <span className="mono-meta">{stage.ratio}</span>
                </div>
                <h3 className="chapter__name">{stage.name}</h3>
                <p className="chapter__sub">{stage.subtitle}</p>
                <p className="chapter__desc">{stage.description}</p>
                <p className="chapter__mat mono-meta">
                  {t.anatomy.materialPrefix} {stage.material}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="atlas" className="atlas">
        <div className="atlas__head">
          <h2 className="atlas__title" data-split="lines">
            {t.atlas.title}
          </h2>
          <p className="atlas__sub" data-reveal="up">
            {t.atlas.sub}
          </p>
        </div>

        <ul className="index" data-index>
          {t.chapters.map((ch, idx) => (
            <li key={ch.slug} className="index__item">
              <Link
                href={`${prefix}/yapi/${ch.slug}/`}
                className="index__link"
                data-preview={withBase(ch.cover.src)}
              >
                <span className="index__thumb-mobile">
                  <Image
                    src={withBase(ch.cover.src)}
                    alt=""
                    width={ch.cover.width}
                    height={ch.cover.height}
                    sizes="90vw"
                    className="index__thumb-img"
                  />
                </span>
                <span className="index__num mono-meta">0{idx + 1}</span>
                <span className="index__title-wrap">
                  <span className="index__title">{ch.title}</span>
                  <span className="index__gate mono-meta">{ch.gate}</span>
                </span>
                <span className="index__disc">{ch.discipline}</span>
                <span className="index__era mono-meta">{ch.era}</span>
                <span className="index__lane" aria-hidden="true" />
                <span className="index__arrow" aria-hidden="true">
                  {t.dir === 'rtl' ? '←' : '→'}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="preview" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" width={896} height={1200} />
        </div>
      </section>

      <section className="craft-band">
        <div className="craft-band__grid">
          <div className="craft-band__media">
            <Link
              href={`${prefix}/yapi/${craftPlate.slug}/`}
              className="craft-band__media-link"
              data-cursor={t.craft.cursorLabel}
              aria-label={t.craft.mediaAria}
            >
              <figure className="craft-band__figure" data-gl>
                <Image
                  src={withBase('/images/mermer-doseme.jpg')}
                  alt={t.craft.mediaAlt}
                  width={1264}
                  height={848}
                  loading="eager"
                  sizes="(max-width: 768px) 92vw, 42vw"
                  className="craft-band__img"
                />
              </figure>
            </Link>
            <div className="plate-caption">
              <span className="mono-meta">{t.craft.captionLeft}</span>
              <span className="mono-meta">{craftPlate.location}</span>
            </div>
          </div>

          <div className="craft-band__facts">
            <h2 className="craft-band__title" data-split="lines">
              {t.craft.title}
            </h2>
            <p className="craft-band__lead" data-reveal="up">
              {t.craft.lead}
            </p>

            <dl className="facts-grid">
              {t.craft.facts.map((item) => (
                <div key={item.label} className="facts-grid__item">
                  <dt className="facts-grid__val">{item.value}</dt>
                  <dd className="facts-grid__label">{item.label}</dd>
                </div>
              ))}
            </dl>

            <div className="craft-band__cta" data-reveal="up">
              <Link href={`${prefix}/yapi/${craftPlate.slug}/`} className="btn" data-fill>
                <span className="btn__fill" aria-hidden="true" />
                <span className="btn__label">{t.craft.cta}</span>
                <span className="btn__arrow" aria-hidden="true">
                  {t.dir === 'rtl' ? '←' : '→'}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
