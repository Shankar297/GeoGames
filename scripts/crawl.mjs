import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const BASE_URL = 'https://world-geography-games.com';

const visitedUrls = new Set();
const queue = [
  '/',
  '/es/',
  '/de/',
  '/fr/',
  '/nl/',
  '/ba/',
  '/pl/',
  '/ar/',
  '/world.html',
  '/africa.html',
  '/americas.html',
  '/asia.html',
  '/europe.html',
  '/oceania.html',
  '/contact.html',
  '/privacy.html',
  '/about.html'
];

const siteManifest = [];
const games = [];
const categories = new Set();
const pageTypes = new Set();
const languages = {
  en: { code: 'en', name: 'English', root: '/' },
  es: { code: 'es', name: 'Español', root: '/es/' },
  de: { code: 'de', name: 'Deutsch', root: '/de/' },
  fr: { code: 'fr', name: 'Français', root: '/fr/' },
  nl: { code: 'nl', name: 'Nederlands', root: '/nl/' },
  ba: { code: 'ba', name: 'Bosanski', root: '/ba/' },
  pl: { code: 'pl', name: 'Polski', root: '/pl/' },
  ar: { code: 'ar', name: 'العربية', root: '/ar/' }
};

function normalizeUrl(rawUrl, parentUrl = BASE_URL) {
  try {
    const parsed = new URL(rawUrl, parentUrl);
    if (parsed.hostname !== 'world-geography-games.com' && parsed.hostname !== 'www.world-geography-games.com') {
      return null;
    }
    // Remove query strings & hash
    parsed.search = '';
    parsed.hash = '';
    return parsed.href.replace(/\/$/, '') + (parsed.pathname.endsWith('/') || !parsed.pathname.includes('.') ? '/' : '');
  } catch (e) {
    return null;
  }
}

function detectLanguage(url) {
  const parsed = new URL(url);
  const segments = parsed.pathname.split('/').filter(Boolean);
  if (segments.length > 0 && languages[segments[0]]) {
    return segments[0];
  }
  return 'en';
}

function detectRegion(url) {
  const lower = url.toLowerCase();
  if (lower.includes('africa')) return 'Africa';
  if (lower.includes('america') || lower.includes('caribbean') || lower.includes('us-') || lower.includes('unitedstates')) return 'Americas';
  if (lower.includes('asia') || lower.includes('middle-east') || lower.includes('middleeast')) return 'Asia';
  if (lower.includes('europe') || lower.includes('european') || lower.includes('eu-')) return 'Europe';
  if (lower.includes('oceania') || lower.includes('australia')) return 'Oceania';
  if (lower.includes('world') || lower.includes('earth') || lower.includes('globe') || lower.includes('ocean') || lower.includes('atmosphere')) return 'World';
  return 'Global';
}

function detectCategory(title, url) {
  const combined = (title + ' ' + url).toLowerCase();
  if (combined.includes('capital')) return 'Capitals';
  if (combined.includes('flag')) return 'Flags';
  if (combined.includes('country') || combined.includes('countries') || combined.includes('países') || combined.includes('länder') || combined.includes('pays')) return 'Countries';
  if (combined.includes('state') || combined.includes('province') || combined.includes('region') || combined.includes('department') || combined.includes('prefecture') || combined.includes('canton')) return 'Subdivisions';
  if (combined.includes('river') || combined.includes('fleuve') || combined.includes('flüsse') || combined.includes('ríos')) return 'Rivers';
  if (combined.includes('mountain') || combined.includes('volcano') || combined.includes('montagne') || combined.includes('berge')) return 'Mountains & Volcanoes';
  if (combined.includes('ocean') || combined.includes('sea') || combined.includes('lake') || combined.includes('water') || combined.includes('mer') || combined.includes('lac') || combined.includes('zee')) return 'Water Bodies';
  if (combined.includes('island') || combined.includes('archipelago') || combined.includes('île') || combined.includes('eiland') || combined.includes('islas')) return 'Islands';
  if (combined.includes('desert') || combined.includes('desert')) return 'Deserts & Landscapes';
  if (combined.includes('city') || combined.includes('cities') || combined.includes('ville') || combined.includes('stadt') || combined.includes('ciudades')) return 'Cities';
  return 'General Geography';
}

function detectPageType(url, title, html) {
  const lower = url.toLowerCase();
  if (url === 'https://world-geography-games.com/' || Object.keys(languages).some(lang => url === `https://world-geography-games.com/${lang}/`)) {
    return 'homepage';
  }
  if (lower.endsWith('contact.html') || lower.endsWith('privacy.html') || lower.endsWith('about.html') || lower.endsWith('terms.html')) {
    return 'information';
  }
  if (lower.endsWith('/world.html') || lower.endsWith('/africa.html') || lower.endsWith('/americas.html') || lower.endsWith('/asia.html') || lower.endsWith('/europe.html') || lower.endsWith('/oceania.html')) {
    return 'regional_landing';
  }
  if (html.includes('phaser') || html.includes('game') || html.includes('canvas') || html.includes('quiz') || lower.includes('quiz') || lower.includes('game')) {
    return 'game';
  }
  return 'category_landing';
}

async function fetchPage(targetUrl) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    const res = await fetch(targetUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 (GeoGamesResearch/1.0)'
      }
    });
    clearTimeout(timeout);
    if (!res.ok) return { status: res.status, html: null };
    const html = await res.text();
    return { status: res.status, html };
  } catch (err) {
    return { status: 500, error: err.message, html: null };
  }
}

function extractLinks(html, currentUrl) {
  const links = [];
  const hrefRegex = /href\s*=\s*["']([^"']+)["']/gi;
  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    const href = match[1].trim();
    if (href.startsWith('mailto:') || href.startsWith('javascript:') || href.startsWith('#')) continue;
    const normalized = normalizeUrl(href, currentUrl);
    if (normalized) {
      links.push(normalized);
    }
  }
  return [...new Set(links)];
}

function extractTitle(html) {
  const match = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  return match ? match[1].replace(/\s+/g, ' ').trim() : '';
}

function extractDescription(html) {
  const match = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
                html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  return match ? match[1].replace(/\s+/g, ' ').trim() : '';
}

async function runCrawler() {
  console.log('Starting site discovery and crawl...');
  
  const rawPagesDir = path.join(rootDir, 'crawl', 'raw-pages');
  if (!fs.existsSync(rawPagesDir)) {
    fs.mkdirSync(rawPagesDir, { recursive: true });
  }

  const initialQueue = queue.map(u => normalizeUrl(u)).filter(Boolean);
  const toVisit = [...new Set(initialQueue)];

  while (toVisit.length > 0) {
    const currentUrl = toVisit.shift();
    if (visitedUrls.has(currentUrl)) continue;
    visitedUrls.add(currentUrl);

    console.log(`[${visitedUrls.size}] Crawling: ${currentUrl}`);
    const { status, html, error } = await fetchPage(currentUrl);

    if (!html) {
      console.warn(`Failed to fetch ${currentUrl} (status ${status})`);
      siteManifest.push({
        url: currentUrl,
        statusCode: status,
        error: error || 'Fetch error',
        lastChecked: new Date().toISOString()
      });
      continue;
    }

    const title = extractTitle(html);
    const description = extractDescription(html);
    const links = extractLinks(html, currentUrl);
    const lang = detectLanguage(currentUrl);
    const region = detectRegion(currentUrl);
    const category = detectCategory(title, currentUrl);
    const pageType = detectPageType(currentUrl, title, html);

    categories.add(category);
    pageTypes.add(pageType);

    // Save raw HTML for analysis
    const safeFilename = currentUrl.replace(/https?:\/\//, '').replace(/[^a-zA-Z0-9.-]/g, '_') + '.html';
    fs.writeFileSync(path.join(rawPagesDir, safeFilename), html, 'utf-8');

    const pageEntry = {
      url: currentUrl,
      canonicalUrl: currentUrl,
      title,
      description,
      pageType,
      language: lang,
      region,
      category,
      statusCode: status,
      linkCount: links.length,
      links,
      lastChecked: new Date().toISOString()
    };

    siteManifest.push(pageEntry);

    if (pageType === 'game') {
      games.push({
        id: path.basename(new URL(currentUrl).pathname, '.html') || 'homepage-game',
        url: currentUrl,
        title,
        category,
        region,
        language: lang,
        gameType: title.toLowerCase().includes('flag') ? 'flag-quiz' :
                  title.toLowerCase().includes('capital') ? 'capital-quiz' :
                  title.toLowerCase().includes('state') || title.toLowerCase().includes('province') ? 'subdivision-location' :
                  'map-location',
        questionType: 'identify_on_map',
        answerType: 'click_polygon',
        mapBased: true,
        timed: false,
        scoring: 'accuracy_and_streak',
        source: currentUrl
      });
    }

    // Queue new unvisited links
    for (const link of links) {
      if (!visitedUrls.has(link) && !toVisit.includes(link)) {
        // Only crawl relevant pages on the domain
        if (toVisit.length < 500) { // Safety ceiling
          toVisit.push(link);
        }
      }
    }

    // Rate-limit delay (150ms polite pause)
    await new Promise(r => setTimeout(r, 150));
  }

  console.log(`Crawl completed! Visited ${visitedUrls.size} pages. Discovered ${games.length} game references.`);

  // Write manifests
  const manifestsDir = path.join(rootDir, 'manifests');
  fs.writeFileSync(path.join(manifestsDir, 'complete-site-manifest.json'), JSON.stringify(siteManifest, null, 2), 'utf-8');
  fs.writeFileSync(path.join(manifestsDir, 'complete-url-list.txt'), [...visitedUrls].sort().join('\n'), 'utf-8');
  fs.writeFileSync(path.join(manifestsDir, 'site-pages.json'), JSON.stringify(siteManifest, null, 2), 'utf-8');
  fs.writeFileSync(path.join(manifestsDir, 'site-games.json'), JSON.stringify(games, null, 2), 'utf-8');
  fs.writeFileSync(path.join(manifestsDir, 'site-categories.json'), JSON.stringify([...categories], null, 2), 'utf-8');
  fs.writeFileSync(path.join(manifestsDir, 'site-languages.json'), JSON.stringify(languages, null, 2), 'utf-8');

  console.log('Manifests written successfully to /manifests/');
}

runCrawler().catch(console.error);
