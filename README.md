# OlaMaps React Native SDK

[![npm version](https://img.shields.io/npm/v/olamaps-react-native-sdk)](https://www.npmjs.com/package/olamaps-react-native-sdk)
[![License](https://img.shields.io/badge/Licence-OlaMaps-red)](LICENSE.txt)

The official OlaMaps React Native SDK provides a powerful and easy-to-use interface for integrating maps, places, routing and other Ola Maps APIs into your React Native and Expo applications. This repository contains the distribution files and serves as the public interface for issues, feature requests, and discussions.

## Requirements

| Entry point | What it contains | Requires |
| --- | --- | --- |
| `olamaps-react-native-sdk/client` | Typed REST client for every Ola Maps API (no React or native code) | Node.js 18+ or any React Native app |
| `olamaps-react-native-sdk/hooks` | `OlaMapsProvider` and React hooks (no MapLibre) | React >=18.2.0, React Native >=0.76.0 |
| `olamaps-react-native-sdk` | Everything above plus the map components | React >=19.1.0, React Native >=0.80.0, `@maplibre/maplibre-react-native` v11 |

Expo apps need a development build (not Expo Go) to render maps.

## Installation

#### Package Manager

Install the full SDK (REST APIs, hooks and interactive maps) via npm:

```bash
npm i olamaps-react-native-sdk @maplibre/maplibre-react-native@^11
```

If you only need the REST APIs or hooks, MapLibre is not required:

```bash
npm i olamaps-react-native-sdk
```

Then use in your project by imports like:

```javascript
import { OlaMapView } from "olamaps-react-native-sdk";
import { OlaMapsClient } from "olamaps-react-native-sdk/client";
import { OlaMapsProvider, useOlaAutocomplete } from "olamaps-react-native-sdk/hooks";
```

### Usage

#### Initialization

First, create one `OlaMapsClient` with your API key, outside your components:

```javascript
import { OlaMapsClient } from "olamaps-react-native-sdk/client";

export const olaMaps = new OlaMapsClient({
  apiKey: "YOUR_API_KEY",
  // Recommended for production apps: a short-lived token from your backend
  // accessToken: async () => fetchTokenFromYourBackend(),
});
```

> **Security note:** For production mobile apps, prefer a short-lived `accessToken` fetched from your backend, or restrict your API key to your iOS bundle ID and Android package name in the Ola Maps console. Never embed an OAuth `clientSecret` inside a mobile app.

#### Rendering Map

Add an `OlaMapView` with your desired configuration:

```jsx
import { Camera, OlaMapView, OlaMarkerView } from "olamaps-react-native-sdk";

export function MapScreen() {
  return (
    <OlaMapView apiKey="YOUR_API_KEY" styleName="default-light-standard" style={{ flex: 1 }}>
      <Camera initialViewState={{ center: [77.6152, 12.9314], zoom: 14 }} />
      <OlaMarkerView coordinate={[77.6152, 12.9314]} />
    </OlaMapView>
  );
}
```

Coordinates on the map are `[longitude, latitude]`, as in MapLibre.

#### Calling REST APIs

```javascript
const directions = await olaMaps.routing.directions({
  origin: { lat: 12.9314, lng: 77.6152 },
  destination: { lat: 12.9716, lng: 77.5946 },
  mode: "driving",
  trafficMetadata: true,
});
```

## Documentation & Resources

For complete documentation and integration guides, visit our [Documentation](https://maps.olakrutrim.com/docs) and the [API Reference](https://maps.olakrutrim.com/apidocs).

### Community Support & Issue Tracking

All bug reports, feature requests, and general issues should be raised through GitHub.

- [Create a bug report](https://github.com/ola-maps/olamaps-react-native-sdk/issues/new?template=bug_report.md)
- [Request a feature](https://github.com/ola-maps/olamaps-react-native-sdk/issues/new?template=feature_request.md)
- [Browse existing issues](https://github.com/ola-maps/olamaps-react-native-sdk/issues)

For general questions and discussions, visit our [discussions](https://github.com/ola-maps/olamaps-react-native-sdk/discussions) page.
For commercial support, contact us at [support@olakrutrim.com](mailto:support@olakrutrim.com).

## Distribution Files

The SDK includes the following minified distribution files in `dist/`:

- `dist/index.js`, `dist/client.js`, `dist/hooks.js` - CommonJS builds
- `dist/index.mjs`, `dist/client.mjs`, `dist/hooks.mjs` - ES Module builds
- `dist/*.d.ts`, `dist/*.d.mts` - TypeScript definitions

## Versioning

We use SemVer for versioning. For available versions, see the [releases](https://github.com/ola-maps/olamaps-react-native-sdk/releases) page.

## Contributing

While this repository doesn't contain the source code, we welcome:

- Bug reports
- Feature requests
- Documentation improvements
- Usage examples

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.
