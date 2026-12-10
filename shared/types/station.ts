export type ConnectorType = "type2" | "ccs" | "chademo" | "domestic";

export interface StationFilters {
  searchQuery: string;
  lat: number;
  lng: number;
  distanceKm: number;
  minPowerKw: number | null;
  connectors: ConnectorType[];
  operationalOnly: boolean;
}

export interface StationConnectionDto {
  typeId: number | null;
  title: string;
  powerKw: number | null;
  quantity: number;
}

export interface ChargingStation {
  id: number;
  title: string;
  address: string;
  town: string;
  lat: number;
  lng: number;
  pointsCount: number;
  maxPowerKw: number | null;
  isOperational: boolean;
  statusTitle: string;
  connections: StationConnectionDto[];
}

export interface GeocodeSuggestion {
  label: string;
  city?: string;
  postcode?: string;
  lat: number;
  lng: number;
}

export interface GeocodeResult extends GeocodeSuggestion {
  city: string;
  postcode: string;
}
