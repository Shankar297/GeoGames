# Functional Requirements Document

## 1. Product Purpose
The platform is an open-source, accessible, multilingual interactive geography learning web application providing rich map-based quiz games, administrative subdivision exploration, physical geography challenges, and deterministic daily quizzes.

## 2. Core Game Engine Mechanics
- **Map Location Quizzes**: Interactive SVG/Canvas vector polygons with hover feedback, multi-attempt tolerance (up to 3 tries), correct polygon illumination, and auto-zoom centering.
- **Capital Identification**: Dual-mode quizzing supporting direct map selection and 4-option rapid choice.
- **Flag Recognition**: High-definition vector SVG flag quizzes mapped to world countries and regional territories.
- **Subdivision Explorer**: In-depth state/province/region quizzes for major federal and regional nations (US, Canada, Brazil, Germany, France, Spain, Italy, Japan, Australia, UK).
- **Physical Features**: Point and path identification for rivers, mountain ranges, peaks, volcanoes, seas, lakes, straits, deserts, and islands.

## 3. Localization & Accessibility
- **WCAG 2.2 AA Compliance**: Semantic HTML5, full keyboard navigation (Tab/Enter/Arrow selection), ARIA live announcement for screen readers, high-contrast visual cues, minimum 44x44px touch targets.
- **8 Locales**: English (en), Spanish (es), German (de), French (fr), Dutch (nl), Bosnian (ba/bs), Polish (pl), Arabic (ar - RTL layout).

## 4. User Progress & Daily Challenge
- **Anonymous Local Storage**: Stores stars, high scores, accuracy percentage, completed game IDs, and daily streak.
- **Seeded Daily Challenge**: Deterministic pseudorandom daily puzzle generated from UTC date seed, identical for all global players.
