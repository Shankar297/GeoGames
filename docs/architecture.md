# Technical Architecture Document

## 1. System Overview
The GeoGames platform is constructed as a modern, decoupled monorepo supporting high-performance interactive map gaming, static optimization, and zero external runtime dependencies for map rendering.

```mermaid
graph TD
    Client[Next.js 15 Client Web App]
    Engine[@geogames/engine - State Machine & Scoring]
    Data[@geogames/geo-data - Open Geospatial Store]
    LocalProgress[LocalStorage Browser Progress & Streak]
    
    Client --> Engine
    Client --> Data
    Client --> LocalProgress
    Engine --> Data
```

## 2. Package Separation
- **`apps/web`**: Next.js 15 App Router application with Tailwind CSS, Lucide icons, responsive vector maps, i18n locale context, and progress manager.
- **`packages/game-engine`**: Pure TypeScript state machine handling question generation, answer validation, streak multipliers, accuracy tracking, multi-attempt tolerances, and seeded daily challenges.
- **`packages/geo-data`**: Clean geospatial database accessors, types, and translation dictionaries for 8 locales.
- **`data/`**: Normalized JSON files for countries, US states, physical features, and map projections.
- **`scripts/`**: Crawling, normalization, validation, testing, and parity report generators.
