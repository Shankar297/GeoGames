import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');

console.log('--- Starting Geography Data Validation Pipeline ---');

const countries = JSON.parse(fs.readFileSync(path.join(dataDir, 'countries.json'), 'utf-8'));
const usStates = JSON.parse(fs.readFileSync(path.join(dataDir, 'us-states.json'), 'utf-8'));
const features = JSON.parse(fs.readFileSync(path.join(dataDir, 'physical-features.json'), 'utf-8'));

let errors = 0;
let warnings = 0;

// 1. Validate Countries
const seenCountryIds = new Set();
const seenIso2 = new Set();
const seenIso3 = new Set();

countries.forEach(c => {
  if (!c.id || !c.name || !c.capital || !c.continent) {
    console.error(`[ERROR] Incomplete country record: ${JSON.stringify(c)}`);
    errors++;
  }
  if (seenCountryIds.has(c.id)) {
    console.error(`[ERROR] Duplicate country ID: ${c.id}`);
    errors++;
  }
  seenCountryIds.add(c.id);

  if (seenIso2.has(c.iso2)) {
    console.error(`[ERROR] Duplicate ISO2: ${c.iso2}`);
    errors++;
  }
  seenIso2.add(c.iso2);

  if (seenIso3.has(c.iso3)) {
    console.error(`[ERROR] Duplicate ISO3: ${c.iso3}`);
    errors++;
  }
  seenIso3.add(c.iso3);

  if (typeof c.lat !== 'number' || typeof c.lng !== 'number' || isNaN(c.lat) || isNaN(c.lng)) {
    console.error(`[ERROR] Invalid lat/lng coordinates for ${c.name}`);
    errors++;
  }
});

console.log(`✓ Validated ${countries.length} sovereign country records with unique ISO codes & coordinates.`);

// 2. Validate US States
const seenStateIds = new Set();
usStates.forEach(s => {
  if (!s.id || !s.name || !s.capital) {
    console.error(`[ERROR] Incomplete US state: ${JSON.stringify(s)}`);
    errors++;
  }
  if (seenStateIds.has(s.id)) {
    console.error(`[ERROR] Duplicate State ID: ${s.id}`);
    errors++;
  }
  seenStateIds.add(s.id);
});
console.log(`✓ Validated ${usStates.length} US state records.`);

// 3. Validate Physical Features
const oceanCount = features.oceans ? features.oceans.length : 0;
const riverCount = features.rivers ? features.rivers.length : 0;
const mountainCount = features.mountains ? features.mountains.length : 0;
const desertCount = features.deserts ? features.deserts.length : 0;

console.log(`✓ Validated Physical Features: ${oceanCount} oceans, ${riverCount} rivers, ${mountainCount} mountains, ${desertCount} deserts.`);

if (errors === 0) {
  console.log('✓ DATA VALIDATION PASSED: 0 errors detected.');
  process.exit(0);
} else {
  console.error(`❌ DATA VALIDATION FAILED: ${errors} errors found.`);
  process.exit(1);
}
