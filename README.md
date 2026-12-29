# GeoGames - Open Geography Learning & Game Platform

An open-source, production-ready interactive geography learning platform featuring functional parity with leading geography quiz platforms, built with modern web technologies, 100% clean/open geospatial data, and accessible UI.

## Architecture
- **Framework**: Next.js (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Game Engine**: Reusable SVG/Canvas reactive game engine
- **Data & Maps**: Natural Earth, OpenStreetMap/GeoJSON, GeoNames, Wikidata, Public Domain SVG Flags
- **Localization**: English, Español, Deutsch, Français, Nederlands, Bosanski, Polski, العربية
- **Testing**: Vitest, Playwright

## Project Structure
- `/reference-analysis`: Comprehensive technical and functional reverse-engineering documentation.
- `/data-research`: Authoritative open dataset mapping, licensing, and schema definitions.
- `/crawl`: Automated reconnaissance crawlers, raw metadata, and URL trees.
- `/manifests`: Source of truth manifests for pages, games, categories, languages, and parity matrix.
- `/docs`: Architecture specifications, database schemas, risk registers, and decision logs.
- `/packages`: Modular packages (`@geogames/engine`, `@geogames/geo-data`, `@geogames/ui`).
- `/apps/web`: Next.js production web application.
- `/data`: Normalized, validated JSON/GeoJSON datasets.
- `/scripts`: Data ingestion, normalization, validation, and parity reporting automation.
- `/tests`: Unit, integration, and E2E Playwright test suites.

## Status
Track progress across all 45 phases in `/docs/PROJECT_STATUS.md`.
