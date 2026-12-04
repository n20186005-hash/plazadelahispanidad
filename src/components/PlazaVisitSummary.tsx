import { useTranslations } from 'next-intl';
import { placeLabels } from '@/content/place-labels';
import { TOPICS } from '@/content/topics';
import type { Locale } from '@/lib/seo';
import { SITE } from '@/lib/site';

export default function PlazaVisitSummary({ locale, showTransport }: { locale: Locale; showTransport: boolean }) {
  const t = placeLabels[locale];
  const basic = useTranslations('basicInfo');
  const reviews = useTranslations('reviews');
  const transport = useTranslations('transport');

  return (
    <section className="mb-10 rounded-xl border p-5" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
      <h2 className="font-display text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>{t.info} · {t.home}</h2>
      <dl className="space-y-3">
        <div><dt className="font-semibold">{t.address}</dt><dd>{basic('addressValue')}</dd></div>
        <div>
          <dt className="font-semibold">{t.operator}</dt>
          <dd><a className="underline" href={SITE.govCityUrl}>Ayuntamiento del Distrito Nacional (ADN)</a></dd>
        </div>
        <div>
          <dt className="font-semibold">{t.reviews}</dt>
          <dd><a className="underline" href={SITE.mapsShareUrl}>{reviews('snapshot')}</a></dd>
          <dd className="text-xs">{reviews('sourceNote')}</dd>
        </div>
        <div>
          <dt className="font-semibold">{t.directions}</dt>
          <dd className="flex flex-wrap gap-x-4 gap-y-1">
            <a className="underline" href={SITE.mapsShareUrl}>{t.map}</a>
            {showTransport && <a className="underline" href={`/${locale}/${TOPICS['como-llegar'].slug[locale]}`}>{transport('title')}</a>}
          </dd>
        </div>
      </dl>
    </section>
  );
}
