# Security Policy

## Supported versions

Security fixes are intended for the latest code on the default branch. This is a small static web application and does not currently publish a formal version-support matrix.

## Reporting a vulnerability

Please do not publish exploitable vulnerability details in a public issue.

If GitHub's **Private vulnerability reporting** is enabled for this repository, use it. Otherwise, contact the repository maintainer through their GitHub profile and request a private channel before sharing technical details.

Please include, where possible:

- A concise description and potential impact.
- Affected URL, file, browser, and version/commit.
- Reproduction steps or a minimal proof of concept.
- Any suggested mitigation.

Do not include real passwords, access tokens, personal information, or other people's data in a report.

## Scope and design notes

The application is a static client-side PWA. It has no project-owned authentication service, backend database, or server-side account system. It does communicate with public third-party LibreSpeed servers for measurements. Reports involving third-party infrastructure should be directed to the relevant operator as well.

Please allow reasonable time for investigation and a fix before public disclosure. This policy is guidance, not a guarantee of a particular response or remediation timeline.
