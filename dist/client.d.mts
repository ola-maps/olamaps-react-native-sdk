import { O as OlaMapStyleName, a as LngLatBoundsTuple, L as LngLatTuple, a4 as LatLngInput, a3 as LatLng } from './traffic-DZrPLpLY.mjs';
export { A as AddressComponent, b as AddressValidationComponent, c as AddressValidationParams, d as AddressValidationResponse, e as AuthManager, f as AuthMode, g as AutocompleteParams, h as AutocompletePrediction, i as AutocompleteResponse, C as CacheConfig, D as DEFAULT_BASE_URL, j as DEFAULT_TOKEN_URL, k as DEFAULT_TRAFFIC_COLORS, l as DirectionsBasicParams, m as DirectionsParams, n as DirectionsResponse, o as DirectionsRoute, p as DistanceMatrixBasicParams, q as DistanceMatrixElement, r as DistanceMatrixParams, s as DistanceMatrixResponse, t as DistanceMatrixRow, E as ElevationApi, u as ElevationParams, v as ElevationPoint, w as ElevationResponse, F as FleetPlannerInputPayload, x as FleetPlannerLocation, y as FleetPlannerPackage, z as FleetPlannerParams, B as FleetPlannerResponse, G as FleetPlannerStrategy, H as FleetPlannerTimeOfDay, I as FleetPlannerVehicle, J as FleetPlannerVehicleAssignment, K as ForwardGeocodeParams, M as ForwardGeocodeResponse, N as GeocodeApi, P as GeocodedWaypoint, Q as GeocodingResult, R as GeofenceListParams, S as GeofenceListResponse, U as GeofenceMutationResponse, V as GeofencePayload, W as GeofenceRecord, X as GeofenceStatus, Y as GeofenceStatusParams, Z as GeofenceStatusResponse, _ as GeofenceType, $ as GeofencingApi, a0 as HttpClient, a1 as HttpMethod, a2 as HttpRequestOptions, a5 as LruTtlCache, a6 as MapStyleSummary, a7 as MatchedSubstring, a8 as MultiElevationParams, a9 as NearbySearchAdvancedPrediction, aa as NearbySearchAdvancedResponse, ab as NearbySearchParams, ac as NearbySearchPrediction, ad as NearbySearchRankBy, ae as NearbySearchResponse, af as NearestRoadResult, ag as NearestRoadsMode, ah as NearestRoadsParams, ai as NearestRoadsResponse, aj as OAuthCredentials, ak as OlaLanguage, al as OlaMapsClient, am as OlaMapsClientConfig, an as OlaMapsErrorEvent, ao as OlaMapsRequestEvent, ap as OlaMapsResponseEvent, aq as OptimizedRoute, ar as PlaceDetailsAdvancedResponse, as as PlaceDetailsAdvancedResult, at as PlaceDetailsParams, au as PlaceDetailsResponse, av as PlaceDetailsResult, aw as PlaceOpeningHours, ax as PlaceOpeningHoursPeriod, ay as PlacePhotoItem, az as PlacePhotoParams, aA as PlacePhotoResponse, aB as PlaceReview, aC as PlacesApi, aD as PlusCode, aE as PredictionTerm, aF as QueryParamValue, aG as RequestCacheOption, aH as RequestOptions, aI as ReverseGeocodeParams, aJ as ReverseGeocodeResponse, aK as RoadsApi, aL as RouteLeg, aM as RouteOptimizerParams, aN as RouteOptimizerResponse, aO as RouteOverview, aP as RoutePreference, aQ as RouteStep, aR as RoutingApi, aS as RoutingTravelMode, aT as SnapToRoadParams, aU as SnapToRoadResponse, aV as SnappedPoint, aW as SpeedLimitEntry, aX as SpeedLimitSnapStrategy, aY as SpeedLimitSnappedPoint, aZ as SpeedLimitsParams, a_ as SpeedLimitsResponse, a$ as StaticMapAutoParams, b0 as StaticMapBBoxParams, b1 as StaticMapCenterParams, b2 as StaticMapFormat, b3 as StaticMapOverlayOptions, b4 as StreetViewApi, b5 as StreetViewApiEnvelope, b6 as StreetViewCoverageParams, b7 as StreetViewCoveragePayload, b8 as StreetViewImageIdParams, b9 as StreetViewImageMetadata, ba as StreetViewMetadataParams, bb as StructuredFormatting, bc as TextSearchParams, bd as TextSearchPrediction, be as TextSearchResponse, bf as TilesApi, bg as Tileset3DResponse, bh as TrafficAdvisorySegment, T as TrafficColorPalette, bi as TrafficSegmentProperties, bj as TrafficSeverity, bk as Viewport, bl as decodeRouteTrafficToGeoJSON, bm as generateRequestId, bn as getCoordinatesBounds, bo as getPolylineBounds, bp as normalizePlaceId, bq as parseTravelAdvisory } from './traffic-DZrPLpLY.mjs';
import { Feature, LineString } from 'geojson';

declare class OlaMapsError extends Error {
    readonly cause?: unknown;
    constructor(message: string, cause?: unknown);
}

declare class OlaMapsApiError extends OlaMapsError {
    readonly status: number;
    readonly statusText?: string;
    readonly endpoint: string;
    readonly requestId?: string;
    readonly body?: unknown;

    readonly retryAfterMs?: number;
    constructor(options: {
        message: string;
        status: number;
        statusText?: string;
        endpoint: string;
        requestId?: string;
        body?: unknown;
        retryAfterMs?: number;
        cause?: unknown;
    });

    get isRateLimited(): boolean;

    get isAuthError(): boolean;
}

declare class OlaMapsAuthError extends OlaMapsError {
    readonly status?: number;
    constructor(message: string, options?: {
        status?: number;
        cause?: unknown;
    });
}

declare class OlaMapsNetworkError extends OlaMapsError {
    readonly isTimeout: boolean;
    constructor(message: string, options?: {
        isTimeout?: boolean;
        cause?: unknown;
    });
}

declare class OlaMapsValidationError extends OlaMapsError {
    constructor(message: string);
}

declare const OLA_MAP_STYLES: readonly ["default-light-lite", "default-light-standard", "default-ultra-light-standard", "default-light-full", "default-light-standard-hi", "default-light-standard-kn", "default-light-standard-mr", "default-light-standard-te", "default-light-standard-ta", "default-light-standard-ml", "default-light-standard-sa", "default-light-standard-ur", "default-light-standard-gu", "default-light-standard-or", "default-light-standard-bn", "default-light-standard-regional", "default-dark-lite", "default-dark-standard", "default-dark-full", "default-dark-standard-hi", "default-dark-standard-mr", "default-dark-standard-kn", "default-dark-standard-ta", "default-dark-standard-te", "default-dark-standard-ride-stat", "default-dark-standard-satellite", "default-earth-lite", "default-earth-standard", "default-earth-full", "eclipse-light-lite", "eclipse-light-standard", "eclipse-light-full", "eclipse-dark-lite", "eclipse-dark-standard", "eclipse-dark-full", "bolt-light", "bolt-dark", "vintage-light", "vintage-dark", "positron", "osm-bright", "osm-basic", "dark-matter", "fiord-color", "silver-osm"];

type OlaMapStylePreset = (typeof OLA_MAP_STYLES)[number];

declare const OLA_DEFAULT_STYLE: OlaMapStylePreset;

declare const OLA_3D_TILESET_PATH = "/tiles/vector/v1/3dtiles/tileset.json";

declare function isOlaDarkStyle(styleName: OlaMapStyleName | undefined): boolean;

declare function isOlaSatelliteStyle(styleName: OlaMapStyleName | undefined): boolean;

declare const EARTH_RADIUS_METERS = 6371008.8;

interface OlaMercatorCoordinate {
    x: number;
    y: number;

    z: number;
}

declare function lngLatToMercator(lngLat: LngLatTuple, altitudeMeters?: number): OlaMercatorCoordinate;

declare function mercatorToLngLat(coord: Pick<OlaMercatorCoordinate, 'x' | 'y'>): LngLatTuple;

declare function distanceMeters(a: LngLatTuple, b: LngLatTuple): number;

declare function destinationPoint(origin: LngLatTuple, meters: number, bearingDeg: number): LngLatTuple;

declare function circleRing(center: LngLatTuple, radiusMeters: number, steps?: number): LngLatTuple[];

declare function boundsToCorners(bounds: LngLatBoundsTuple): [topLeft: LngLatTuple, topRight: LngLatTuple, bottomRight: LngLatTuple, bottomLeft: LngLatTuple];

declare function boundsContain(bounds: LngLatBoundsTuple, point: LngLatTuple): boolean;

declare function formatLatLng(input: LatLngInput): string;

declare function formatPipeCoordinates(points: ReadonlyArray<LatLngInput> | string): string;

declare function toLngLatTuple(coord: LatLng): LngLatTuple;

declare function fromLngLatTuple(tuple: LngLatTuple): LatLng;

declare function decodePolyline(encoded: string, precision?: number): LatLng[];

declare function decodePolylineToLngLat(encoded: string, precision?: number): LngLatTuple[];

declare function decodePolylineToGeoJSON(encoded: string, properties?: Record<string, unknown>, precision?: number): Feature<LineString>;

export { EARTH_RADIUS_METERS, LatLng, LatLngInput, LngLatBoundsTuple, LngLatTuple, OLA_3D_TILESET_PATH, OLA_DEFAULT_STYLE, OLA_MAP_STYLES, OlaMapStyleName, OlaMapsApiError, OlaMapsAuthError, OlaMapsError, OlaMapsNetworkError, OlaMapsValidationError, boundsContain, boundsToCorners, circleRing, decodePolyline, decodePolylineToGeoJSON, decodePolylineToLngLat, destinationPoint, distanceMeters, formatLatLng, formatPipeCoordinates, fromLngLatTuple, isOlaDarkStyle, isOlaSatelliteStyle, lngLatToMercator, mercatorToLngLat, toLngLatTuple };
export type { OlaMapStylePreset, OlaMercatorCoordinate };
