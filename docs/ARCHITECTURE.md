# Architecture

## Application model

SpeedCheck BD MH SupTo is a static, client-side Progressive Web App. GitHub Pages serves the files; the browser executes the application. There is no project-owned API, authentication service, database, or build pipeline.

## Runtime files

| File | Responsibility |
| --- | --- |
| `index.html` | Semantic page structure, controls, accessibility labels, and local asset references |
| `styles.css` | Responsive visual system and component styling |
| `app.js` | Language handling, server discovery, measurements, results, history, and sharing |
| `manifest.webmanifest` | Installability metadata and app identity |
| `sw.js` | Application-shell caching and cache cleanup |
| `icon.svg` | Scalable application icon |

## Measurement flow

1. Retrieve the LibreSpeed public server list.
2. Keep supported HTTPS candidates and sample across regional groups.
3. Run repeated latency probes for each candidate.
4. Select an eligible candidate using measured latency and probe stability.
5. Run timed download and upload requests against that candidate.
6. Render results and persist a bounded history locally.

All public test endpoints are external dependencies. Their availability and behavior are outside this repository's control.

## Local persistence

The app stores language preference and up to 25 test records in browser `localStorage`. This data is device/browser-local; there is no cross-device account sync or remote backup.

## Service worker

The service worker caches the static app shell for repeat visits and offline launch. It does not cache cross-origin measurement traffic and cannot make network tests work without connectivity. When changing app-shell assets or manifest behavior, increment the cache version in `sw.js` so installed clients can refresh cleanly.

## Privacy boundaries

- No project-owned telemetry, analytics, IP lookup, or result upload is implemented.
- Browser requests to external test servers are necessary for measurements.
- Browser-provided network information is optional and may be unavailable.
- Local history can be removed by clearing app history or browser site data.

## Design constraints

- Keep the app deployable from a GitHub Pages project path; use relative local asset paths.
- Do not represent synthetic values as measured results.
- Clearly distinguish app-derived heuristics from standardized network metrics.
- Treat public server responses, CORS, and network availability as failure-prone.
