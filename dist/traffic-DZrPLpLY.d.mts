import { FeatureCollection, LineString } from 'geojson';

interface CacheConfig {
    enabled?: boolean;

    ttlMs?: number;

    maxEntries?: number;

    deduplicateInFlight?: boolean;
}

declare class LruTtlCache {
    private readonly store;
    private readonly maxEntries;
    private readonly defaultTtlMs;
    constructor(options?: {
        maxEntries?: number;
        defaultTtlMs?: number;
    });
    get<T>(key: string): {
        hit: true;
        value: T;
    } | {
        hit: false;
    };
    set<T>(key: string, value: T, ttlMs?: number): void;
    delete(key: string): void;
    clear(): void;
    get size(): number;
}

interface LatLng {
    lat: number;
    lng: number;
}

type LngLatTuple = [longitude: number, latitude: number];

type LngLatBoundsTuple = [
    west: number,
    south: number,
    east: number,
    north: number
];

type LatLngInput = LatLng | string;

type OlaLanguage = 'en' | 'hi' | 'kn' | 'te' | 'ta' | 'ml' | 'mr' | 'gu' | 'bn' | 'or' | 'sa' | 'ur';

type OlaMapStyleName = 'default-light-standard' | 'default-dark-standard' | 'default-light-standard-hi' | 'default-light-standard-mr' | 'default-light-standard-kn' | 'default-light-standard-te' | 'default-light-standard-ta' | 'default-light-standard-ml' | 'default-light-standard-sa' | 'default-light-standard-ur' | 'default-light-standard-gu' | 'default-light-standard-or' | 'default-light-standard-bn' | 'default-light-standard-regional' | 'default-light-lite' | 'default-light-full' | 'default-ultra-light-standard' | 'default-dark-lite' | 'default-dark-full' | 'default-dark-standard-hi' | 'default-dark-standard-mr' | 'default-dark-standard-kn' | 'default-dark-standard-ta' | 'default-dark-standard-te' | 'default-dark-standard-ride-stat' | 'default-dark-standard-satellite' | 'default-earth-lite' | 'default-earth-standard' | 'default-earth-full' | 'eclipse-light-lite' | 'eclipse-light-standard' | 'eclipse-light-full' | 'eclipse-dark-lite' | 'eclipse-dark-standard' | 'eclipse-dark-full' | 'bolt-light' | 'bolt-dark' | 'vintage-light' | 'vintage-dark' | 'positron' | 'osm-bright' | 'osm-basic' | 'dark-matter' | 'fiord-color' | 'silver-osm' | (string & {});

interface OAuthCredentials {
    clientId: string;
    clientSecret: string;

    scope?: string;

    tokenUrl?: string;

    timeoutMs?: number;
}

interface OlaMapsRequestEvent {
    method: string;
    path: string;
    attempt: number;
    requestId?: string;
    correlationId?: string;
}

interface OlaMapsResponseEvent {
    method: string;
    path: string;
    status: number;
    durationMs: number;
    cached: boolean;
    requestId?: string;
    correlationId?: string;
}

interface OlaMapsErrorEvent {
    method: string;
    path: string;
    durationMs: number;
    requestId?: string;
    correlationId?: string;
    error: unknown;
}

interface OlaMapsClientConfig {
    apiKey?: string;

    oauth?: OAuthCredentials;

    accessToken?: string | (() => string | Promise<string>);

    baseUrl?: string;

    allowInsecure?: boolean;

    timeoutMs?: number;

    maxRetries?: number;

    retryDelayMs?: number;

    maxRetryDelayMs?: number;

    defaultHeaders?: Record<string, string>;

    fetch?: typeof fetch;

    autoGenerateRequestId?: boolean;

    cache?: CacheConfig;

    onRequest?: (event: OlaMapsRequestEvent) => void;

    onResponse?: (event: OlaMapsResponseEvent) => void;

    onError?: (event: OlaMapsErrorEvent) => void;
}

type RequestCacheOption = boolean | {
    ttlMs?: number;
};

interface RequestOptions {
    requestId?: string;

    correlationId?: string;

    signal?: AbortSignal;

    headers?: Record<string, string>;

    timeoutMs?: number;

    cache?: RequestCacheOption;
}
interface Viewport {
    northeast: LatLng;
    southwest: LatLng;
}
interface PlusCode {
    compound_code?: string | null;
    global_code?: string | null;
}
interface AddressComponent {
    long_name: string;
    short_name: string;
    types: string[];
}

declare const DEFAULT_TOKEN_URL = "https://api.olamaps.io/auth/v1/token";
type AuthMode = 'api_key' | 'oauth' | 'bearer_token';

declare class AuthManager {
    private readonly apiKey?;
    private readonly oauth?;
    private readonly accessTokenProvider?;
    private readonly fetchFn;
    private readonly tokenTimeoutMs;
    private cachedToken?;
    private inFlightTokenPromise?;
    constructor(config: OlaMapsClientConfig, fetchFn: typeof fetch);
    getAuthMode(): AuthMode;
    getApiKey(): string | undefined;

    hasStableIdentity(): boolean;

    clearTokenCache(): void;

    getAccessToken(forceRefresh?: boolean, signal?: AbortSignal): Promise<string>;

    applyAuth(url: {
        searchParams: {
            set(name: string, value: string): void;
        };
    }, headers: Record<string, string>, forceRefresh?: boolean, signal?: AbortSignal): Promise<void>;
    private fetchOAuthToken;
    private readTokenResponse;
}

declare const DEFAULT_BASE_URL = "https://api.olamaps.io";
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type QueryParamValue = string | number | boolean | undefined | null | ReadonlyArray<string | number | boolean>;
interface HttpRequestOptions {
    method: HttpMethod;
    path: string;
    query?: Record<string, QueryParamValue>;
    body?: unknown;
    formData?: FormData;
    responseType?: 'json' | 'arraybuffer';
    requestOptions?: RequestOptions;
}

declare function generateRequestId(): string;

declare class HttpClient {
    readonly baseUrl: string;
    readonly auth: AuthManager;
    private readonly timeoutMs;
    private readonly maxRetries;
    private readonly retryDelayMs;
    private readonly maxRetryDelayMs;
    private readonly defaultHeaders;
    private readonly fetchFn;
    private readonly autoGenerateRequestId;
    private readonly cacheEnabledByDefault;
    private readonly deduplicateInFlight;
    private readonly cache;
    private readonly inFlight;
    private cacheGeneration;
    private readonly onRequest?;
    private readonly onResponse?;
    private readonly onError?;
    constructor(config: OlaMapsClientConfig);

    clearCache(): void;

    buildUrl(path: string, query?: Record<string, QueryParamValue>, includeApiKey?: boolean): string;
    request<T>(options: HttpRequestOptions): Promise<T>;
    private executeRequest;

    private readBody;

    private backoffMs;
    private parseErrorBody;
}

interface ElevationParams {
    location: LatLngInput;
}
interface MultiElevationParams {
    locations: ReadonlyArray<LatLngInput>;
}
interface ElevationPoint {
    elevation: number;
    location: LatLng;
}
interface ElevationResponse {
    results: ElevationPoint[];
    info_messages?: string[];
    error_message?: string;
    status: string;
}

declare class ElevationApi {
    private readonly http;
    constructor(http: HttpClient);

    getElevation(params: ElevationParams, options?: RequestOptions): Promise<ElevationResponse>;

    getMultiElevation(params: MultiElevationParams, options?: RequestOptions): Promise<ElevationResponse>;
}

interface ForwardGeocodeParams {
    address: string;
    language?: OlaLanguage;
}
interface GeocodingResult {
    formatted_address: string;
    types: string[];
    name?: string | null;
    geometry: {
        viewport?: Viewport;
        location: LatLng;
        location_type?: string;
    };
    address_components: AddressComponent[];
    plus_code?: PlusCode;
    place_id: string;
    layer?: string[];
}
interface ForwardGeocodeResponse {
    geocodingResults: GeocodingResult[];
    status: 'ok' | 'zero_results' | 'bad_request' | string;
    request_id?: string | null;
}
interface ReverseGeocodeParams {
    latlng: LatLngInput;
    language?: OlaLanguage;
}
interface ReverseGeocodeResponse {
    results: GeocodingResult[];
    plus_code?: PlusCode;
    info_messages?: string[];
    error_message?: string;
    status: string;
}

declare class GeocodeApi {
    private readonly http;
    constructor(http: HttpClient);

    forward(params: ForwardGeocodeParams, options?: RequestOptions): Promise<ForwardGeocodeResponse>;

    reverse(params: ReverseGeocodeParams, options?: RequestOptions): Promise<ReverseGeocodeResponse>;
}

type GeofenceType = 'circle' | 'polygon';
type GeofenceStatus = 'active' | 'inactive';
interface GeofencePayload {
    name: string;
    type: GeofenceType;

    radius?: number;

    coordinates: Array<[number, number]>;
    status?: GeofenceStatus;
    projectId: string;
}
interface GeofenceMutationResponse {
    geofenceId: string;
    status: string;
    message: string;
}
interface GeofenceRecord {
    geofenceId: string;
    name: string;
    type: GeofenceType;
    coordinates: Array<[number, number]>;
    radius?: number;
    status: GeofenceStatus;
    projectId: string;
}
interface GeofenceListParams {
    projectId: string;
    page: number;
    size: number;
}
interface GeofenceListResponse {
    page: number;
    size: number;
    total: number;
    geofences: GeofenceRecord[];
}
interface GeofenceStatusParams {
    geofenceId: string;
    coordinates: LatLngInput;
}
interface GeofenceStatusResponse {
    geofenceId: string;
    isInside: boolean;
    message: string;
}

declare class GeofencingApi {
    private readonly http;
    constructor(http: HttpClient);

    create(payload: GeofencePayload, options?: RequestOptions): Promise<GeofenceMutationResponse>;

    update(id: string, payload: GeofencePayload, options?: RequestOptions): Promise<GeofenceMutationResponse>;

    get(id: string, options?: RequestOptions): Promise<GeofenceRecord>;

    delete(id: string, options?: RequestOptions): Promise<GeofenceMutationResponse>;

    list(params: GeofenceListParams, options?: RequestOptions): Promise<GeofenceListResponse>;

    status(params: GeofenceStatusParams, options?: RequestOptions): Promise<GeofenceStatusResponse>;
}

interface MatchedSubstring {
    offset: number;
    length: number;
}
interface PredictionTerm {
    offset: number;
    value: string;
}
interface StructuredFormatting {
    main_text: string;
    main_text_matched_substrings?: MatchedSubstring[];
    secondary_text?: string;
    secondary_text_matched_substrings?: MatchedSubstring[];
}
interface AutocompleteParams {
    input: string;
    location?: LatLngInput;

    radius?: number;

    strictbounds?: boolean;
    language?: OlaLanguage;

    types?: string | ReadonlyArray<string>;
}
interface AutocompletePrediction {
    reference: string;
    types: string[];
    matched_substrings: MatchedSubstring[];
    distance_meters?: number;
    terms: PredictionTerm[];
    structured_formatting: StructuredFormatting;
    description: string;
    geometry?: {
        location: LatLng;
    };
    place_id: string;
}
interface AutocompleteResponse {
    predictions: AutocompletePrediction[];
    info_messages?: string[];
    error_message?: string;
    status: string;
}
interface PlaceDetailsParams {
    placeId: string;
    language?: OlaLanguage;
}
interface PlaceOpeningHoursPeriod {
    open?: {
        day: number;
        time: string;
    };
    close?: {
        day: number;
        time: string;
    };
}
interface PlaceOpeningHours {
    open_now?: boolean;
    periods?: PlaceOpeningHoursPeriod[];
    weekday_text?: string[];
}
interface PlaceReview {
    author_name: string;
    author_url?: string;
    language?: string;
    profile_photo_url?: string;
    rating: number;
    relative_time_description?: string;
    text: string;
    time: number;
}
interface PlaceDetailsResult {
    address_components?: AddressComponent[];
    formatted_address?: string;
    geometry?: {
        location: LatLng;
        viewport?: Viewport;
    };
    place_id: string;
    reference?: string;
    business_status?: string;
    formatted_phone_number?: string;
    international_phone_number?: string;
    icon?: string;
    icon_background_color?: string;
    icon_mask_base_uri?: string;
    name?: string;
    opening_hours?: PlaceOpeningHours;
    plus_code?: PlusCode;
    rating?: number;
    reviews?: PlaceReview[];
    types?: string[];
    layer?: string[];
    url?: string;
    user_ratings_total?: number;
    utc_offset?: number;
    vicinity?: string;
    website?: string;
    price_level?: string | number;
    photos?: Array<Record<string, unknown>>;
    adr_address?: string;
}
interface PlaceDetailsResponse {
    html_attributions?: string[];
    result?: PlaceDetailsResult;
    info_messages?: string[];
    error_message?: string;
    status: string;
}
interface PlaceDetailsAdvancedResult extends PlaceDetailsResult {
    amenities_available?: string[];
    wheelchair_accessibility?: boolean | string;
    parking_available?: boolean | string;
    is_landmark?: boolean | string;
    landmark_type?: string;
    payment_mode?: string;
    popular_items?: string[];
    language_spoken?: string;
}
interface PlaceDetailsAdvancedResponse {
    html_attributions?: string[];
    result?: PlaceDetailsAdvancedResult;
    info_messages?: string[];
    error_message?: string;
    status: string;
}
type NearbySearchRankBy = 'popular' | 'distance';
interface NearbySearchParams {
    location: LatLngInput;

    types?: string | ReadonlyArray<string>;
    language?: OlaLanguage;

    radius?: number;
    withCentroid?: boolean;
    rankBy?: NearbySearchRankBy;
    limit?: number;
}
interface NearbySearchPrediction {
    description: string;
    matched_substrings?: MatchedSubstring[];
    place_id: string;
    reference?: string;
    structured_formatting?: StructuredFormatting;
    terms?: PredictionTerm[];
    types?: string[];
    layer?: string[];
    distance_meters?: number;
    geometry?: {
        location: LatLng;
    };
}
interface NearbySearchResponse {
    predictions: NearbySearchPrediction[];
    info_messages?: string[];
    error_message?: string;
    status: string;
}
interface NearbySearchAdvancedPrediction extends NearbySearchPrediction {
    opening_hours?: PlaceOpeningHours;
    business_status?: string;
    url?: string;
    formatted_phone_number?: string;
    international_phone_number?: string;
    website?: string;
    photos?: string[];
    rating?: number;
    amenities_available?: string[];
    wheelchair_accessibility?: string | boolean;
    parking_available?: string | boolean;
    is_landmark?: string | boolean;
    landmark_type?: string;
    payment_mode?: string;
    popular_items?: string[];
    language_spoken?: string;
}
interface NearbySearchAdvancedResponse {
    predictions: NearbySearchAdvancedPrediction[];
    info_messages?: string[];
    error_message?: string;
    status: string;
}
interface TextSearchParams {
    input: string;
    location?: LatLngInput;

    radius?: number;
    types?: string | ReadonlyArray<string>;

    size?: number;
}
interface TextSearchPrediction {
    formatted_address: string;
    geometry: {
        location: LatLng;
    };
    place_id: string;
    name: string;
    types: string[];
}
interface TextSearchResponse {
    predictions: TextSearchPrediction[];
    info_messages?: string[];
    error_message?: string;
    status: string;
}
interface AddressValidationParams {
    address: string;
}
interface AddressValidationComponent {
    componentName?: string;
    componentType?: string;
    componentStatus?: string;
    componentDetails?: string;
}
interface AddressValidationResponse {
    result?: {
        validated: boolean;
        validated_address: string;
        address_components?: {
            house_number?: AddressValidationComponent;
            premise?: AddressValidationComponent;
            street?: AddressValidationComponent;
            locality?: AddressValidationComponent;
            borough?: AddressValidationComponent;
            region?: AddressValidationComponent;
            postal_code?: AddressValidationComponent;
            country?: AddressValidationComponent;
        };
    };
    status: string;
    info_messages?: string[];
    error_message?: string;
}
interface PlacePhotoParams {
    photoReference: string;
}
interface PlacePhotoItem {
    height: number;
    width: number;
    angle?: number;
    photo_reference: string;
    photoUri: string;
}
interface PlacePhotoResponse {
    photos: PlacePhotoItem[];
}

declare function normalizePlaceId(placeId: string): string;

declare class PlacesApi {
    private readonly http;
    constructor(http: HttpClient);

    autocomplete(params: AutocompleteParams, options?: RequestOptions): Promise<AutocompleteResponse>;

    details(params: PlaceDetailsParams, options?: RequestOptions): Promise<PlaceDetailsResponse>;

    advancedDetails(params: PlaceDetailsParams, options?: RequestOptions): Promise<PlaceDetailsAdvancedResponse>;

    nearbySearch(params: NearbySearchParams, options?: RequestOptions): Promise<NearbySearchResponse>;

    advancedNearbySearch(params: NearbySearchParams, options?: RequestOptions): Promise<NearbySearchAdvancedResponse>;

    textSearch(params: TextSearchParams, options?: RequestOptions): Promise<TextSearchResponse>;

    addressValidation(params: AddressValidationParams, options?: RequestOptions): Promise<AddressValidationResponse>;

    photo(params: PlacePhotoParams, options?: RequestOptions): Promise<PlacePhotoResponse>;
}

type NearestRoadsMode = 'DRIVING' | 'WALKING' | 'BICYCLING' | 'TRANSIT';
type SpeedLimitSnapStrategy = 'snaptoroad' | 'nearestroad';
interface SnapToRoadParams {
    points: ReadonlyArray<LatLngInput> | string;

    enhancePath?: boolean;
}
interface SnappedPoint {
    location: LatLng;
    original_index?: number;
    snapped_type?: string;
}
interface SnapToRoadResponse {
    status: string;
    snapped_points: SnappedPoint[];
}
interface NearestRoadsParams {
    points: ReadonlyArray<LatLngInput> | string;

    mode?: NearestRoadsMode;

    radius?: number;
}
interface NearestRoadResult {
    lat: number;
    lng: number;
    distance: number;

    original_index: string | number;
    snap_type?: string;
    status: 'SUCCESS' | 'FAILURE' | string;
}
interface NearestRoadsResponse {
    status: 'SUCCESS' | 'PARTIAL' | string;
    results: NearestRoadResult[];
}
interface SpeedLimitsParams {
    points: ReadonlyArray<LatLngInput> | string;

    snapStrategy?: SpeedLimitSnapStrategy;
}
interface SpeedLimitSnappedPoint {
    location: {
        latitude: number;
        longitude: number;
    };
    original_index: number;
}

interface SpeedLimitEntry {
    original_index?: number;
    speed_limit?: number;
    [key: string]: unknown;
}
interface SpeedLimitsResponse {
    status: 'SUCCESS' | 'PARTIAL' | string;
    snapped_points: SpeedLimitSnappedPoint[];
    speed_limits: SpeedLimitEntry[];
}

declare class RoadsApi {
    private readonly http;
    constructor(http: HttpClient);

    snapToRoad(params: SnapToRoadParams, options?: RequestOptions): Promise<SnapToRoadResponse>;

    nearestRoads(params: NearestRoadsParams, options?: RequestOptions): Promise<NearestRoadsResponse>;

    speedLimits(params: SpeedLimitsParams, options?: RequestOptions): Promise<SpeedLimitsResponse>;
}

type RoutingTravelMode = 'driving' | 'walking' | 'bike' | 'auto';
type RouteOverview = 'full' | 'simplified' | 'false';
type RoutePreference = 'fastest' | 'shortest';
type FleetPlannerStrategy = 'optimal' | 'fair';
interface DirectionsParams {
    origin: LatLngInput;
    destination: LatLngInput;

    waypoints?: ReadonlyArray<LatLngInput> | string;
    mode?: RoutingTravelMode;
    alternatives?: boolean;
    steps?: boolean;
    overview?: RouteOverview;
    language?: OlaLanguage;

    trafficMetadata?: boolean;
    routePreference?: RoutePreference;
}
type DirectionsBasicParams = Omit<DirectionsParams, 'mode' | 'trafficMetadata'>;
interface GeocodedWaypoint {
    geocoder_status: string;
    place_id: string;
    types: string[];
}
interface RouteStep {
    distance: number;
    readable_distance: string;
    duration: number;
    readable_duration: string;
    instructions: string;
    maneuver: string;
    bearing_before: number;
    bearing_after: number;
    start_location: LatLng;
    end_location: LatLng;
}
interface RouteLeg {
    distance: number;
    readable_distance: string;
    duration: number;
    readable_duration: string;
    start_address: string;
    end_address: string;
    start_location: LatLng;
    end_location: LatLng;
    steps?: RouteStep[];
}
interface DirectionsRoute {
    legs: RouteLeg[];
    summary: string;
    warnings: string[];
    overview_polyline: string;
    travel_advisory?: string;
    bounds?: string | Record<string, unknown>;
    copyrights?: string;
}
interface DirectionsResponse {
    geocoded_waypoints?: GeocodedWaypoint[];
    routes: DirectionsRoute[];
    status: string;
    source_from?: string;
}

interface DistanceMatrixParams {
    origins: ReadonlyArray<LatLngInput> | string;
    destinations: ReadonlyArray<LatLngInput> | string;
    mode?: RoutingTravelMode;
    routePreference?: RoutePreference;
}
type DistanceMatrixBasicParams = Omit<DistanceMatrixParams, 'mode'>;
interface DistanceMatrixElement {
    duration?: number;
    distance?: number;
    polyline?: string;
    status: string;
}
interface DistanceMatrixRow {
    elements: DistanceMatrixElement[];
}
interface DistanceMatrixResponse {
    rows: DistanceMatrixRow[];
    status: string;
}
interface RouteOptimizerParams {
    locations: ReadonlyArray<LatLngInput> | string;
    source?: 'first' | 'any';
    destination?: 'last' | 'any';
    roundTrip?: boolean;
    mode?: RoutingTravelMode;
    steps?: boolean;
    overview?: RouteOverview;
    language?: OlaLanguage;
    trafficMetadata?: boolean;
    routePreference?: RoutePreference;
}
interface OptimizedRoute extends DirectionsRoute {
    waypoint_order?: number[];
}
interface RouteOptimizerResponse {
    routes: OptimizedRoute[];
    status: string;
    source_from?: string;
}
interface FleetPlannerLocation {
    lat: number;
    lng: number;
}
interface FleetPlannerTimeOfDay {
    hour: number;
    minutes: number;
}

interface FleetPlannerPackage {
    id: string;
    weightInGrams: number;
    loadingLocation: FleetPlannerLocation;
    loadingTimeInMinutes: number;
    unloadingLocation?: FleetPlannerLocation;
    unloadingTimeInMinutes?: number;
    [key: string]: unknown;
}

interface FleetPlannerVehicle {
    id: string;
    capacityInKG: number;
    startTime?: FleetPlannerTimeOfDay;
    endTime?: FleetPlannerTimeOfDay;
    startLocation?: FleetPlannerLocation;
    [key: string]: unknown;
}
interface FleetPlannerInputPayload {
    packages: FleetPlannerPackage[];
    vehicles: FleetPlannerVehicle[];
    globalStartLocation?: FleetPlannerLocation;
    [key: string]: unknown;
}

interface FleetPlannerFilePart {
    uri: string;
    name?: string;
    type?: string;
}
interface FleetPlannerParams {
    strategy: FleetPlannerStrategy;
    routePreference?: RoutePreference;

    input: FleetPlannerInputPayload | Blob | FormData | FleetPlannerFilePart;

    fileName?: string;
}
interface FleetPlannerVehicleAssignment {
    vehicle: {
        id: string;
        original_capacity_in_KG: number;
        remaining_capacity_after_assignment_in_KG: number;
        on_duty: boolean;
        distance_travelled_in_Meters: number;
    };
    route: {
        legs: RouteLeg[];
        overview_polyline: string;
    };
}
interface FleetPlannerResponse {
    vehicles: FleetPlannerVehicleAssignment[];

    spill_package_ids?: string[];
    total_distance_travelled_in_KMs: number;
}

declare class RoutingApi {
    private readonly http;
    constructor(http: HttpClient);

    directions(params: DirectionsParams, options?: RequestOptions): Promise<DirectionsResponse>;

    directionsBasic(params: DirectionsBasicParams, options?: RequestOptions): Promise<DirectionsResponse>;

    distanceMatrix(params: DistanceMatrixParams, options?: RequestOptions): Promise<DistanceMatrixResponse>;

    distanceMatrixBasic(params: DistanceMatrixBasicParams, options?: RequestOptions): Promise<DistanceMatrixResponse>;

    routeOptimizer(params: RouteOptimizerParams, options?: RequestOptions): Promise<RouteOptimizerResponse>;

    fleetPlanner(params: FleetPlannerParams, options?: RequestOptions): Promise<FleetPlannerResponse>;
}

interface StreetViewCoverageParams {
    xMin: number;
    yMin: number;
    xMax: number;
    yMax: number;
}
interface StreetViewImageIdParams {
    lat: number;
    lon: number;

    radius?: number;
}
interface StreetViewMetadataParams {
    imageId: string;
}
interface StreetViewApiEnvelope<TPayload = Record<string, unknown>> {
    httpStatus?: number;

    httpsStatus?: number;
    message?: string;
    payload?: TPayload;
    status?: string;
    success?: boolean;
    url?: string;
}
interface StreetViewCoveragePayload {
    ways?: Array<{
        way_id: number;
        line_geometry: {
            type: string;
            geometry: {
                type: string;
                coordinates: number[][];
            };
        };
    }>;
    [key: string]: unknown;
}
interface StreetViewImageMetadata {
    imageId?: string;
    lat?: number;
    lon?: number;
    bearing?: number;
    imageUrl?: string;

    links?: Array<string | {
        imageId?: string;
        bearing?: number;
        [key: string]: unknown;
    }>;
    [key: string]: unknown;
}

declare class StreetViewApi {
    private readonly http;
    constructor(http: HttpClient);

    getCoverage(params: StreetViewCoverageParams, options?: RequestOptions): Promise<StreetViewApiEnvelope<StreetViewCoveragePayload>>;

    getImageId(params: StreetViewImageIdParams, options?: RequestOptions): Promise<StreetViewApiEnvelope<string>>;

    getMetadata(params: StreetViewMetadataParams, options?: RequestOptions): Promise<StreetViewApiEnvelope<StreetViewImageMetadata>>;
}

type StaticMapFormat = 'png' | 'jpg';
interface MapStyleSummary {
    version: number;
    name: string;
    id: string;
    url: string;
}
interface StaticMapOverlayOptions {
    markers?: ReadonlyArray<string>;

    path?: string;
}
interface StaticMapCenterParams extends StaticMapOverlayOptions {
    styleName: OlaMapStyleName;
    lon: number;
    lat: number;

    zoom: number;

    width: number;

    height: number;
    format?: StaticMapFormat;
}
interface StaticMapBBoxParams extends StaticMapOverlayOptions {
    styleName: OlaMapStyleName;
    minx: number;
    miny: number;
    maxx: number;
    maxy: number;

    width: number;

    height: number;
    format?: StaticMapFormat;
}
interface StaticMapAutoParams extends StaticMapOverlayOptions {
    styleName: OlaMapStyleName;

    width: number;

    height: number;
    format?: StaticMapFormat;
}
interface Tileset3DResponse {
    asset: {
        version: string;
        [key: string]: unknown;
    };
    geometricError: number;
    root: {
        boundingVolume: {
            region?: number[];
            box?: number[];
            sphere?: number[];
        };
        geometricError: number;
        refine?: string;
        content?: {
            uri: string;
        };
        children?: Array<Record<string, unknown>>;
    };
}

declare class TilesApi {
    private readonly http;
    constructor(http: HttpClient);

    getStyleUrl(styleName: OlaMapStyleName, includeApiKey?: boolean): string;

    get3DTilesetUrl(includeApiKey?: boolean): string;

    getStyles(options?: RequestOptions): Promise<MapStyleSummary[]>;

    get3DTileset(options?: RequestOptions): Promise<Tileset3DResponse>;

    getStaticMapByCenterUrl(params: StaticMapCenterParams, includeApiKey?: boolean): string;

    getStaticMapByCenter(params: StaticMapCenterParams, options?: RequestOptions): Promise<ArrayBuffer>;

    getStaticMapByBBoxUrl(params: StaticMapBBoxParams, includeApiKey?: boolean): string;

    getStaticMapByBBox(params: StaticMapBBoxParams, options?: RequestOptions): Promise<ArrayBuffer>;

    getStaticMapAutoUrl(params: StaticMapAutoParams, includeApiKey?: boolean): string;

    getStaticMapAuto(params: StaticMapAutoParams, options?: RequestOptions): Promise<ArrayBuffer>;
}

declare class OlaMapsClient {
    readonly http: HttpClient;
    readonly routing: RoutingApi;
    readonly roads: RoadsApi;
    readonly places: PlacesApi;
    readonly geocode: GeocodeApi;
    readonly geofencing: GeofencingApi;
    readonly elevation: ElevationApi;
    readonly tiles: TilesApi;
    readonly streetView: StreetViewApi;
    constructor(config: OlaMapsClientConfig);

    clearAuthCache(): void;

    clearCache(): void;
}

type TrafficSeverity = 'low' | 'moderate' | 'heavy' | 'jam' | 'unknown';
interface TrafficAdvisorySegment {
    startIndex: number;
    endIndex: number;
    congestionValue: number;
    severity: TrafficSeverity;
}
interface TrafficColorPalette {
    low: string;
    moderate: string;
    heavy: string;
    jam: string;
    unknown: string;
    default: string;
}
declare const DEFAULT_TRAFFIC_COLORS: TrafficColorPalette;
interface TrafficSegmentProperties {
    startIndex: number;
    endIndex: number;
    congestionValue?: number;
    severity: TrafficSeverity;
    color: string;
}

declare function parseTravelAdvisory(travelAdvisory?: string | null): TrafficAdvisorySegment[];

declare function decodeRouteTrafficToGeoJSON(overviewPolyline: string, travelAdvisory?: string | null, options?: {
    colors?: Partial<TrafficColorPalette>;
    precision?: number;
}): FeatureCollection<LineString, TrafficSegmentProperties>;

declare function getCoordinatesBounds(coordinates: ReadonlyArray<LngLatTuple>): LngLatBoundsTuple | null;

declare function getPolylineBounds(encodedPolyline: string, precision?: number): LngLatBoundsTuple | null;

export { GeofencingApi as $, DEFAULT_BASE_URL as D, ElevationApi as E, GeocodeApi as N, HttpClient as a0, LruTtlCache as a5, PlacesApi as aC, RoadsApi as aK, RoutingApi as aR, OlaMapsClient as al, StreetViewApi as b4, TilesApi as bf, decodeRouteTrafficToGeoJSON as bl, generateRequestId as bm, getCoordinatesBounds as bn, getPolylineBounds as bo, normalizePlaceId as bp, parseTravelAdvisory as bq, AuthManager as e, DEFAULT_TOKEN_URL as j, DEFAULT_TRAFFIC_COLORS as k };
export type { AddressComponent as A, FleetPlannerResponse as B, CacheConfig as C, FleetPlannerInputPayload as F, FleetPlannerStrategy as G, FleetPlannerTimeOfDay as H, FleetPlannerVehicle as I, FleetPlannerVehicleAssignment as J, ForwardGeocodeParams as K, LngLatTuple as L, ForwardGeocodeResponse as M, OlaMapStyleName as O, GeocodedWaypoint as P, GeocodingResult as Q, GeofenceListParams as R, GeofenceListResponse as S, TrafficColorPalette as T, GeofenceMutationResponse as U, GeofencePayload as V, GeofenceRecord as W, GeofenceStatus as X, GeofenceStatusParams as Y, GeofenceStatusResponse as Z, GeofenceType as _, LngLatBoundsTuple as a, StaticMapAutoParams as a$, HttpMethod as a1, HttpRequestOptions as a2, LatLng as a3, LatLngInput as a4, MapStyleSummary as a6, MatchedSubstring as a7, MultiElevationParams as a8, NearbySearchAdvancedPrediction as a9, PlacePhotoResponse as aA, PlaceReview as aB, PlusCode as aD, PredictionTerm as aE, QueryParamValue as aF, RequestCacheOption as aG, RequestOptions as aH, ReverseGeocodeParams as aI, ReverseGeocodeResponse as aJ, RouteLeg as aL, RouteOptimizerParams as aM, RouteOptimizerResponse as aN, RouteOverview as aO, RoutePreference as aP, RouteStep as aQ, RoutingTravelMode as aS, SnapToRoadParams as aT, SnapToRoadResponse as aU, SnappedPoint as aV, SpeedLimitEntry as aW, SpeedLimitSnapStrategy as aX, SpeedLimitSnappedPoint as aY, SpeedLimitsParams as aZ, SpeedLimitsResponse as a_, NearbySearchAdvancedResponse as aa, NearbySearchParams as ab, NearbySearchPrediction as ac, NearbySearchRankBy as ad, NearbySearchResponse as ae, NearestRoadResult as af, NearestRoadsMode as ag, NearestRoadsParams as ah, NearestRoadsResponse as ai, OAuthCredentials as aj, OlaLanguage as ak, OlaMapsClientConfig as am, OlaMapsErrorEvent as an, OlaMapsRequestEvent as ao, OlaMapsResponseEvent as ap, OptimizedRoute as aq, PlaceDetailsAdvancedResponse as ar, PlaceDetailsAdvancedResult as as, PlaceDetailsParams as at, PlaceDetailsResponse as au, PlaceDetailsResult as av, PlaceOpeningHours as aw, PlaceOpeningHoursPeriod as ax, PlacePhotoItem as ay, PlacePhotoParams as az, AddressValidationComponent as b, StaticMapBBoxParams as b0, StaticMapCenterParams as b1, StaticMapFormat as b2, StaticMapOverlayOptions as b3, StreetViewApiEnvelope as b5, StreetViewCoverageParams as b6, StreetViewCoveragePayload as b7, StreetViewImageIdParams as b8, StreetViewImageMetadata as b9, StreetViewMetadataParams as ba, StructuredFormatting as bb, TextSearchParams as bc, TextSearchPrediction as bd, TextSearchResponse as be, Tileset3DResponse as bg, TrafficAdvisorySegment as bh, TrafficSegmentProperties as bi, TrafficSeverity as bj, Viewport as bk, AddressValidationParams as c, AddressValidationResponse as d, AuthMode as f, AutocompleteParams as g, AutocompletePrediction as h, AutocompleteResponse as i, DirectionsBasicParams as l, DirectionsParams as m, DirectionsResponse as n, DirectionsRoute as o, DistanceMatrixBasicParams as p, DistanceMatrixElement as q, DistanceMatrixParams as r, DistanceMatrixResponse as s, DistanceMatrixRow as t, ElevationParams as u, ElevationPoint as v, ElevationResponse as w, FleetPlannerLocation as x, FleetPlannerPackage as y, FleetPlannerParams as z };
