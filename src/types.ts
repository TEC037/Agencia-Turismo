export type CategoryType = 'Cultura' | 'Naturaleza' | 'Esmeraldas' | 'Gastronomía' | 'Aventura' | 'Navideño';

export interface PlanItem {
  id: string;
  title: string;
  subtitle: string;
  category: CategoryType;
  duration: string;
  priceEstimate: string;
  departure: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  itinerary: {
    dayOrStep: string;
    title: string;
    activities: string[];
  }[];
  highlights: string[];
  inclusions: string[];
  locationCoords: [number, number]; // [lat, lng]
  locationName: string;
  featured?: boolean;
}

export interface RouteLocation {
  id: string;
  name: string;
  municipality: string;
  category: CategoryType;
  coords: [number, number];
  description: string;
  image: string;
  keyAttractions: string[];
  rntBadge?: string;
}

export interface BookingRequest {
  id: string;
  planId: string;
  planTitle: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  travelersCount: number;
  tentativeDate: string;
  departureCity: string;
  specialRequests?: string;
  status: 'pendiente' | 'confirmada' | 'en_revision';
  createdAt: string;
}

export interface MeilisearchStats {
  query: string;
  processingTimeMs: number;
  hitsCount: number;
  facetDistribution: Record<string, number>;
}

export interface UmamiEvent {
  id: string;
  type: string;
  url: string;
  timestamp: string;
  userAgent: string;
  country: string;
}

export interface PocketBaseCollectionStatus {
  planesCount: number;
  reservasCount: number;
  rutasCount: number;
  status: 'online' | 'syncing';
  lastSync: string;
  rntVerified: boolean;
}
