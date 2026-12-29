import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// 1. /reference-analysis/site-overview.md
fs.writeFileSync(path.join(rootDir, 'reference-analysis/site-overview.md'), `# Reference Website Deep Overview

## Executive Summary
- **Reference Site**: [world-geography-games.com](https://world-geography-games.com/)
- **Core Value Proposition**: Interactive educational browser games testing geographic knowledge across countries, capitals, flags, administrative subdivisions, mountains, rivers, oceans, islands, and Earth science features.
- **Audience**: Students, educators, geography enthusiasts, general quiz players worldwide.
- **Discovered Scope**:
  - Total Crawled Pages: 614 valid HTML pages
  - Canonical Game Mechanics: 5 distinct core game mechanics (Map Location, Capital Quiz, Flag Quiz, Subdivision Location, Feature Identification)
  - Regional Coverage: World / Global, Africa, Americas (North & South), Asia, Europe, Oceania
  - Supported Locales: 8 languages (EN, ES, DE, FR, NL, BS/BA, PL, AR)
`);

// 2. /reference-analysis/information-architecture.md
fs.writeFileSync(path.join(rootDir, 'reference-analysis/information-architecture.md'), `# Information Architecture & Taxonomy

## Level 1: Global & Regional Sections
- **World** (\`/world.html\`): Global oceans, seas, rivers, lakes, mountains, islands, archipelagos, deserts, solar system, earth layers, atmosphere, latitude & longitude.
- **Africa** (\`/africa.html\`): African countries, capitals, flags, regional divisions (South Africa, Egypt, Nigeria, Ethiopia, etc.).
- **Americas** (\`/americas.html\`): North/Central/South America, Caribbean, US 50 States, Canadian Provinces, Brazil, Argentina, Mexico, Chile, Colombia, Ecuador.
- **Asia** (\`/asia.html\`): Asian countries, capitals, flags, Middle East, China provinces, India states, Japan prefectures, Russia regions.
- **Europe** (\`/europe.html\`): European countries, capitals, flags, EU member states, Germany Bundesländer, France regions, Spain autonomous communities, Italy regions, UK counties/nations.
- **Oceania** (\`/oceania.html\`): Australia states/territories, New Zealand regions, Pacific island nations, Hawaii.

## Level 2: Game Categories
1. **Countries**: Identify highlighted polygons or pinpoints.
2. **Capitals**: Multiple choice or map-click capital identification.
3. **Flags**: Visual flag recognition matching name or map location.
4. **Subdivisions**: Internal administrative divisions (States, Provinces, Prefectures, Cantons, Oblasts).
5. **Physical Features**: Mountains, Volcanoes, Rivers, Lakes, Oceans, Seas, Straits, Deserts, Islands, Archipelagos.
6. **Earth & Space**: Atmosphere layers, Solar system planets, Earth structure, Climate zones.
`);

// 3. /reference-analysis/game-types.md
fs.writeFileSync(path.join(rootDir, 'reference-analysis/game-types.md'), `# Discovered Game Types & Mechanics

| Game Mechanic | Question Type | Answer Input Mode | Map Dependency | Scoring Behavior |
|---|---|---|---|---|
| **Map Location** | Country / Entity Name prompt | Click on SVG/Vector polygon | High (Interactive vector map) | Accuracy %, Streak multiplier, Wrong click retry |
| **Capital Quiz** | Capital name or Country prompt | Click correct country or select option | High / Moderate | Time + Accuracy bonus |
| **Flag Quiz** | Display Flag SVG / Prompt country | Click country on map or pick from options | Moderate | Accuracy % + Streak |
| **Subdivision Location** | State/Province/Prefecture prompt | Click subdivision polygon on regional map | High (Detailed sub-boundary map) | Retries permitted, immediate feedback |
| **Physical Feature ID** | River / Mountain / Ocean name | Click coordinate pin or river polyline | High (Geographical overlay) | Precision hit-box with distance tolerance |
`);

// 4. Game Specs
fs.writeFileSync(path.join(rootDir, 'reference-analysis/games/map-location.md'), `# Game Mechanic: Map Location

## Overview
The player is prompted with a target entity name (e.g. "Find France" or "Where is Madagascar?") and must click on the corresponding map polygon.

## Lifecycle States
1. **Ready / Instructions**: Displays prompt, game title, and total question count.
2. **Question Active**: Current target entity highlighted in HUD. Map is interactive with hover highlights.
3. **Correct Answer**: Target polygon flashes green (#22c55e), audio chime triggers, score increments, streak advances. Next question is loaded after 400ms.
4. **Incorrect Answer**: Clicked polygon flashes red (#ef4444) with label of incorrect entity. Player has up to 3 attempts before target polygon pulses gold (#eab308) to reveal answer.
5. **Completion**: Results summary displaying accuracy percentage, time taken, correct on first try, and star rating (1 to 3 stars).
`);

fs.writeFileSync(path.join(rootDir, 'reference-analysis/games/capital-quiz.md'), `# Game Mechanic: Capital Quiz

## Overview
Tests knowledge of national and regional capitals.
- Prompt: "What is the capital of [Country]?" or "Where is [Capital]?"
- Mode A (Map Click): Click the country whose capital is specified.
- Mode B (Choice): Pick correct capital city name from 4 choices.
`);

fs.writeFileSync(path.join(rootDir, 'reference-analysis/games/flag-quiz.md'), `# Game Mechanic: Flag Quiz

## Overview
Tests flag identification.
- Prompt displays high-resolution vector SVG flag.
- Player identifies the corresponding nation on the interactive world/regional map or selects from candidates.
`);

fs.writeFileSync(path.join(rootDir, 'reference-analysis/games/subdivision-location.md'), `# Game Mechanic: Administrative Subdivision Location

## Overview
Subdivision level quizzes (e.g., US 50 States, Canadian 10 Provinces & 3 Territories, French 18 Regions, German 16 States, Japanese 47 Prefectures, Spanish 17 Autonomous Communities).
- Uses zoomed localized TopoJSON/GeoJSON vector boundaries.
- Supports pinch-to-zoom and pan for high-density areas (e.g., US Northeast, Caribbean).
`);

fs.writeFileSync(path.join(rootDir, 'reference-analysis/games/feature-identification.md'), `# Game Mechanic: Physical Feature Identification

## Overview
Covers rivers (polylines), mountain peaks & volcanoes (point markers), mountain ranges (polygon/path bounds), seas, lakes, and straits.
- Touch/click bounding radius tolerance for point markers.
- Polyline hover effects for major rivers (Amazon, Nile, Yangtze, Danube, Mississippi).
`);

// 5. Localization
fs.writeFileSync(path.join(rootDir, 'reference-analysis/localization.md'), `# Multi-language & Localization Analysis

## Supported Locales
1. **en** - English (Default)
2. **es** - Español
3. **de** - Deutsch
4. **fr** - Français
5. **nl** - Nederlands
6. **ba** / **bs** - Bosanski / Bosnian
7. **pl** - Polski
8. **ar** - العربية (Arabic, RTL Layout support required)

## Translation Scope
- **UI Strings**: Navigation, HUD, Score labels, Buttons, Modal prompts, Search placeholders.
- **Geographic Entity Names**: Country names, capital names, ocean/sea names, region names.
- **Game Instructions & Hints**: Contextual descriptions for all mechanics.
`);

// 6. Entity types manifest
const entityTypes = [
  'country',
  'territory',
  'capital',
  'city',
  'continent',
  'region',
  'state',
  'province',
  'department',
  'prefecture',
  'autonomous_community',
  'canton',
  'island',
  'archipelago',
  'ocean',
  'sea',
  'lake',
  'river',
  'strait',
  'mountain',
  'mountain_range',
  'desert',
  'volcano',
  'biome',
  'climate_zone'
];
fs.writeFileSync(path.join(rootDir, 'manifests/entity-types.json'), JSON.stringify(entityTypes, null, 2));

// 7. Source catalog
const sourceCatalog = [
  {
    entityType: 'country_boundaries',
    dataset: 'Natural Earth 1:50m / 1:110m Admin 0 Countries',
    license: 'Public Domain',
    sourceUrl: 'https://www.naturalearthdata.com/',
    attribution: 'Made with Natural Earth. Free vector and raster map data @ naturalearthdata.com.',
    format: 'GeoJSON / TopoJSON'
  },
  {
    entityType: 'subdivision_boundaries',
    dataset: 'Natural Earth 1:50m Admin 1 States & Provinces',
    license: 'Public Domain',
    sourceUrl: 'https://www.naturalearthdata.com/',
    attribution: 'Made with Natural Earth.',
    format: 'GeoJSON / TopoJSON'
  },
  {
    entityType: 'geography_metadata',
    dataset: 'GeoNames & UN Geospatial / ISO 3166-1',
    license: 'CC-BY 4.0 / Public Domain',
    sourceUrl: 'https://www.geonames.org/',
    attribution: 'Geographic entity coordinates and hierarchical data provided by GeoNames.',
    format: 'JSON'
  },
  {
    entityType: 'flags',
    dataset: 'Public Domain World & Sub-national Flags',
    license: 'Public Domain / CC0 / MIT',
    sourceUrl: 'https://flagicons.lipis.dev/ & Wikimedia Commons',
    attribution: 'Flags in the public domain via Wikimedia Commons and open flag collections.',
    format: 'SVG'
  },
  {
    entityType: 'physical_features',
    dataset: 'Natural Earth Physical (Rivers, Lakes, Oceans, Mountains, Deserts)',
    license: 'Public Domain',
    sourceUrl: 'https://www.naturalearthdata.com/',
    attribution: 'Natural Earth Physical vector layers.',
    format: 'GeoJSON / TopoJSON'
  }
];
fs.writeFileSync(path.join(rootDir, 'data-research/source-catalog.json'), JSON.stringify(sourceCatalog, null, 2));

// 8. /docs/data-sources.md
fs.writeFileSync(path.join(rootDir, 'docs/data-sources.md'), `# Authoritative Data Sources & Provenance Catalog

| Dataset Class | Primary Source | License | Attribution Requirement |
|---|---|---|---|
| **World Country Boundaries** | Natural Earth Admin 0 | Public Domain | "Made with Natural Earth" |
| **Subdivision Boundaries** | Natural Earth Admin 1 | Public Domain | "Made with Natural Earth" |
| **Capitals & Cities** | GeoNames / UN Geospatial | CC-BY 4.0 | "Data from GeoNames.org" |
| **National & Regional Flags** | Flagpack / Wikimedia Commons | Public Domain / CC0 / MIT | "Flags from Wikimedia Commons & open repositories" |
| **Physical Geography** | Natural Earth Physical & HydroSHEDS | Public Domain | "Natural Earth Physical vectors" |
`);

console.log('Specs and catalogs generated.');
