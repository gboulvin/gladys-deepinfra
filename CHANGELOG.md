# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [1.1.1] - 2026-12-24

### Security

- Runtime dependency `ws` updated to 8.23.4 (GHSA-37g9-w4hg-h9qr: memory exhaustion through unbounded automatic pong replies).

## [1.1.0] - 2026-12-16

### Added

- DeepInfra AI provider (manifest `type: "ai"`): every Gladys AI request is answered by DeepInfra's OpenAI-compatible API, with a chat model, a fast model for the intent router and a temperature setting.
- Real descriptions of the integration in English, French, German and Spanish.
- Cover image drawn for the integration.

### Removed

- The template's demo devices, weather driver, scene triggers/actions and widget (an AI provider has none of them).

### Changed

- The SDK is at its latest version (0.16.1, already the one in use).

[Unreleased]: https://github.com/gboulvin/gladys-deepinfra/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/gboulvin/gladys-deepinfra/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/gboulvin/gladys-deepinfra/releases/tag/v1.1.0
