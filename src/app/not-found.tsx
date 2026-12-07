import Link from 'next/link';
import { NotFoundTitle } from '@/components/NotFoundTitle';

export default function NotFound() {
  return (
    <article className="not-found" data-polarity="basalt">
      <NotFoundTitle title="Kayıp Kapı (404) | ŞAM" />
      <div className="not-found__inner">
        <span className="mono-meta">404 / SUR DIŞI · OUTSIDE THE WALL · خارج السور</span>
        <h1 className="not-found__title">
          Kayıp Kapı: bu geçit tarihi sur hattının dışında kaldı.
        </h1>
        <p className="not-found__text">
          Aradığınız levha taşınmış veya henüz kayıt altına alınmamış olabilir. Ana avluya Türkçe, İngilizce veya Arapça olarak dönebilirsiniz.
        </p>
        <div className="not-found__actions">
          <Link href="/" className="btn btn--light" data-fill>
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label">Ana Avlu (TR)</span>
            <span className="btn__arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/en/" className="btn btn--light" data-fill>
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label">Courtyard (EN)</span>
            <span className="btn__arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/ar/" className="btn btn--light" data-fill>
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label">الفناء (AR)</span>
            <span className="btn__arrow" aria-hidden="true">←</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
