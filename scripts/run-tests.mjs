import { GeoGameEngine, seededRandom, getDailySeed } from '../packages/game-engine/src/index.js';
import { translations } from '../packages/geo-data/src/translations.js';
import { allGames } from '../packages/geo-data/src/games.js';

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`);
    passed++;
  } else {
    console.error(`  ❌ FAILED: ${message}`);
    failed++;
  }
}

console.log('=== Running GeoGames Test Suite ===');

console.log('\n1. Game Engine Mechanics & Scoring:');
const sampleQuestions = [
  { id: 'q1', targetId: 'fra', targetName: 'France', prompt: 'Find France' },
  { id: 'q2', targetId: 'deu', targetName: 'Germany', prompt: 'Find Germany' },
  { id: 'q3', targetId: 'ita', targetName: 'Italy', prompt: 'Find Italy' }
];

const engine = new GeoGameEngine('test-game', sampleQuestions);
const state1 = engine.getState();
assert(state1.status === 'playing', 'Engine initializes with playing status');
assert(state1.currentQuestion?.targetId === 'fra', 'First question is active');

// Test first try correct
const res1 = engine.submitAnswer('fra');
assert(res1.isCorrect === true, 'First answer is correct');
assert(res1.scoreDelta >= 100, 'Score increases by at least 100 on first try');
assert(engine.getState().streak === 1, 'Streak increases to 1');
assert(engine.getState().currentIndex === 1, 'Question pointer advances to 1');

// Test incorrect answer followed by retry
const res2_fail = engine.submitAnswer('esp');
assert(res2_fail.isCorrect === false, 'Incorrect answer is rejected');
assert(engine.getState().streak === 0, 'Streak resets to 0 on incorrect answer');

const res2_pass = engine.submitAnswer('deu');
assert(res2_pass.isCorrect === true, 'Retry answer is accepted');
assert(engine.getState().firstTryCorrectCount === 1, 'First try correct count tracks accurately');

// Final answer
const res3 = engine.submitAnswer('ita');
assert(res3.isComplete === true, 'Game completes after last question');
assert(engine.getState().status === 'completed', 'Final status is completed');
assert(typeof engine.getAccuracy() === 'number', 'Accuracy percentage is calculated');
assert(engine.getStarRating() >= 1 && engine.getStarRating() <= 3, 'Star rating is valid (1-3)');

console.log('\n2. Deterministic Daily Challenge RNG:');
const seed1 = getDailySeed(new Date('2026-08-19T00:00:00Z'));
const seed2 = getDailySeed(new Date('2026-08-19T12:00:00Z'));
assert(seed1 === seed2, 'Daily seed is identical across different times on the same UTC day');

const rngA = seededRandom(seed1);
const rngB = seededRandom(seed1);
const valA = [rngA(), rngA(), rngA()];
const valB = [rngB(), rngB(), rngB()];
assert(JSON.stringify(valA) === JSON.stringify(valB), 'Seeded RNG generates identical sequence for identical seeds');

console.log('\n3. Multilingual Localization Coverage:');
const supportedLocales = ['en', 'es', 'de', 'fr', 'nl', 'ba', 'pl', 'ar'];
supportedLocales.forEach(loc => {
  const dict = translations[loc];
  assert(!!dict, `Translation dictionary exists for locale: ${loc}`);
  assert(!!dict.appName && !!dict.nav && !!dict.game, `Dictionary has full structure for locale: ${loc}`);
});

console.log('\n4. Game Catalog Parity:');
assert(allGames.length >= 20, `Catalog contains ${allGames.length} fully configured game systems`);
const regionsCovered = new Set(allGames.map(g => g.region));
assert(regionsCovered.has('World'), 'World region games present');
assert(regionsCovered.has('Europe'), 'Europe region games present');
assert(regionsCovered.has('Americas'), 'Americas region games present');
assert(regionsCovered.has('Asia'), 'Asia region games present');
assert(regionsCovered.has('Africa'), 'Africa region games present');
assert(regionsCovered.has('Oceania'), 'Oceania region games present');

console.log(`\n========================================`);
console.log(`Test Results: ${passed} passed, ${failed} failed.`);
if (failed === 0) {
  console.log('✓ ALL TESTS PASSED SUCCESSFULLY!');
  process.exit(0);
} else {
  console.error('❌ SOME TESTS FAILED.');
  process.exit(1);
}
