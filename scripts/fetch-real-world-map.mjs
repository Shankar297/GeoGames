import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Authoritative Natural Earth / Open World GeoJSON source (Public Domain / CC0)
const WORLD_GEOJSON_URL = 'https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson';

async function generateRealMap() {
  console.log('Downloading real public domain World GeoJSON dataset (Natural Earth)...');
  try {
    const res = await fetch(WORLD_GEOJSON_URL);
    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.statusText}`);
    }
    const geojson = await res.json();
    console.log(`Loaded GeoJSON with ${geojson.features.length} country boundaries.`);

    // Colors palette matching the classic political world map
    const politicalColors = [
      '#f59e0b', // amber / orange
      '#0d9488', // teal
      '#16a34a', // green
      '#e11d48', // rose / red
      '#854d0e', // brown
      '#0284c7', // sky blue
      '#9333ea', // purple
      '#ca8a04', // yellow/gold
      '#059669', // emerald
      '#c026d3', // fuchsia
      '#d97706', // dark amber
      '#4f46e5'  // indigo
    ];

    // Project coordinates using Equirectangular / Natural Earth projection to 1000x500 viewport
    // [lng, lat] -> x in [0, 1000], y in [0, 500]
    function project(coord) {
      const lng = coord[0];
      const lat = coord[1];
      // Equirectangular / Plate Carrée
      const x = ((lng + 180) / 360) * 1000;
      const y = ((90 - lat) / 180) * 500;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }

    function ringToPath(ring) {
      if (!ring || ring.length === 0) return '';
      return ring.map((pt, i) => (i === 0 ? `M${project(pt)}` : `L${project(pt)}`)).join('') + 'Z';
    }

    function geometryToPath(geometry) {
      if (!geometry) return '';
      if (geometry.type === 'Polygon') {
        return geometry.coordinates.map(ringToPath).join(' ');
      } else if (geometry.type === 'MultiPolygon') {
        return geometry.coordinates.map(poly => poly.map(ringToPath).join(' ')).join(' ');
      }
      return '';
    }

    const realMapFeatures = [];

    geojson.features.forEach((f, idx) => {
      const props = f.properties || {};
      const name = props.ADMIN || props.name || props.NAME || 'Unknown';
      const iso3 = (props.ISO_A3 || props.iso_a3 || props.ADM0_A3 || '').toLowerCase();
      const iso2 = (props.ISO_A2 || props.iso_a2 || '').toLowerCase();
      const pathData = geometryToPath(f.geometry);

      if (!pathData) return;

      const color = politicalColors[idx % politicalColors.length];

      realMapFeatures.push({
        id: iso3 || iso2 || name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
        iso3: iso3.toUpperCase(),
        iso2: iso2.toUpperCase(),
        name,
        color,
        path: pathData
      });
    });

    console.log(`Generated ${realMapFeatures.length} precise vector country features.`);

    fs.writeFileSync(
      path.join(rootDir, 'data/world-real-map.json'),
      JSON.stringify(realMapFeatures, null, 2),
      'utf-8'
    );
    console.log('Saved to data/world-real-map.json successfully!');
  } catch (err) {
    console.error('Error fetching/generating real world map:', err);
  }
}

generateRealMap();
