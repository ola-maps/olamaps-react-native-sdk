import React from 'react';
import { OlaMapsClient, OlaMapsClientConfig, LatLngInput, OlaLanguage, AutocompletePrediction, RoutingTravelMode, RouteOverview, RoutePreference, DirectionsResponse, DirectionsRoute, TrafficSegmentProperties, LngLatBoundsTuple, LatLng, ReverseGeocodeResponse, GeocodingResult } from './client.mjs';
import { Feature, LineString, FeatureCollection } from 'geojson';

type OlaMapsProviderProps = {
    client: OlaMapsClient;
    config?: never;
    children: React.ReactNode;
} | {
    config: OlaMapsClientConfig;
    client?: never;
    children: React.ReactNode;
};

declare const OlaMapsProvider: React.FC<OlaMapsProviderProps>;

declare function useOptionalOlaMapsClient(): OlaMapsClient | null;

declare function useOlaMapsClient(overrideClient?: OlaMapsClient): OlaMapsClient;

interface UseOlaAutocompleteOptions {
    client?: OlaMapsClient;

    initialQuery?: string;

    debounceMs?: number;

    minLength?: number;

    location?: LatLngInput;

    radius?: number;

    strictbounds?: boolean;

    language?: OlaLanguage;

    types?: string | ReadonlyArray<string>;

    enabled?: boolean;
}
interface UseOlaAutocompleteResult {
    query: string;
    setQuery: (nextQuery: string) => void;
    predictions: AutocompletePrediction[];
    loading: boolean;
    error: Error | null;
    clear: () => void;
    refetch: () => void;
}

declare function useOlaAutocomplete(options?: UseOlaAutocompleteOptions): UseOlaAutocompleteResult;

interface UseOlaDirectionsOptions {
    client?: OlaMapsClient;
    origin?: LatLngInput | null;
    destination?: LatLngInput | null;
    waypoints?: ReadonlyArray<LatLngInput> | string;
    mode?: RoutingTravelMode;
    alternatives?: boolean;
    steps?: boolean;
    overview?: RouteOverview;
    language?: OlaLanguage;

    trafficMetadata?: boolean;
    routePreference?: RoutePreference;

    basic?: boolean;

    enabled?: boolean;
}
interface UseOlaDirectionsResult {
    data: DirectionsResponse | null;

    route: DirectionsRoute | null;

    routeGeoJSON: Feature<LineString> | null;

    trafficGeoJSON: FeatureCollection<LineString, TrafficSegmentProperties> | null;

    bounds: LngLatBoundsTuple | null;
    loading: boolean;
    error: Error | null;
    refetch: () => void;
}

declare function useOlaDirections(options: UseOlaDirectionsOptions): UseOlaDirectionsResult;

interface UseOlaReverseGeocodeOptions {
    client?: OlaMapsClient;

    coordinate?: LatLng | null;
    language?: OlaLanguage;

    debounceMs?: number;

    enabled?: boolean;
}
interface UseOlaReverseGeocodeResult {
    data: ReverseGeocodeResponse | null;
    primaryResult: GeocodingResult | null;
    formattedAddress: string | null;
    loading: boolean;
    error: Error | null;
    refetch: () => void;
}

declare function useOlaReverseGeocode(options?: UseOlaReverseGeocodeOptions): UseOlaReverseGeocodeResult;

export { OlaMapsProvider, useOlaAutocomplete, useOlaDirections, useOlaMapsClient, useOlaReverseGeocode, useOptionalOlaMapsClient };
export type { OlaMapsProviderProps, UseOlaAutocompleteOptions, UseOlaAutocompleteResult, UseOlaDirectionsOptions, UseOlaDirectionsResult, UseOlaReverseGeocodeOptions, UseOlaReverseGeocodeResult };
