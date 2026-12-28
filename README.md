<div align="center">

# ⚡ SpeedCheck BD

### MH SupTo

![SpeedCheck BD repository banner](assets/repository-banner.svg)

**A lightweight, privacy-minded internet speed test for Bangladesh.**

Measure download · upload · ping · jitter — right from your browser.

[![Live Demo](https://img.shields.io/badge/OPEN-LIVE%20APP-16a085?style=for-the-badge&logo=googlechrome&logoColor=white)](https://mhsupto7860.github.io/speedcheck-bd/)

[![Validation](https://github.com/mhsupto7860/speedcheck-bd/actions/workflows/validate.yml/badge.svg)](https://github.com/mhsupto7860/speedcheck-bd/actions/workflows/validate.yml)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222?logo=githubpages&logoColor=white)](https://pages.github.com/)
[![PWA](https://img.shields.io/badge/Progressive-Web%20App-5a0fc8?logo=pwa&logoColor=white)](https://web.dev/learn/pwa/)
[![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-f7df1e?logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[Live app](https://mhsupto7860.github.io/speedcheck-bd/) · [Report a bug](https://github.com/mhsupto7860/speedcheck-bd/issues/new?template=bug_report.yml) · [Request a feature](https://github.com/mhsupto7860/speedcheck-bd/issues/new?template=feature_request.yml)

</div>

---

## At a glance

| | |
|:--|:--|
| **Project** | SpeedCheck BD MH SupTo |
| **Platform** | Responsive web app · Installable PWA |
| **Languages** | বাংলা · English |
| **Stack** | HTML · CSS · Vanilla JavaScript |
| **Hosting** | GitHub Pages |
| **Cost** | Free to use; no project-owned backend |

## What it does

- **Internet measurements** — download speed, upload speed, ping and jitter.
- **Server selection** — automatically compares regional HTTPS LibreSpeed candidates, or lets you choose a listed server manually.
- **Two test modes** — Quick uses 4-second download/upload windows and five latency probes; Accurate uses 10-second windows and seven probes. Preferences stay on this device.
- **Clear test feedback** — live progress, speedometer, cancellation and useful error states.
- **Test history** — stores up to 25 recent results, including selected server and test mode, locally on the current browser/device.
- **Share and export** — copy results, use native sharing where supported, or export a result card as PNG.
- **Bilingual experience** — Bengali by default, with English available.
- **Installable and offline-ready shell** — the app interface can be cached; running a test still needs internet access.

## Try it

**[Launch SpeedCheck BD](https://mhsupto7860.github.io/speedcheck-bd/)**

### Install on Android

1. Open the live app in Chrome.
2. Open the browser menu.
3. Choose **Install app** or **Add to Home screen**.
4. Confirm, then launch it from your home screen.

## Run locally

No package manager, build step, backend, or third-party JavaScript library is required.

```bash
git clone https://github.com/mhsupto7860/speedcheck-bd.git
cd speedcheck-bd
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Use localhost or HTTPS for service-worker and browser API testing; opening the file directly may limit those features.

## How the test works

1. Retrieves the public server list maintained by the LibreSpeed project.
2. Filters HTTPS endpoints and samples up to six candidates across regional groups. You can also choose one server manually.
3. Runs five latency probes per candidate in Quick mode, or seven in Accurate mode; at least three must succeed.
4. Auto mode compares median latency, probe-failure rate and jitter across the sampled candidates.
5. Measures download and upload transfer rates using 4-second (Quick) or 10-second (Accurate) windows.
6. Displays the result and stores the selected server and test mode in local browser history.

> **Please read:** Results vary with server capacity, routing, ISP, Wi-Fi, device load, browser and other network activity. Public test servers are independently operated and may be unavailable. The quality score is an app-defined heuristic, not an ISP rating or certified benchmark. Probe-failure percentage is not ICMP packet loss.

## Privacy

- No account, login, advertising, analytics, telemetry or project-owned result server.
- Test history and language preference stay in browser `localStorage` on the current device.
- Clearing browser site data can remove saved history and preferences.
- The browser connects to the selected third-party LibreSpeed server to perform a test.

More detail: [Architecture](docs/ARCHITECTURE.md) · [Security policy](SECURITY.md)

## Project layout

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/
│   ├── CODEOWNERS
│   └── pull_request_template.md
├── assets/
│   └── repository-banner.svg
├── docs/
│   ├── ARCHITECTURE.md
│   ├── QUALITY_CHECKLIST.md
│   ├── RELEASE_PROCESS.md
│   └── TESTING.md
├── scripts/
│   └── validate.mjs
├── app.js
├── styles.css
├── index.html
├── icon.svg
├── manifest.webmanifest
├── sw.js
├── README.md
├── LICENSE
├── CHANGELOG.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
└── SUPPORT.md
```

## Development and quality

Repository checks run automatically on pushes and pull requests to `main`. They validate JavaScript syntax, required app files, PWA metadata, HTML identifiers and local asset references.

- [Testing guide](docs/TESTING.md)
- [Quality checklist](docs/QUALITY_CHECKLIST.md)
- [Contributing guide](CONTRIBUTING.md)
- [Support and troubleshooting](SUPPORT.md)
- [Changelog](CHANGELOG.md)
- [Release process](docs/RELEASE_PROCESS.md)

Contributions, bug reports and focused improvements are welcome. Please read the contributing guide before opening a pull request.

## License

This project is licensed under the [MIT License](LICENSE). You may use, copy, modify, merge, publish, distribute, sublicense and/or sell copies of the Software, subject to the license conditions. The software is provided "as is", without warranty.

## Credits

- Test-server discovery and measurement endpoints: [LibreSpeed](https://github.com/librespeed/speedtest) and independently operated public servers.
- Hosting: [GitHub Pages](https://pages.github.com/).

Third-party services and servers remain subject to their own terms, availability and policies.

---

<div align="center">

**Built with care for a better internet-testing experience in Bangladesh.**

[Open the app](https://mhsupto7860.github.io/speedcheck-bd/) · [View source](https://github.com/mhsupto7860/speedcheck-bd)

</div>
