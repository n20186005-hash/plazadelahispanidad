import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { places, placePath } from '@/content/places';
import { placeLabels } from '@/content/place-labels';
import { LOCALES, buildAlternates, localeUrl, type Locale } from '@/lib/seo';
import PlacePage from '@/components/PlacePage';

type Props = { params: Promise<{ locale: Locale; place: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => places.map(({ slug }) => ({ locale, place: slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, place: slug } = await params;
  const place = places.find((entry) => entry.slug === slug);
  if (!place) return {};
  const city = place.kind === 'x' ? placeLabels[locale].east : placeLabels[locale].city;
  const title = `${place.name[locale]} | ${city}`;
  const description = place.about[locale];

  return {
    title,
    description,
    alternates: buildAlternates(locale, placePath(place)),
    openGraph: {
      title,
      description,
      url: localeUrl(locale, placePath(place)),
      images: [{ url: place.photo, alt: place.name[locale] }],
    },
  };
}

export default async function PlaceRoute({ params }: Props) {
  const { locale, place: slug } = await params;
  const place = places.find((entry) => entry.slug === slug);
  if (!place) notFound();
  setRequestLocale(locale);
  return <PlacePage locale={locale} place={place} />;
}
