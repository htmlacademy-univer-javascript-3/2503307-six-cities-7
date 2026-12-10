export type OfferLocation = {
  latitude: number;
  longitude: number;
  zoom: number;
};

export type OfferType = 'apartment' | 'room' | 'house' | 'hotel';

export type Host = {
  name: string;
  avatarUrl: string;
  isPro: boolean;
};

export type Offer = {
  id: string;
  city: string;
  cityLocation: OfferLocation;
  location: OfferLocation;
  image: string;
  images: string[];
  price: number;
  title: string;
  type: OfferType;
  rating: number;
  bedrooms?: number;
  maxAdults?: number;
  description?: string;
  goods?: string[];
  host?: Host;
  isPremium: boolean;
  isFavorite: boolean;
};

export type ApiOffer = Omit<Offer, 'city' | 'cityLocation' | 'image' | 'images'> & {
  city: {
    name: string;
    location: OfferLocation;
  };
  previewImage?: string;
  images?: string[];
};
