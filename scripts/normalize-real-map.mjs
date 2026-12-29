import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const countries = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/countries.json')));
const mapFeatures = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/world-real-map.json')));

// Name normalization map
const nameToId = new Map();
countries.forEach(c => {
  nameToId.set(c.name.toLowerCase().trim(), c.id.toLowerCase());
  nameToId.set(c.officialName.toLowerCase().trim(), c.id.toLowerCase());
  nameToId.set(c.iso3.toLowerCase().trim(), c.id.toLowerCase());
  nameToId.set(c.iso2.toLowerCase().trim(), c.id.toLowerCase());
});

// Specific aliases in Natural Earth dataset
const specialAliases = {
  'united states of america': 'usa',
  'united states': 'usa',
  'russian federation': 'rus',
  'russia': 'rus',
  'republic of korea': 'kor',
  'south korea': 'kor',
  'united republic of tanzania': 'tza',
  'democratic republic of the congo': 'cod',
  'congo': 'cog',
  'czechia': 'cze',
  'czech republic': 'cze',
  'the former yugoslav republic of macedonia': 'mkd',
  'north macedonia': 'mkd',
  'united kingdom': 'gbr',
  'england': 'gbr',
  'great britain': 'gbr'
};

Object.entries(specialAliases).forEach(([k, v]) => nameToId.set(k, v));

const processedFeatures = mapFeatures.map(f => {
  const cleanName = f.name.toLowerCase().trim();
  let matchedId = nameToId.get(cleanName) || f.id.toLowerCase();

  return {
    ...f,
    id: matchedId
  };
});

fs.writeFileSync(path.join(rootDir, 'data/world-real-map.json'), JSON.stringify(processedFeatures, null, 2));

console.log('--- Matching Check ---');
let matchedCount = 0;
countries.forEach(c => {
  const found = processedFeatures.some(f => f.id === c.id.toLowerCase());
  if (found) {
    matchedCount++;
  } else {
    console.warn(`[MISSING] ${c.name} (${c.id})`);
  }
});

console.log(`Matched: ${matchedCount} / ${countries.length} (${((matchedCount/countries.length)*100).toFixed(1)}%)`);
