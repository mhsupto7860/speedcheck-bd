# Testing Guide

This guide describes a practical manual test pass. Passing repository automation does not prove that every browser, device, or public test server works.

## Before testing

- Use a current version of Chrome, Firefox, Safari, or another modern browser.
- Test the deployed HTTPS site or serve the project from localhost.
- For representative measurements, pause large downloads and keep the device in a stable network location.

## Functional checklist

### Core measurements

- [ ] Start a test while online.
- [ ] Confirm server discovery and latency probing show progress.
- [ ] Confirm download and upload phases complete or show a readable error.
- [ ] Confirm ping and jitter appear after server selection.
- [ ] Confirm a completed result is not shown when a test fails.
- [ ] Cancel a running test and confirm the UI returns to a usable state.
- [ ] Retry after a failed or cancelled test.

### Language and layout

- [ ] Switch Bengali to English and back.
- [ ] Confirm the selected language persists after reload.
- [ ] Check narrow Android/mobile viewport and desktop layout.
- [ ] Check keyboard focus and accessible names for primary controls.

### History and result actions

- [ ] Complete multiple tests and confirm history is stored locally.
- [ ] Confirm the history limit is respected.
- [ ] Delete one history item and clear all history.
- [ ] Copy and share results where supported.
- [ ] Save the result card and open the downloaded PNG.

### PWA and offline behavior

- [ ] Install from the HTTPS site on Android Chrome.
- [ ] Close and reopen the installed app.
- [ ] Visit once while online, then test that the cached app shell opens offline.
- [ ] Confirm the app clearly indicates that speed tests require internet.
- [ ] After a deployment, confirm the service worker updates to the latest shell.

## Automated repository checks

The GitHub Actions workflow validates the manifest JSON and checks that the local runtime files referenced by the HTML and service worker are present. It is intentionally lightweight because this repository has no build system or dependency manifest.

## Reporting results

When reporting a failure, include browser/device, operating system, approximate time, connection type, selected server if visible, steps to reproduce, and a screenshot where useful. Redact public IP addresses and personal information. Do not treat a single public-server result as definitive proof of ISP performance.
