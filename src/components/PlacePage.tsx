import { placeVisitCopy } from '@/content/place-visit-copy';
import PageLanguageLinks from './PageLanguageLinks';
import type { ReactNode } from 'react';
import { placeLabels } from '@/content/place-labels';
import { placeMap, placePath, places, type Place } from '@/content/places';
import { TOPICS } from '@/content/topics';
import { localeUrl, type Locale } from '@/lib/seo';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>{title}</h2>
      {children}
    </section>
  );
}

const linkClass = 'underline underline-offset-4';

const nextStops: Record<string, string> = {
  'museo-alcazar-de-colon': 'museo-de-las-atarazanas-reales',
  'museo-de-las-atarazanas-reales': 'museo-alcazar-de-colon',
  'museo-de-las-casas-reales': 'panteon-de-la-patria',
  'calle-las-damas': 'fortaleza-ozama',
  'capilla-de-los-remedios': 'museo-de-las-casas-reales',
  'panteon-de-la-patria': 'plaza-maria-de-toledo',
  'fortaleza-ozama': 'museo-infantil-trampolin',
  'basilica-catedral-primada-de-america': 'parque-colon',
  'parque-colon': 'calle-el-conde',
  'calle-el-conde': 'puerta-del-conde',
  'puerta-del-conde': 'malecon-de-santo-domingo',
  'ruinas-hospital-san-nicolas-de-bari': 'santuario-diocesano-nuestra-senora-de-la-altagracia-zona-colonial',
  'monasterio-de-san-francisco': 'ruinas-hospital-san-nicolas-de-bari',
  'catedral-castrense-santa-barbara': 'casa-de-duarte-museum',
  'casa-de-duarte-museum': 'puerta-del-conde',
  'museo-centro-cultural-taino-casa-del-cordon': 'museo-de-las-telecomunicaciones',
  'museo-de-la-familia-dominicana-del-siglo-xix-casa-del-tostado': 'basilica-catedral-primada-de-america',
  'museo-de-las-telecomunicaciones': 'museo-centro-cultural-taino-casa-del-cordon',
  'museo-infantil-trampolin': 'fortaleza-ozama',
  'museo-memorial-de-la-resistencia-dominicana': 'museo-de-historia-y-geografia',
  'museo-mundo-del-ambar': 'parque-colon',
  'parque-duarte': 'iglesia-convento-regina-angelorum',
  'plaza-maria-de-toledo': 'panteon-de-la-patria',
  'church-and-convent-of-las-mercedes-colonial-zone': 'calle-el-conde',
  'iglesia-convento-regina-angelorum': 'parque-duarte',
  'iglesia-y-hospital-de-san-lazaro-zona-colonial': 'puerta-del-conde',
  'santuario-diocesano-nuestra-senora-de-la-altagracia-zona-colonial': 'ruinas-hospital-san-nicolas-de-bari',
  'malecon-de-santo-domingo': 'puerta-del-conde',
  'museo-faro-a-colon': 'fortaleza-ozama',
  'museo-de-arte-moderno': 'museo-del-hombre-dominicano',
  'museo-del-hombre-dominicano': 'museo-historia-natural',
  'museo-historia-natural': 'museo-de-arte-moderno',
  'museo-de-historia-y-geografia': 'museo-de-arte-moderno',
};

export default function PlacePage({ locale, place }: { locale: Locale; place: Place }) {
  const t = placeLabels[locale];
  const visit = placeVisitCopy[locale];
  const kind = place.kind as keyof typeof t.kinds;
  const name = place.name[locale];
  const city = kind === 'x' ? t.east : t.city;
  const map = placeMap(place);
  const topic = `/${TOPICS['que-ver-cerca'].slug[locale]}`;
  const directory = `/${locale}${topic}#places`;
  const outdoors = kind === 'w' || kind === 'v' || kind === 'e';
  const area = kind === 'x' ? t.east : kind === 'v' ? 'Malecón' : kind === 'p' ? 'Plaza de la Cultura' : 'Ciudad Colonial';
  const lodging = visit.lodging[kind === 'v' || kind === 'p' || kind === 'x' ? kind : 'colonial'];
  const source = (label: string) => <a className={linkClass} href={place.source}>{label}</a>;
  const visitUrl = place.visitUrl || place.source;
  const visitLink = (label: string) => <a className={linkClass} href={visitUrl}>{label}</a>;
  const hours = place.hours?.[locale] || (outdoors ? t.openSpace : visitLink(t.hoursLink));
  const tickets = place.tickets?.[locale] || (outdoors ? t.noTicket : visitLink(t.ticketLink));
  const next = places.find(({ slug }) => slug === nextStops[place.slug]);
  const nextLink = next && <a className={linkClass} href={`/${locale}${placePath(next)}`}>{next.name[locale]}</a>;
  const faqItems = [
    ...t.questions.map((question, index) => ({
      question,
      answer: [place.approach[locale], place.tip[locale], hours, tickets, nextLink][index],
    })),
    { question: t.takePhoto, answer: place.viewpoint[locale] },
    { question: visit.shortVisit, answer: place.planningTip[locale] },
    { question: visit.stayQuestion, answer: lodging },
  ];
  const path = placePath(place);
  const pageUrl = localeUrl(locale, path);
  const slug = path.slice(1);
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      '@id': `${pageUrl}#place`,
      url: pageUrl,
      name,
      alternateName: place.name.es,
      description: place.about[locale],
      image: place.photo,
      address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: kind === 'x' ? 'Santo Domingo Este' : 'Santo Domingo', addressCountry: 'DO' },
      hasMap: map,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.home, item: localeUrl(locale) },
        { '@type': 'ListItem', position: 2, name: t.directory, item: localeUrl(locale, topic) },
        { '@type': 'ListItem', position: 3, name, item: pageUrl },
      ],
    },
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <nav aria-label={t.directory} className="mb-6 text-sm">
        <a className={linkClass} href={`/${locale}`}>{t.home}</a>
        <span className="mx-2">/</span>
        <a className={linkClass} href={directory}>{t.directory}</a>
      </nav>
      <PageLanguageLinks locale={locale} paths={{ es: slug, en: slug, zh: slug }} />
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>{name}</h1>
      <p className="text-lg">{place.tagline[locale]}</p>
      <p>{t.kinds[kind]} · {city}</p>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <span>{hours}</span>
        <a className={linkClass} href={map}>{t.map}</a>
        <a className={linkClass} href="#visitor-reviews">{visit.seeRatings}</a>
      </div>
      <figure className="mt-6">
        <img src={place.photo} alt={name} className="block w-full max-h-[480px] rounded-xl object-cover" fetchPriority="high" />
        <figcaption className="mt-2 text-xs">{source(t.photo)}</figcaption>
      </figure>
      <Section title={visit.explore}><p>{place.intro[locale]}</p></Section>
      <Section title={t.advice}><p>{place.planningTip[locale]}</p></Section>
      <Section title={visit.highlights}><p>{place.tip[locale]}</p></Section>
      <section className="mt-8 rounded-xl border p-5 sm:p-6" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
        <h2 className="font-display text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
          {t.placeAbout} {name}
        </h2>
        <p className="mb-2">
          <strong>{t.management[place.operator.scope]}</strong> · <a className={linkClass} href={place.operator.url}>{place.operator.name}</a>
        </p>
        <p>{place.about[locale]}</p>
      </section>
      <Section title={t.info}>
        <table className="w-full border-collapse text-left" style={{ background: 'var(--card-bg)' }}>
          <tbody>
            {[
              [visit.officialName, place.name.es],
              [visit.type, t.kinds[kind]],
              [visit.area, area],
              [t.address, `${place.address} · ${city}`],
              [t.management[place.operator.scope], <a className={linkClass} href={place.operator.url}>{place.operator.name}</a>],
            ].map(([label, value]) => (
              <tr key={String(label)} className="border-b" style={{ borderColor: 'var(--border-color)' }}>
                <th scope="row" className="p-3 align-top font-semibold">{label}</th>
                <td className="p-3">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
      <Section title={t.hours}>
        <p>{hours}</p>
        {place.hours && <p className="mt-2">{visitLink(t.hoursLink)}</p>}
      </Section>
      <Section title={visit.price}>
        <p>{tickets}</p>
        {place.tickets && <p className="mt-2">{visitLink(t.ticketLink)}</p>}
      </Section>
      <Section title={visit.access}>
        <p>{place.approach[locale]}</p>
        <p className="mt-2">{t.arrivals[kind]}</p>
      </Section>
      <Section title={t.feature}><p>{place.discovery[locale]}</p></Section>
      <Section title={t.route}>
        <ol className="list-decimal space-y-2 pl-6">
          <li>{place.approach[locale]}</li>
          <li>{place.tip[locale]}</li>
          {nextLink && <li>{t.routeNext} {nextLink}.</li>}
        </ol>
      </Section>
      <Section title={visit.notice}><p>{visit.guidance[kind]}</p></Section>
      <Section title={t.viewpoint}>
        <p>{place.viewpoint[locale]}</p>
        {place.gallery && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {place.gallery.map(({ url, caption }) => (
              <figure key={url}>
                <img src={url} alt={caption[locale]} className="block aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
                <figcaption className="mt-2 text-sm">{caption[locale]} · {source(t.photo)}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </Section>
      <Section title={visit.stay}><p>{lodging}</p></Section>
      <div id="visitor-reviews">
        <Section title={t.reviews}>
          <p className="mb-2">{visit.reviewTip}</p>
          <a className={linkClass} href={map}>{t.mapReviews}</a>
        </Section>
      </div>
      <Section title={t.directions}>
        <p>{place.address} · {city}</p>
        <a className={`${linkClass} mt-2 inline-block`} href={placeMap(place, true)}>{t.destination} {name} · Google Maps</a>
      </Section>
      <Section title={t.faq}>
        <div className="space-y-3">
          {faqItems.map(({ question, answer }) => (
            <details key={question} className="rounded-xl border p-4" style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' }}>
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <p className="mt-2">{answer}</p>
            </details>
          ))}
        </div>
      </Section>
      <Section title={t.nearby}><p>{nextLink} · <a className={linkClass} href={directory}>{t.directory}</a></p></Section>
    </article>
  );
}
