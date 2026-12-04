import type { Locale } from '@/lib/seo';
import data from './places.json';

type Localized = Record<Locale, string>;
export type Place = {
  slug: string;
  name: Localized;
  address: string;
  kind: string;
  photo: string;
  source: string;
  tip: Localized;
  about: Localized;
  hours?: Localized;
  tickets?: Localized;
  visitUrl?: string;
  operator?: { name: string; url: string };
};

export const places: Place[] = data;

export function placePath(place: Place) {
  return `/visita/${place.slug}`;
}

export function placeMap(place: Place, directions = false) {
  const city = place.kind === 'x' ? 'Santo Domingo Este' : 'Santo Domingo';
  const query = encodeURIComponent(`${place.name.es}, ${place.address}, ${city}, República Dominicana`);
  return directions
    ? `https://www.google.com/maps/dir/?api=1&destination=${query}`
    : `https://www.google.com/maps/search/?api=1&query=${query}`;
}
