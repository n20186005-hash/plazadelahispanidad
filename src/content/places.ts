import type { Locale } from '@/lib/seo';
import data from './places.json';

export type ManagementScope = 'operator' | 'publicSpace' | 'heritage' | 'restoration' | 'worship' | 'owner' | 'affiliation';

type Localized = Record<Locale, string>;
export type Place = {
  slug: string;
  name: Localized;
  address: string;
  kind: string;
  photo: string;
  gallery?: { url: string; caption: Localized }[];
  source: string;
  tip: Localized;
  tagline: Localized;
  intro: Localized;
  discovery: Localized;
  planningTip: Localized;
  about: Localized;
  approach: Localized;
  viewpoint: Localized;
  placeId?: string;
  hours?: Localized;
  tickets?: Localized;
  visitUrl?: string;
  operator: { name: string; url: string; scope: ManagementScope };
};

export const places: Place[] = data.map((place) => ({
  ...place,
  operator: { ...place.operator, scope: place.operator.scope as ManagementScope },
}));

export function placePath(place: Place) {
  return `/visita/${place.slug}`;
}

export function placeMap(place: Place, directions = false) {
  const city = place.kind === 'x' ? 'Santo Domingo Este' : 'Santo Domingo';
  const query = `${place.name.es}, ${place.address}, ${city}, República Dominicana`;
  const params = new URLSearchParams({ api: '1' });

  if (directions) {
    params.set('origin', 'Plaza de España, Santo Domingo, República Dominicana');
    params.set('destination', query);
    params.set('travelmode', ['p', 'x'].includes(place.kind) ? 'driving' : 'walking');
    if (place.placeId) params.set('destination_place_id', place.placeId);
    return `https://www.google.com/maps/dir/?${params}`;
  }

  params.set('query', query);
  if (place.placeId) params.set('query_place_id', place.placeId);
  return `https://www.google.com/maps/search/?${params}`;
}
