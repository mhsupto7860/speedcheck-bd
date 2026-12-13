# Contributing

Thank you for considering a contribution to SpeedCheck BD MH SupTo.

## Before you start

- Search existing [issues](https://github.com/mhsupto7860/speedcheck-bd/issues) to avoid duplicate reports.
- For significant changes, open an issue first to discuss the scope.
- Keep changes focused. Avoid unrelated refactors or new dependencies.
- Do not commit credentials, personal data, private test results, or generated secrets.

## Development setup

This is a static browser application. It has no package manager or build step.

1. Fork and clone the repository.
2. Run a local HTTP server from the project root (for example, `python -m http.server 8000`).
3. Open `http://localhost:8000` in a modern browser.
4. Test both Bengali and English UI states.

## Quality expectations

- Preserve the existing bilingual experience and responsive layout.
- Keep the app usable on Android Chrome and desktop browsers.
- Preserve the privacy-first, no-account, no-telemetry architecture.
- Treat third-party test servers as unreliable external dependencies; handle failures clearly.
- Do not fabricate or simulate measured network results.
- Avoid adding dependencies unless there is a clear, documented need.
- Keep accessibility in mind: semantic HTML, keyboard access, visible focus, and useful labels.
- Update documentation when behavior, limitations, or setup instructions change.

## Pull request checklist

- [ ] The change solves a clearly described problem.
- [ ] Existing features and relative GitHub Pages paths are preserved.
- [ ] Bengali and English labels are checked where relevant.
- [ ] Mobile and desktop layouts are checked where relevant.
- [ ] Error, offline, and cancellation behavior is considered.
- [ ] No secrets, private data, or unnecessary dependencies are included.
- [ ] Documentation is updated.
- [ ] The repository validation workflow passes.

## Commit and pull request guidance

Use clear, descriptive commit messages. In the pull request description, explain the motivation, implementation, testing performed, and any known limitations. Include screenshots for visible UI changes when practical.

By submitting a contribution, you agree that it may be reviewed and that maintainers may request changes before merging.
