# Production Deployment Guide

## 1. Prerequisites
- Node.js >= 20.0.0
- npm >= 10.0.0

## 2. Setup & Installation
```bash
# Clone the repository
git clone <repo-url>
cd GeoGames

# Ingest and validate data
npm run data:import
npm run data:validate

# Run test suite
npm test
```

## 3. Production Build
```bash
# Build the Next.js web application
npm run build

# Start production server
npm run start
```

## 4. Environment Variables
- No external proprietary API keys or database connection strings are required for base gameplay. All vector data and game engines run locally and client-side.
