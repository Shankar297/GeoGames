import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const districtMaps = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/india-districts-map.json')));
const stateDistricts = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/india-state-districts.json')));

const updatedStateDistricts = {};

Object.entries(districtMaps).forEach(([stateCode, features]) => {
  const existingState = stateDistricts[stateCode] || {
    stateName: stateCode,
    capital: 'Capital',
    districts: []
  };

  const syncedDistricts = features.map(f => ({
    id: f.id,
    name: f.name,
    hq: f.name,
    lat: f.center[1],
    lng: f.center[0]
  }));

  updatedStateDistricts[stateCode] = {
    ...existingState,
    districts: syncedDistricts
  };
});

fs.writeFileSync(
  path.join(rootDir, 'data/india-state-districts.json'),
  JSON.stringify(updatedStateDistricts, null, 2),
  'utf-8'
);

console.log('Synchronized state district lists with authentic GeoJSON maps!');
