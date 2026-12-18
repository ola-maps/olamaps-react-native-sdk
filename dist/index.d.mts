import { O as OlaMapStyleName, L as LngLatTuple, a as LngLatBoundsTuple, T as TrafficColorPalette } from './traffic-DZrPLpLY.mjs';
export { A as AddressComponent, b as AddressValidationComponent, c as AddressValidationParams, d as AddressValidationResponse, e as AuthManager, f as AuthMode, g as AutocompleteParams, h as AutocompletePrediction, i as AutocompleteResponse, C as CacheConfig, D as DEFAULT_BASE_URL, j as DEFAULT_TOKEN_URL, k as DEFAULT_TRAFFIC_COLORS, l as DirectionsBasicParams, m as DirectionsParams, n as DirectionsResponse, o as DirectionsRoute, p as DistanceMatrixBasicParams, q as DistanceMatrixElement, r as DistanceMatrixParams, s as DistanceMatrixResponse, t as DistanceMatrixRow, E as ElevationApi, u as ElevationParams, v as ElevationPoint, w as ElevationResponse, F as FleetPlannerInputPayload, x as FleetPlannerLocation, y as FleetPlannerPackage, z as FleetPlannerParams, B as FleetPlannerResponse, G as FleetPlannerStrategy, H as FleetPlannerTimeOfDay, I as FleetPlannerVehicle, J as FleetPlannerVehicleAssignment, K as ForwardGeocodeParams, M as ForwardGeocodeResponse, N as GeocodeApi, P as GeocodedWaypoint, Q as GeocodingResult, R as GeofenceListParams, S as GeofenceListResponse, U as GeofenceMutationResponse, V as GeofencePayload, W as GeofenceRecord, X as GeofenceStatus, Y as GeofenceStatusParams, Z as GeofenceStatusResponse, _ as GeofenceType, $ as GeofencingApi, a0 as HttpClient, a1 as HttpMethod, a2 as HttpRequestOptions, a3 as LatLng, a4 as LatLngInput, a5 as LruTtlCache, a6 as MapStyleSummary, a7 as MatchedSubstring, a8 as MultiElevationParams, a9 as NearbySearchAdvancedPrediction, aa as NearbySearchAdvancedResponse, ab as NearbySearchParams, ac as NearbySearchPrediction, ad as NearbySearchRankBy, ae as NearbySearchResponse, af as NearestRoadResult, ag as NearestRoadsMode, ah as NearestRoadsParams, ai as NearestRoadsResponse, aj as OAuthCredentials, ak as OlaLanguage, al as OlaMapsClient, am as OlaMapsClientConfig, an as OlaMapsErrorEvent, ao as OlaMapsRequestEvent, ap as OlaMapsResponseEvent, aq as OptimizedRoute, ar as PlaceDetailsAdvancedResponse, as as PlaceDetailsAdvancedResult, at as PlaceDetailsParams, au as PlaceDetailsResponse, av as PlaceDetailsResult, aw as PlaceOpeningHours, ax as PlaceOpeningHoursPeriod, ay as PlacePhotoItem, az as PlacePhotoParams, aA as PlacePhotoResponse, aB as PlaceReview, aC as PlacesApi, aD as PlusCode, aE as PredictionTerm, aF as QueryParamValue, aG as RequestCacheOption, aH as RequestOptions, aI as ReverseGeocodeParams, aJ as ReverseGeocodeResponse, aK as RoadsApi, aL as RouteLeg, aM as RouteOptimizerParams, aN as RouteOptimizerResponse, aO as RouteOverview, aP as RoutePreference, aQ as RouteStep, aR as RoutingApi, aS as RoutingTravelMode, aT as SnapToRoadParams, aU as SnapToRoadResponse, aV as SnappedPoint, aW as SpeedLimitEntry, aX as SpeedLimitSnapStrategy, aY as SpeedLimitSnappedPoint, aZ as SpeedLimitsParams, a_ as SpeedLimitsResponse, a$ as StaticMapAutoParams, b0 as StaticMapBBoxParams, b1 as StaticMapCenterParams, b2 as StaticMapFormat, b3 as StaticMapOverlayOptions, b4 as StreetViewApi, b5 as StreetViewApiEnvelope, b6 as StreetViewCoverageParams, b7 as StreetViewCoveragePayload, b8 as StreetViewImageIdParams, b9 as StreetViewImageMetadata, ba as StreetViewMetadataParams, bb as StructuredFormatting, bc as TextSearchParams, bd as TextSearchPrediction, be as TextSearchResponse, bf as TilesApi, bg as Tileset3DResponse, bh as TrafficAdvisorySegment, bi as TrafficSegmentProperties, bj as TrafficSeverity, bk as Viewport, bl as decodeRouteTrafficToGeoJSON, bm as generateRequestId, bn as getCoordinatesBounds, bo as getPolylineBounds, bp as normalizePlaceId, bq as parseTravelAdvisory } from './traffic-DZrPLpLY.mjs';
export { EARTH_RADIUS_METERS, OLA_3D_TILESET_PATH, OLA_DEFAULT_STYLE, OLA_MAP_STYLES, OlaMapStylePreset, OlaMapsApiError, OlaMapsAuthError, OlaMapsError, OlaMapsNetworkError, OlaMapsValidationError, OlaMercatorCoordinate, boundsContain, boundsToCorners, circleRing, decodePolyline, decodePolylineToGeoJSON, decodePolylineToLngLat, destinationPoint, distanceMeters, formatLatLng, formatPipeCoordinates, fromLngLatTuple, isOlaDarkStyle, isOlaSatelliteStyle, lngLatToMercator, mercatorToLngLat, toLngLatTuple } from './client.mjs';
export { OlaMapsProvider, OlaMapsProviderProps, UseOlaAutocompleteOptions, UseOlaAutocompleteResult, UseOlaDirectionsOptions, UseOlaDirectionsResult, UseOlaReverseGeocodeOptions, UseOlaReverseGeocodeResult, useOlaAutocomplete, useOlaDirections, useOlaMapsClient, useOlaReverseGeocode, useOptionalOlaMapsClient } from './hooks.mjs';
import React from 'react';
import { StyleProp, ViewStyle, ImageProps, ImageStyle } from 'react-native';
import { CameraAnimationOptions, CameraOptions, MapRef, CameraRef, TrackUserLocation, MapProps, InitialViewState, ViewStateChangeEvent, PixelPoint, Anchor } from '@maplibre/maplibre-react-native';
export { Anchor, Callout, Camera, CameraAnimationOptions, CameraOptions, CameraProps, CameraRef, CameraStop, FillExtrusionLayerProps, GeoJSONSource, GeoJSONSourceProps, GeoJSONSourceRef, HeatmapLayerProps, ImageSource, ImageSourceProps, Images, InitialViewState, Layer, LayerAnnotation, LayerProps, LngLat, LngLatBounds, LocationManager, LogManager, Map, MapProps, MapRef, Marker, MarkerProps, MarkerRef, NativeUserLocation, NetworkManager, OfflineManager, OfflinePack, PixelPoint, PressEvent, PressEventWithFeatures, RasterDEMSource, RasterSource, RasterSourceProps, StaticMapImageManager, TrackUserLocation, TransformRequestManager, UserLocation, VectorSource, VectorSourceProps, ViewAnnotation, ViewAnnotationProps, ViewAnnotationRef, ViewState, useCurrentPosition } from '@maplibre/maplibre-react-native';
import 'geojson';

declare const OLA_API_KEY_PARAM_ID = "ola-maps-api-key";
declare const OLA_AUTH_HEADER_ID = "ola-maps-auth-header";
interface OlaMapsTileAuthConfig {
    apiKey?: string;

    accessToken?: string;

    baseUrl?: string;
}

declare function configureOlaMapsTileAuth(config: OlaMapsTileAuthConfig): void;

declare function clearOlaMapsTileAuth(): void;

declare function getOlaMapStyleUrl(styleName?: OlaMapStyleName, baseUrl?: string): string;

type OlaMapMode = '2d' | '3d';

type OlaCameraAnimation = CameraAnimationOptions;

type OlaCameraTarget = {
    center: LngLatTuple;
} & CameraOptions;

interface OlaMapViewRef extends MapRef {
    getMap(): MapRef | null;

    getCamera(): CameraRef | null;
    flyTo(options: OlaCameraTarget & OlaCameraAnimation): void;
    easeTo(options: OlaCameraTarget & OlaCameraAnimation): void;
    jumpTo(options: OlaCameraTarget): void;

    setCenter(center: LngLatTuple): void;
    fitBounds(bounds: LngLatBoundsTuple, options?: CameraOptions & OlaCameraAnimation): void;

    zoomTo(zoom: number, options?: OlaCameraAnimation): void;

    zoomIn(options?: OlaCameraAnimation & {
        delta?: number;
    }): Promise<void>;

    zoomOut(options?: OlaCameraAnimation & {
        delta?: number;
    }): Promise<void>;

    rotateTo(bearing: number, options?: OlaCameraAnimation): Promise<void>;

    setPitch(pitch: number, options?: OlaCameraAnimation): Promise<void>;

    resetNorth(options?: OlaCameraAnimation): Promise<void>;

    resetNorthPitch(options?: OlaCameraAnimation): Promise<void>;

    setTrackUserLocation(mode: TrackUserLocation | null): void;

    getTrackUserLocation(): TrackUserLocation | null;

    addTrackUserLocationListener(listener: (mode: TrackUserLocation | null) => void): () => void;
    getMinZoom(): number;
    getMaxZoom(): number;

    getStyle(): MapProps['mapStyle'];

    takeSnapshot(output?: 'base64' | 'file'): Promise<string>;
}
interface OlaMapViewProps extends Omit<MapProps, 'mapStyle' | 'ref'> {
    apiKey?: string;

    accessToken?: string;

    styleName?: OlaMapStyleName;

    mapStyle?: MapProps['mapStyle'];

    baseUrl?: string;

    mode?: OlaMapMode;

    initialViewState?: InitialViewState;

    minZoom?: number;

    maxZoom?: number;

    maxBounds?: LngLatBoundsTuple;

    trackUserLocation?: TrackUserLocation;

    onTrackUserLocationChange?: (mode: TrackUserLocation | null) => void;

    internalCamera?: boolean;

    showOlaAttribution?: boolean;

    olaAttributionStyle?: StyleProp<ViewStyle>;

    onMapPress?: (coordinate: LngLatTuple) => void;

    onMapLongPress?: (coordinate: LngLatTuple) => void;

    onMapMove?: (viewState: OlaViewState) => void;

    onRegionChange?: (viewState: OlaViewState) => void;

    onMoveStart?: (viewState: OlaViewState) => void;

    onMoveEnd?: (viewState: OlaViewState) => void;

    onZoomStart?: (viewState: OlaViewState) => void;
    onZoom?: (viewState: OlaViewState) => void;
    onZoomEnd?: (viewState: OlaViewState) => void;

    onRotateStart?: (viewState: OlaViewState) => void;
    onRotate?: (viewState: OlaViewState) => void;
    onRotateEnd?: (viewState: OlaViewState) => void;

    onPitchStart?: (viewState: OlaViewState) => void;
    onPitch?: (viewState: OlaViewState) => void;
    onPitchEnd?: (viewState: OlaViewState) => void;

    onMapLoad?: () => void;

    onMapError?: () => void;

    onMapIdle?: () => void;

    onStyleLoad?: () => void;
}

type OlaViewState = ViewStateChangeEvent;

declare const OlaMapView: React.ForwardRefExoticComponent<OlaMapViewProps & React.RefAttributes<OlaMapViewRef>>;

declare const OLA_MAPS_URL = "https://maps.olakrutrim.com/";
declare const OSM_COPYRIGHT_URL = "https://www.openstreetmap.org/copyright";
declare const COPERNICUS_CREDIT = "Contains modified Copernicus Sentinel-2 data 2024";
interface OlaAttributionProps {
    styleName?: OlaMapStyleName;

    dark?: boolean;

    showOsm?: boolean;

    style?: StyleProp<ViewStyle>;
}

declare function getOlaAttributionParts(styleName?: OlaMapStyleName): string[];

declare const OlaAttribution: React.FC<OlaAttributionProps>;

type MapViewRef = React.RefObject<OlaMapViewRef | null>;
interface OlaNavigationControlProps {
    mapRef: MapViewRef;

    showZoom?: boolean;

    showCompass?: boolean;

    visualizePitch?: boolean;

    bearing?: number;

    zoomDelta?: number;

    style?: StyleProp<ViewStyle>;
}

declare const OlaNavigationControl: React.FC<OlaNavigationControlProps>;
interface OlaGeolocateControlProps {
    mapRef: MapViewRef;

    trackUserLocation?: boolean;

    zoom?: number;

    duration?: number;

    onGeolocate?: (coordinate: LngLatTuple) => void;

    onError?: () => void;

    onTrackUserLocationStart?: () => void;

    onTrackUserLocationEnd?: () => void;

    style?: StyleProp<ViewStyle>;

    children?: React.ReactNode;
}

declare const OlaGeolocateControl: React.FC<OlaGeolocateControlProps>;

interface OlaCircleProps {
    id?: string;

    center: LngLatTuple;

    radiusMeters: number;

    steps?: number;
    fillColor?: string;

    fillOpacity?: number;
    strokeColor?: string;

    strokeWidth?: number;
    beforeId?: string;
    onPress?: (coordinate: LngLatTuple) => void;
}

declare const OlaCircle: React.FC<OlaCircleProps>;

interface OlaHeatmapPoint {
    coordinate: LngLatTuple;

    weight?: number;
}
interface OlaHeatmapLayerProps {
    id?: string;

    data: ReadonlyArray<OlaHeatmapPoint> | GeoJSON.FeatureCollection<GeoJSON.Point>;

    weightProperty?: string;

    maxWeight?: number;

    radius?: number | unknown[];

    intensity?: number | unknown[];

    opacity?: number;

    colors?: ReadonlyArray<string>;

    showPoints?: boolean;

    pointsMinZoom?: number;

    pointColor?: string;
    beforeId?: string;
}

declare function toHeatmapFeatureCollection(points: ReadonlyArray<OlaHeatmapPoint>, weightProperty?: string): GeoJSON.FeatureCollection<GeoJSON.Point>;

declare function heatmapColorExpression(colors: ReadonlyArray<string>): unknown[];

declare const OlaHeatmapLayer: React.FC<OlaHeatmapLayerProps>;

type Corners = [topLeft: LngLatTuple, topRight: LngLatTuple, bottomRight: LngLatTuple, bottomLeft: LngLatTuple];
interface OlaGroundOverlayProps {
    id?: string;

    url: string | number;

    bounds?: LngLatBoundsTuple;

    coordinates?: Corners;

    opacity?: number;
    beforeId?: string;
}

declare const OlaGroundOverlay: React.FC<OlaGroundOverlayProps>;

interface OlaExtrusionLayerProps {
    id?: string;

    data: GeoJSON.FeatureCollection | GeoJSON.Feature;

    height?: string | number;

    base?: string | number;

    color?: string;

    opacity?: number;

    verticalGradient?: boolean;
    beforeId?: string;
}

declare const OlaExtrusionLayer: React.FC<OlaExtrusionLayerProps>;

interface OlaStaticMapProps extends Omit<ImageProps, 'source' | 'style'> {
    url: string;

    apiKey?: string;

    accessToken?: string;

    baseUrl?: string;

    width?: number;

    height?: number;
    style?: StyleProp<ImageStyle>;
}

declare function withOlaApiKey(url: string, apiKey?: string, baseUrl?: string): string;

declare function parseStaticMapSize(url: string): {
    width: number;
    height: number;
} | null;

declare const OlaStaticMap: React.FC<OlaStaticMapProps>;

declare const OLA_SHAPE_COLORS: {
    readonly line: "#2563EB";
    readonly fill: "#2563EB";
    readonly stroke: "#1D4ED8";
};
interface OlaPolylineProps {
    id?: string;

    coordinates: ReadonlyArray<LngLatTuple> | string;

    precision?: number;

    color?: string;

    width?: number;

    opacity?: number;

    dashArray?: number[];

    beforeId?: string;

    onPress?: (coordinate: LngLatTuple) => void;
}

declare function toLngLatArray(coordinates: ReadonlyArray<LngLatTuple> | string, precision?: number): LngLatTuple[];

declare const OlaPolyline: React.FC<OlaPolylineProps>;

interface OlaPolygonProps {
    id?: string;

    coordinates: ReadonlyArray<LngLatTuple>;

    holes?: ReadonlyArray<ReadonlyArray<LngLatTuple>>;

    fillColor?: string;

    fillOpacity?: number;

    strokeColor?: string;

    strokeWidth?: number;

    beforeId?: string;

    onPress?: (coordinate: LngLatTuple) => void;
}

declare function closeRing(ring: ReadonlyArray<LngLatTuple>): LngLatTuple[];

declare const OlaPolygon: React.FC<OlaPolygonProps>;

interface OlaClusterPoint<P extends Record<string, unknown> = Record<string, unknown>> {
    id: string | number;

    coordinate: LngLatTuple;

    properties?: P;
}
interface OlaClusterPressEvent {
    clusterId: number;

    pointCount: number;
    coordinate: LngLatTuple;

    expansionZoom?: number;
}
interface OlaClusteredMarkersProps<P extends Record<string, unknown> = Record<string, unknown>> {
    id?: string;
    points: ReadonlyArray<OlaClusterPoint<P>>;

    clusterRadius?: number;

    clusterMaxZoom?: number;

    pointColor?: string;

    pointRadius?: number;

    clusterColor?: string;

    clusterTextColor?: string;

    showClusterCount?: boolean;

    onPointPress?: (point: OlaClusterPoint<P>) => void;

    onClusterPress?: (event: OlaClusterPressEvent) => void;
}

declare function toClusterFeatureCollection<P extends Record<string, unknown>>(points: ReadonlyArray<OlaClusterPoint<P>>): GeoJSON.FeatureCollection<GeoJSON.Point>;

declare function OlaClusteredMarkers<P extends Record<string, unknown> = Record<string, unknown>>({ id, points, clusterRadius, clusterMaxZoom, pointColor, pointRadius, clusterColor, clusterTextColor, showClusterCount, onPointPress, onClusterPress, }: OlaClusteredMarkersProps<P>): React.ReactElement;

interface OlaUserLocationProps {
    animated?: boolean;

    accuracy?: boolean;

    heading?: boolean;

    minDisplacement?: number;

    onPress?: () => void;
}

declare const OlaUserLocation: React.FC<OlaUserLocationProps>;

declare function requestOlaLocationPermission(): Promise<boolean>;

declare function getOlaCurrentLngLat(): Promise<LngLatTuple | null>;
interface OlaRecenterButtonProps {
    cameraRef: React.RefObject<CameraRef | null>;

    zoom?: number;

    duration?: number;

    style?: StyleProp<ViewStyle>;

    accessibilityLabel?: string;

    children?: React.ReactNode;

    onRecenter?: (coordinate: LngLatTuple) => void;

    onLocationUnavailable?: () => void;
}

declare const OlaRecenterButton: React.FC<OlaRecenterButtonProps>;

interface OlaMapPopupProps {
    visible: boolean;

    coordinate: LngLatTuple;

    title?: string;

    content?: React.ReactNode;

    showCoordinates?: boolean;

    offset?: PixelPoint;

    onClose?: () => void;

    style?: StyleProp<ViewStyle>;
}

declare const OlaMapPopup: React.FC<OlaMapPopupProps>;

type OlaMarkerPopup = Omit<OlaMapPopupProps, 'visible' | 'coordinate'>;
interface OlaMarkerViewProps {
    id?: string;

    coordinate: LngLatTuple;

    color?: string;

    size?: number;

    anchor?: Anchor;

    offset?: PixelPoint;

    rotation?: number;

    opacity?: number;

    onPress?: () => void;

    draggable?: boolean;

    onDragStart?: (coordinate: LngLatTuple) => void;

    onDrag?: (coordinate: LngLatTuple) => void;

    onDragEnd?: (coordinate: LngLatTuple) => void;

    popup?: OlaMarkerPopup;

    popupInitiallyOpen?: boolean;

    children?: React.ReactNode;

    style?: StyleProp<ViewStyle>;

    accessibilityLabel?: string;
}

declare const OlaMarkerView: React.FC<OlaMarkerViewProps>;

interface OlaRouteLayerProps {
    id?: string;

    overviewPolyline: string;

    travelAdvisory?: string | null;

    showTraffic?: boolean;

    lineWidth?: number;

    lineOpacity?: number;

    defaultColor?: string;

    trafficColors?: Partial<TrafficColorPalette>;

    precision?: number;
}

declare const OlaRouteLayer: React.FC<OlaRouteLayerProps>;

export { COPERNICUS_CREDIT, LngLatBoundsTuple, LngLatTuple, OLA_API_KEY_PARAM_ID, OLA_AUTH_HEADER_ID, OLA_MAPS_URL, OLA_SHAPE_COLORS, OSM_COPYRIGHT_URL, OlaAttribution, OlaCircle, OlaClusteredMarkers, OlaExtrusionLayer, OlaGeolocateControl, OlaGroundOverlay, OlaHeatmapLayer, OlaMapPopup, OlaMapStyleName, OlaMapView, OlaMarkerView, OlaNavigationControl, OlaPolygon, OlaPolyline, OlaRecenterButton, OlaRouteLayer, OlaStaticMap, OlaUserLocation, TrafficColorPalette, clearOlaMapsTileAuth, closeRing, configureOlaMapsTileAuth, getOlaAttributionParts, getOlaCurrentLngLat, getOlaMapStyleUrl, heatmapColorExpression, parseStaticMapSize, requestOlaLocationPermission, toClusterFeatureCollection, toHeatmapFeatureCollection, toLngLatArray, withOlaApiKey };
export type { OlaAttributionProps, OlaCameraAnimation, OlaCameraTarget, OlaCircleProps, OlaClusterPoint, OlaClusterPressEvent, OlaClusteredMarkersProps, OlaExtrusionLayerProps, OlaGeolocateControlProps, OlaGroundOverlayProps, OlaHeatmapLayerProps, OlaHeatmapPoint, OlaMapMode, OlaMapPopupProps, OlaMapViewProps, OlaMapViewRef, OlaMapsTileAuthConfig, OlaMarkerPopup, OlaMarkerViewProps, OlaNavigationControlProps, OlaPolygonProps, OlaPolylineProps, OlaRecenterButtonProps, OlaRouteLayerProps, OlaStaticMapProps, OlaUserLocationProps, OlaViewState };
