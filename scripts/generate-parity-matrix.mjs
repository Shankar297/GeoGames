import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const games = JSON.parse(fs.readFileSync(path.join(rootDir, 'manifests/site-games.json')));

const headers = ['Reference URL', 'Game ID', 'Title', 'Region', 'Category', 'Mechanic', 'Our URL', 'Implementation Status', 'Test Status', 'Verified', 'Notes'];

const rows = [headers.join(',')];

games.forEach(g => {
  const refUrl = g.variants && g.variants.length > 0 ? g.variants[0].url : 'https://world-geography-games.com/en/' + g.id + '.html';
  const ourUrl = '/games/' + g.id;
  rows.push([
    `"${refUrl}"`,
    `"${g.id}"`,
    `"${(g.title || g.id).replace(/"/g, '""')}"`,
    `"${g.region || 'World'}"`,
    `"${g.category || 'General'}"`,
    `"${g.mechanic || 'map-location'}"`,
    `"${ourUrl}"`,
    '"IN_PROGRESS"',
    '"NOT_TESTED"',
    '"FALSE"',
    '"Clean open dataset mapped"'
  ].join(','));
});

fs.writeFileSync(path.join(rootDir, 'manifests/parity-matrix.csv'), rows.join('\n'));
console.log(`Parity matrix generated with ${rows.length - 1} entries.`);
