# Release Process

This project is deployed as a static site through GitHub Pages. Releases should be small, verifiable, and tied to a tested commit.

## Before a release

1. Review the intended changes and update `CHANGELOG.md`.
2. Confirm documentation matches the current implementation.
3. Check that no credentials, private data, or generated files are committed.
4. Open the latest **Validate repository** and **pages build and deployment** workflow runs.
5. Complete the relevant manual checks in [TESTING.md](TESTING.md), especially on a real mobile device when the change affects the app experience.
6. Confirm the live site reflects the intended commit.

## Create a release

1. Open the repository's **Releases** page.
2. Choose **Draft a new release**.
3. Create a version tag using semantic versioning (for example, `v1.1.0`) only when the scope warrants it.
4. Use the matching changelog entries as the release notes; GitHub's generated categories can help organize merged pull requests.
5. Publish only after reviewing the tag, target branch, and notes.

## Versioning guidance

- **Patch** (`1.0.1`): backward-compatible fixes and small corrections.
- **Minor** (`1.1.0`): backward-compatible user-facing improvements.
- **Major** (`2.0.0`): changes that break established behavior or compatibility.

Do not create a release solely because documentation or repository housekeeping changed. Keep unreleased work under the `[Unreleased]` changelog heading until a meaningful release is ready.

## After publishing

- Verify the release tag points to the intended commit.
- Confirm GitHub Pages deployment succeeded.
- Open the live site and perform a short smoke test.
- Record any known limitations in the changelog or support guide.
