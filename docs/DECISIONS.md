# Architecture & Design Decisions Log (ADR)

## ADR-001: Independent Implementation & Zero Proprietary Asset Reuse
- **Status**: Accepted
- **Context**: Reconstructing the functionality of the reference website while strictly honoring copyright and license terms.
- **Decision**: No HTML, CSS, Phaser JS, graphics, logos, ad tags, or tracking code from the reference website will be copied. All UI is built from scratch; all GIS vectors, entity metadata, flags, and game engines use clean, open-source/public-domain datasets (Natural Earth, OpenStreetMap/GeoJSON, GeoNames, Wikidata, SVG flag repos under CC0/MIT).

## ADR-002: Modular Monorepo Architecture
- **Status**: Accepted
- **Context**: Need separation of concerns between raw data pipelines, GIS transformations, game state machine/engine, and frontend web presentation.
- **Decision**: Use npm workspaces with `@geogames/engine` (pure TypeScript state engine), `@geogames/geo-data` (spatial datasets & normalizers), and `apps/web` (Next.js 15+ App Router application).

## ADR-003: Vector Map Rendering Approach
- **Status**: Accepted
- **Context**: Need crisp, interactive, high-performance, responsive map interactions for desktop and mobile without heavy external tile server dependencies for core quiz mechanics.
- **Decision**: Use responsive SVG vector rendering and D3-geo projection pipelines with optimized TopoJSON/GeoJSON polygons. This guarantees instant load times, zero latency, offline capability, and crisp scaling on high-DPI displays.

## ADR-004: i18n & Localization Architecture
- **Status**: Accepted
- **Context**: Reference website supports multiple languages (`en`, `es`, `de`, `fr`, `nl`, `ba`/`bs`, `pl`, `ar`).
- **Decision**: Adopt a dictionary-based translation system for UI labels, game instructions, geographic entity names, and URL slugs, supporting Right-To-Left (RTL) for Arabic.
