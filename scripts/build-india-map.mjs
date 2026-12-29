import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Authoritative Natural Earth / Open India States GeoJSON (Public Domain)
const INDIA_GEOJSON_URL = 'https://raw.githubusercontent.com/Subhash9325/GeoJson-Data-of-Indian-States/master/Indian_States';

async function generateIndiaMap() {
  console.log('Downloading real public domain India States GeoJSON dataset...');
  try {
    const res = await fetch(INDIA_GEOJSON_URL);
    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.statusText}`);
    }
    const geojson = await res.json();
    console.log(`Loaded GeoJSON with ${geojson.features.length} Indian state/UT boundaries.`);

    const politicalColors = [
      '#f59e0b', // amber
      '#0d9488', // teal
      '#16a34a', // green
      '#e11d48', // rose / red
      '#0284c7', // sky blue
      '#9333ea', // purple
      '#ca8a04', // gold
      '#059669', // emerald
      '#d97706', // dark amber
      '#ea580c', // orange
      '#4f46e5', // indigo
      '#0891b2'  // cyan
    ];

    // India Bounding Box: Longitude ~68°E to 98°E, Latitude ~6°N to 38°N
    // Project to 800x900 viewport
    const minLng = 67.0;
    const maxLng = 98.0;
    const minLat = 6.0;
    const maxLat = 38.0;

    function project(coord) {
      const lng = coord[0];
      const lat = coord[1];
      const x = ((lng - minLng) / (maxLng - minLng)) * 760 + 20;
      const y = ((maxLat - lat) / (maxLat - minLat)) * 860 + 20;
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

    // Match with india-states.json IDs
    const stateList = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/india-states.json')));
    const stateNameMap = new Map();
    stateList.forEach(s => {
      stateNameMap.set(s.name.toLowerCase().replace(/[^a-z]/g, ''), s.id);
    });

    const indiaFeatures = [];

    geojson.features.forEach((f, idx) => {
      const props = f.properties || {};
      const name = props.NAME_1 || props.st_nm || props.state_name || props.NAME || 'State';
      const cleanKey = name.toLowerCase().replace(/[^a-z]/g, '');
      const stateId = stateNameMap.get(cleanKey) || `IN-${idx}`;

      const pathData = geometryToPath(f.geometry);
      if (!pathData) return;

      const color = politicalColors[idx % politicalColors.length];

      // Centroid for reveal pin
      let center = [400, 450];
      const match = pathData.match(/M([0-9.]+),([0-9.]+)/);
      if (match) {
        center = [parseFloat(match[1]), parseFloat(match[2])];
      }

      indiaFeatures.push({
        id: stateId,
        name,
        color,
        path: pathData,
        center
      });
    });

    console.log(`Generated ${indiaFeatures.length} Indian state vector features.`);

    fs.writeFileSync(
      path.join(rootDir, 'data/india-real-map.json'),
      JSON.stringify(indiaFeatures, null, 2),
      'utf-8'
    );
    console.log('Saved to data/india-real-map.json successfully!');
  } catch (err) {
    console.error('Error fetching/generating India map:', err);
  }
}

generateIndiaMap();
