export const CITIES: readonly string[] = ['Paris', 'Cologne', 'Brussels', 'Amsterdam', 'Hamburg', 'Dusseldorf'];

export const DEFAULT_CITY = CITIES[0];

export const CITY_QUERY_PARAM = 'city';

export const AppRoute = {
  Main: '/',
  Login: '/login',
  Favorites: '/favorites',
  Offer: '/offer',
  NotFound: '/404',
  Unknown: '*',
} as const;

export function getCityUrl(city: string): string {
  return `${AppRoute.Main}?${CITY_QUERY_PARAM}=${encodeURIComponent(city)}`;
}

export const MapSettings = {
  DefaultCenter: [48.85661, 2.351499] as [number, number],
  DefaultZoom: 12,
} as const;

export const RatingSettings = {
  PercentageFactor: 20,
} as const;

export const ReviewSettings = {
  MinLength: 50,
  MaxLength: 300,
  Ratings: [5, 4, 3, 2, 1],
  MaxDisplayedCount: 10,
} as const;

export const ReviewDateSettings = {
  Locale: 'en-US',
  Month: 'long',
  Year: 'numeric',
  TimeZone: 'UTC',
} as const;

export const KeyboardKey = {
  Enter: 'Enter',
  Space: ' ',
  Escape: 'Escape',
} as const;

export const OfferSettings = {
  MaxNearbyOffers: 3,
  MaxGalleryImages: 6,
} as const;

export const FavoriteStatus = {
  Unfavorite: 0,
  Favorite: 1,
} as const;
