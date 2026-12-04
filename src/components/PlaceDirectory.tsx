import { placeLabels } from '@/content/place-labels';
import { places, placePath } from '@/content/places';
import type { Locale } from '@/lib/seo';

export default function PlaceDirectory({ locale }: { locale: Locale }) {
  const t = placeLabels[locale];
  const colonial = places.filter(({ kind }) => ['m', 'w', 'e', 'c'].includes(kind));
  const farther = places.filter((place) => !colonial.includes(place));

  const groups = [{ heading: t.colonial, entries: colonial }, { heading: t.farther, entries: farther }];

  return (
    <section id="places" className="mt-14">
      <h2 className="font-display text-2xl font-semibold" style={{ color: 'var(--text-primary)' }}>{t.directory}</h2>
      {groups.map(({ heading, entries }) => (
        <div key={heading} className="mt-6">
          <h3 className="mb-3 font-semibold" style={{ color: 'var(--text-primary)' }}>{heading}</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {entries.map((place) => (
              <li key={place.slug}>
                <a
                  href={`/${locale}${placePath(place)}`}
                  className="block rounded-xl border p-4 hover:shadow-md"
                  style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)', color: 'var(--accent)' }}
                >
                  {place.name[locale]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
