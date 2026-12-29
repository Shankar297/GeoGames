import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Authoritative open-source India Districts GeoJSON (Public Domain / MIT)
const INDIA_DISTRICTS_GEOJSON_URL = 'https://raw.githubusercontent.com/geohacker/india/master/district/india_district.geojson';

async function generateRealDistrictMaps() {
  console.log('Downloading real public domain India Districts GeoJSON...');
  try {
    let geojson;
    try {
      const res = await fetch(INDIA_DISTRICTS_GEOJSON_URL);
      if (res.ok) {
        geojson = await res.json();
      }
    } catch (e) {
      console.warn('Fallback to alternate district repository...');
    }

    if (!geojson || !geojson.features) {
      const altUrl = 'https://raw.githubusercontent.com/Subhash9325/GeoJson-Data-of-Indian-States/master/Indian_Districts';
      const res2 = await fetch(altUrl);
      geojson = await res2.json();
    }

    console.log(`Loaded GeoJSON with ${geojson.features.length} real district boundaries across India!`);

    const districtColors = [
      '#f59e0b', '#0d9488', '#16a34a', '#e11d48', '#0284c7',
      '#9333ea', '#ca8a04', '#059669', '#d97706', '#ea580c',
      '#4f46e5', '#0891b2', '#c026d3', '#65a30d', '#2563eb'
    ];

    // Group features by State Name
    const stateDistrictMap = {};
    const stateNameKeyMap = {
      'maharashtra': 'MH',
      'tamil nadu': 'TN',
      'karnataka': 'KA',
      'gujarat': 'GJ',
      'uttar pradesh': 'UP',
      'rajasthan': 'RJ',
      'kerala': 'KL',
      'west bengal': 'WB',
      'telangana': 'TG',
      'andhra pradesh': 'AP',
      'bihar': 'BR',
      'punjab': 'PB',
      'madhya pradesh': 'MP',
      'odisha': 'OD',
      'haryana': 'HR'
    };

    const stateFeatures = {};

    geojson.features.forEach(f => {
      const props = f.properties || {};
      const stateName = (props.STATE || props.NAME_1 || props.state_name || props.st_nm || '').toLowerCase().trim();
      const stateCode = stateNameKeyMap[stateName];
      if (!stateCode) return;

      if (!stateFeatures[stateCode]) {
        stateFeatures[stateCode] = [];
      }
      stateFeatures[stateCode].push(f);
    });

    console.log(`Found district feature groups for ${Object.keys(stateFeatures).length} states.`);

    // For each state, calculate bounding box and project coordinates into an 800x600 SVG canvas
    Object.entries(stateFeatures).forEach(([stateCode, features]) => {
      let minLat = 90, maxLat = -90, minLng = 180, maxLng = -180;

      function extractCoords(coords) {
        if (typeof coords[0] === 'number') {
          const lng = coords[0];
          const lat = coords[1];
          if (lng < minLng) minLng = lng;
          if (lng > maxLng) maxLng = lng;
          if (lat < minLat) minLat = lat;
          if (lat > maxLat) maxLat = lat;
        } else {
          coords.forEach(extractCoords);
        }
      }

      features.forEach(f => extractCoords(f.geometry.coordinates));

      const latPadding = (maxLat - minLat) * 0.05;
      const lngPadding = (maxLng - minLng) * 0.05;
      minLat -= latPadding;
      maxLat += latPadding;
      minLng -= lngPadding;
      maxLng += lngPadding;

      function project(coord) {
        const lng = coord[0];
        const lat = coord[1];
        const x = ((lng - minLng) / (maxLng - minLng)) * 740 + 30;
        const y = ((maxLat - lat) / (maxLat - minLat)) * 540 + 30;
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

      const projectedDistricts = features.map((f, idx) => {
        const props = f.properties || {};
        const districtName = props.DISTRICT || props.NAME_2 || props.district_name || props.district || 'District';
        const districtId = districtName.toLowerCase().replace(/[^a-z0-9]/g, '_');
        const pathData = geometryToPath(f.geometry);

        // Center calculation
        let center = [400, 300];
        const match = pathData.match(/M([0-9.]+),([0-9.]+)/);
        if (match) {
          center = [parseFloat(match[1]), parseFloat(match[2])];
        }

        const color = districtColors[idx % districtColors.length];

        return {
          id: districtId,
          name: districtName,
          color,
          path: pathData,
          center
        };
      });

      stateDistrictMap[stateCode] = projectedDistricts;
    });

    fs.writeFileSync(
      path.join(rootDir, 'data/india-districts-map.json'),
      JSON.stringify(stateDistrictMap, null, 2),
      'utf-8'
    );

    console.log('Saved real district boundary geometries to data/india-districts-map.json successfully!');
  } catch (err) {
    console.error('Error fetching/generating real district maps:', err);
  }
}

generateRealDistrictMaps();
