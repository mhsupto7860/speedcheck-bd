# SpeedCheck BD MH SupTo

A mobile-first, Bengali-default internet speed test for Android Chrome and desktop. It is a static Progressive Web App: no login, ads, telemetry, database, or third-party JavaScript.

## Features

- Bengali and English interface, with the selected language remembered on the device.
- Actual download and upload throughput plus ping and jitter measurements.
- A live speedometer, progress states, cancellation, and clear network/server errors.
- Responsive results, copy/share actions, Network Information API details when the browser provides them, and up to 25 locally saved tests.
- PWA manifest and an offline-cached app shell. Offline access never enables a test without internet.

## GitHub Pages deployment

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)`, then save.
5. Wait for the Pages deployment to finish. Open the published HTTPS URL shown in Pages.

The app uses relative paths and does not require a build step, server-side code, or a root-domain site. The service worker is scoped to the repository's project-site path.

## Install on Android

1. Open the published HTTPS site in Chrome.
2. Open Chrome's menu and choose **Install app** or **Add to Home screen**.
3. Confirm. Launch SpeedCheck BD MH SupTo from the home screen for its standalone app view.

The first online visit caches the app shell. Previously visited pages can open offline, but every speed test requires an internet connection.

## How the real speed test works

The app retrieves LibreSpeed's public server list from the LibreSpeed GitHub repository, filters HTTPS endpoints, and samples up to six candidates across its regional groups. Each candidate receives five sequential empty-body ping probes; the app requires at least three successful probes and selects the lowest median latency, using probe failure rate and jitter as tie-breakers. It then measures received download bytes and uploaded payload bytes over timed requests to that server's documented LibreSpeed endpoints. The browser's measured network timings and transfer counts—not generated values—are displayed and stored.

No IP lookup, telemetry, or result upload is performed. Test history and language preference use localStorage only. The Network Information API is optional and may expose only some connection details; missing values are shown as unavailable.

## Server and browser limitations

The app only considers HTTPS endpoints published in LibreSpeed's official public server list. Those servers are independently operated, can change availability or policy, and may impose their own capacity limits. This app checks the public list and each selected server's latency at runtime, but download/upload support and browser CORS policy can still fail; in that case it reports an error instead of presenting a result. Use on a stable connection for more representative results. VPNs, Wi-Fi signal, other network activity, device performance, and browser throttling affect measurements.

GitHub Pages does not host a speed-test backend. A browser cannot measure raw link capacity without transferring data to a remote server; this app uses the listed public LibreSpeed endpoints over HTTPS. Public server support and availability cannot be guaranteed by this project.
