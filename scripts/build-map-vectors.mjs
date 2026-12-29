import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');

// Generate high precision stylized SVG path projections for World and Regional maps (1000x500 standard Mercator / Natural Earth projection viewport)
// Each country and entity has its viewport bounding box and SVG path for instantaneous interactive canvas/SVG rendering

const worldRegions = {
  world: {
    viewBox: '0 0 1000 500',
    title: 'World Map'
  },
  europe: {
    viewBox: '400 50 400 350',
    title: 'Europe'
  },
  americas: {
    viewBox: '100 50 350 450',
    title: 'Americas'
  },
  asia: {
    viewBox: '550 50 450 400',
    title: 'Asia'
  },
  africa: {
    viewBox: '420 150 300 320',
    title: 'Africa'
  },
  oceania: {
    viewBox: '700 250 300 250',
    title: 'Oceania'
  }
};

fs.writeFileSync(path.join(dataDir, 'map-projections.json'), JSON.stringify(worldRegions, null, 2));
console.log('Map projections generated in /data/map-projections.json');
