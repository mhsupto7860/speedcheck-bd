<div align="center">

# SpeedCheck BD MH SupTo

**A privacy-first, bilingual internet speed test for Bangladesh.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a085?style=for-the-badge&logo=googlechrome&logoColor=white)](https://mhsupto7860.github.io/speedcheck-bd/)
[![Validate](https://github.com/mhsupto7860/speedcheck-bd/actions/workflows/validate.yml/badge.svg)](https://github.com/mhsupto7860/speedcheck-bd/actions/workflows/validate.yml)
[![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222222?style=flat&logo=githubpages&logoColor=white)](https://pages.github.com/)
[![JavaScript](https://img.shields.io/badge/Vanilla-JavaScript-f7df1e?style=flat&logo=javascript&logoColor=222222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![PWA](https://img.shields.io/badge/Installable-PWA-5a0fc8?style=flat&logo=pwa&logoColor=white)](https://web.dev/learn/pwa/)

[Open the app](https://mhsupto7860.github.io/speedcheck-bd/) · [Report a bug](https://github.com/mhsupto7860/speedcheck-bd/issues/new?template=bug_report.yml) · [Request a feature](https://github.com/mhsupto7860/speedcheck-bd/issues/new?template=feature_request.yml)

</div>

---

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Getting started](#getting-started)
- [How measurements work](#how-measurements-work)
- [Privacy and data](#privacy-and-data)
- [Limitations](#limitations)
- [Project structure](#project-structure)
- [Contributing](#contributing)
- [Support and feedback](#support-and-feedback)

## Overview

SpeedCheck BD MH SupTo measures internet download speed, upload speed, ping, and jitter from a browser using public LibreSpeed test servers. It is a static Progressive Web App (PWA) that can be hosted on GitHub Pages.

The interface is Bengali by default and can be switched to English. The app does not require an account, backend, database, paid API, or third-party JavaScript library.

> **Measurement note:** Results depend on the selected public test server, routing, server capacity, browser, device, Wi-Fi conditions, and other network activity. This project does not control or certify third-party test servers and does not guarantee that every server is available.

## Live demo

**[https://mhsupto7860.github.io/speedcheck-bd/](https://mhsupto7860.github.io/speedcheck-bd/)**

## Features

- **Bilingual interface:** Bengali by default, with English available; preference is stored on the device.
- **Network measurements:** Download, upload, ping, and jitter measured against a selected public LibreSpeed endpoint.
- **Server selection:** Checks a balanced sample of public HTTPS servers and compares repeated latency probes before selecting a candidate.
- **Live feedback:** Speedometer, progress updates, cancellation, and readable network/server error states.
- **Result tools:** Copy, native share where supported, and export a result card as PNG.
- **Local history:** Keeps up to 25 recent tests on the current browser/device, with a history chart and delete controls.
- **Optional connection details:** Shows Network Information API fields when the browser exposes them.
- **Installable PWA:** Responsive layout, web app manifest, and an offline-cached application shell.
- **Privacy-minded by design:** No login, advertising, analytics, telemetry, IP lookup, or remote result storage.

## Getting started

### Run locally

No package manager, build process, or server-side runtime is required.

1. Clone or download this repository.
2. Serve the project directory over localhost (recommended for service-worker testing).
3. Open the local URL in a modern browser.

For example, if Python is installed:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

> Opening `index.html` directly with a `file://` URL may prevent service workers and some browser APIs from working. Use localhost or HTTPS.

### Deploy with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose the `main` branch and the `/(root)` folder.
4. Save and wait for GitHub Pages to publish the site.
5. Open the HTTPS URL shown in the Pages settings.

The project uses relative asset paths and is designed for a GitHub Pages project site. No build step or backend deployment is needed.

### Install on Android

1. Open the live HTTPS site in Chrome.
2. Open Chrome's menu and select **Install app** or **Add to Home screen** (wording varies by version).
3. Confirm and launch it from the home screen.

The app shell can open after it has been cached, but a speed test always requires an active internet connection.

## How measurements work

1. The app retrieves the public server list maintained by the LibreSpeed project.
2. It filters for HTTPS endpoints and samples up to six candidates across regional groups.
3. Each candidate receives five sequential latency probes. A candidate needs at least three successful probes.
4. The app compares median latency, probe-failure rate, and jitter to choose a server.
5. Timed download and upload requests measure transferred bytes and elapsed time against that server.
6. Results are displayed and saved locally in the current browser.

The displayed quality score is an application-defined heuristic, not an ISP rating, regulatory benchmark, or standardized quality certification. The displayed failed-probe percentage is based on the app's server-selection probes; it is **not** a measurement of ICMP packet loss.

## Privacy and data

- Test history and language preference are stored in browser `localStorage` on the current device.
- Results are not sent to a project-owned server or account.
- Clearing browser site data may remove locally stored history and preferences.
- The browser may communicate with the selected third-party LibreSpeed server to perform measurements.
- The Network Information API is optional and may be unavailable or expose only partial information.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for implementation boundaries and [SECURITY.md](SECURITY.md) for vulnerability reporting guidance.

## Limitations

- Public LibreSpeed servers are independently operated. Their availability, capacity, CORS configuration, and test endpoint behavior can change.
- The project cannot guarantee a suitable server in every country, network, or browser.
- VPNs, routing, Wi-Fi signal quality, device load, browser throttling, and other traffic can affect results.
- GitHub Pages serves the app; it is not the speed-test measurement backend.
- Offline mode only makes the cached app shell available. It cannot run a speed test offline.
- Real-world performance should be checked on the target device and network; automated repository checks do not replace device testing.

## Project structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/
│   └── pull_request_template.md
├── docs/
│   ├── ARCHITECTURE.md
│   └── TESTING.md
├── app.js
├── icon.svg
├── index.html
├── manifest.webmanifest
├── styles.css
├── sw.js
├── CHANGELOG.md
├── CONTRIBUTING.md
├── SECURITY.md
└── README.md
```

## Contributing

Bug reports, documentation improvements, accessibility fixes, and carefully scoped enhancements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request.

## Support and feedback

Read [SUPPORT.md](SUPPORT.md) for troubleshooting guidance and what to include when reporting a problem.

- **Bug reports / feature requests:** [GitHub Issues](https://github.com/mhsupto7860/speedcheck-bd/issues)
- **Source code:** [GitHub repository](https://github.com/mhsupto7860/speedcheck-bd)
- **Live app:** [GitHub Pages](https://mhsupto7860.github.io/speedcheck-bd/)

## Credits

- Speed-test server discovery and measurement endpoints are provided by independently operated servers listed by the [LibreSpeed project](https://github.com/librespeed/speedtest).
- Hosting is provided by [GitHub Pages](https://pages.github.com/).

Third-party services and servers remain subject to their own terms, availability, and policies.
