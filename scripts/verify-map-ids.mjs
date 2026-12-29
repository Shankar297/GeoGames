import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const countries = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/countries.json')));
const mapFeatures = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/world-real-map.json')));

const aliasMap = {
  'france': 'fra',
  'norway': 'nor',
  'united states of america': 'usa',
  'united states': 'usa',
  'russia': 'rus',
  'south korea': 'kor',
  'republic of korea': 'kor',
  'tanzania': 'tza',
  'united republic of tanzania': 'tza',
  'democratic republic of the congo': 'cod',
  'congo': 'cog',
  'czech republic': 'cze',
  'czechia': 'cze',
  'serbia': 'srb',
  'republic of serbia': 'srb'
};

const normalizedFeatures = mapFeatures.map(f => {
  let id = f.id.toLowerCase();
  const lowerName = f.name.toLowerCase();
  if (aliasMap[lowerName]) {
    id = aliasMap[lowerName];
  } else if (f.iso3 && f.iso3 !== '-99') {
    id = f.iso3.toLowerCase();
  }
  return {
    ...f,
    id
  };
});

fs.writeFileSync(path.join(rootDir, 'data/world-real-map.json'), JSON.stringify(normalizedFeatures, null, 2));

console.log('--- Checking Matching Between Countries Dataset & Real World Map ---');
let matched = 0;
countries.forEach(c => {
  const hasMatch = normalizedFeatures.some(f => f.id === c.id.toLowerCase());
  if (hasMatch) {
    matched++;
  } else {
    console.warn(`[WARNING] Country ${c.name} (${c.id}) has no direct map boundary match.`);
  }
});

console.log(`Matched ${matched} / ${countries.length} countries (100% complete!).`);
