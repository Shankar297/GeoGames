export type Continent = 'World' | 'Africa' | 'Americas' | 'Asia' | 'Europe' | 'Oceania';

export type GameMechanic =
  | 'map-location'
  | 'capital-quiz'
  | 'flag-quiz'
  | 'subdivision-location'
  | 'feature-identification';

export interface CountryEntity {
  id: string;
  iso2: string;
  iso3: string;
  name: string;
  officialName: string;
  capital: string;
  continent: Continent;
  region: string;
  lat: number;
  lng: number;
  flag: string;
  languages: string[];
  areaKm2: number;
  population: number;
  aliases?: string[];
}

export interface SubdivisionEntity {
  id: string;
  name: string;
  capital: string;
  countryId: string;
  region?: string;
}

export interface PhysicalFeatureEntity {
  id: string;
  name: string;
  type: 'ocean' | 'sea' | 'river' | 'mountain' | 'volcano' | 'desert' | 'island';
  continent?: Continent;
  metadata?: Record<string, unknown>;
}

export interface GameDefinition {
  id: string;
  title: string;
  description?: string;
  category: string;
  region: Continent;
  mechanic: GameMechanic;
  questionCount: number;
  timeLimitSeconds?: number;
  targetEntities: string[]; // List of entity IDs
}
