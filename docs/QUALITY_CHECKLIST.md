# Quality checklist

Use this checklist before announcing a release or asking others to rely on SpeedCheck BD.

This is a manual acceptance checklist, not a claim that every item has already been tested. Record the date, browser, device and outcome when you run it.

## Core test flow

- [ ] Open the live app over HTTPS.
- [ ] Confirm the public test-server list loads.
- [ ] Confirm an available server can be selected.
- [ ] Run a complete download and upload test.
- [ ] Confirm ping and jitter values are displayed.
- [ ] Cancel a test and confirm the interface returns to a usable state.
- [ ] Try again when the server list is unavailable and confirm the error is understandable.

## Language and responsive layout

- [ ] Switch between বাংলা and English.
- [ ] Refresh the page and confirm the selected language persists.
- [ ] Check the layout on a narrow Android screen.
- [ ] Check the layout on a desktop-width screen.
- [ ] Confirm buttons, labels and dialogs remain readable and usable.

## History, sharing and installability

- [ ] Complete a test and confirm the result appears in local history.
- [ ] Refresh and confirm local history remains available.
- [ ] Clear one history item and confirm the correct item is removed.
- [ ] Export or share a result where the browser supports it.
- [ ] Install the PWA from a supported browser.
- [ ] Open the app shell offline and confirm the interface explains that a live speed test needs internet access.

## Browser and network coverage

- [ ] Test on Android Chrome.
- [ ] Test on at least one desktop browser.
- [ ] Test once on Wi-Fi and once on mobile data.
- [ ] Repeat a test to check that results are not presented as guaranteed ISP speeds.

## Record your test

| Field | Record |
|---|---|
| Date | YYYY-MM-DD |
| Device | Model / desktop |
| OS | Version |
| Browser | Name and version |
| Network | Wi-Fi / mobile data |
| Result | Pass / fail / not tested |
| Notes | Issues, screenshots or reproduction steps |

## Reporting failures

If a check fails, open a [bug report](https://github.com/mhsupto7860/speedcheck-bd/issues/new?template=bug_report.yml) with the device, browser, network type and steps to reproduce. Do not include passwords, private network credentials or other sensitive information.
