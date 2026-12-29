import { MapFeature } from '../components/InteractiveMap';
import { CountryEntity } from '@geogames/geo-data';
import realWorldMap from '@data/world-real-map.json';
import physicalFeatures from '@data/physical-features.json';
import indiaRealMap from '@data/india-real-map.json';
import indiaPhysical from '@data/india-physical.json';

// Physical feature coordinates & custom bounding paths on the 1000x500 map
const physicalFeatureLocations: Record<string, { name: string; x: number; y: number; path: string; color: string }> = {
  // Oceans
  pacific: { name: 'Pacific Ocean', x: 180, y: 260, path: 'M 50 180 Q 200 150 250 260 Q 200 380 50 350 Z', color: '#0284c7' },
  atlantic: { name: 'Atlantic Ocean', x: 420, y: 240, path: 'M 360 120 Q 450 180 430 320 Q 360 380 340 260 Z', color: '#0369a1' },
  indian: { name: 'Indian Ocean', x: 680, y: 320, path: 'M 580 240 Q 720 220 780 340 Q 680 420 580 340 Z', color: '#0ea5e9' },
  southern: { name: 'Southern Ocean', x: 500, y: 460, path: 'M 50 440 L 950 440 L 950 490 L 50 490 Z', color: '#0284c7' },
  arctic: { name: 'Arctic Ocean', x: 500, y: 40, path: 'M 100 20 L 900 20 L 900 65 L 100 65 Z', color: '#38bdf8' },

  // Seas
  mediterranean: { name: 'Mediterranean Sea', x: 520, y: 165, path: 'M 480 160 Q 530 155 570 170 Q 530 180 480 170 Z', color: '#06b6d4' },
  caribbean: { name: 'Caribbean Sea', x: 280, y: 205, path: 'M 240 195 Q 300 190 310 220 Q 260 230 240 205 Z', color: '#0891b2' },
  south_china: { name: 'South China Sea', x: 790, y: 220, path: 'M 760 200 Q 820 200 820 245 Q 770 250 760 215 Z', color: '#0e7490' },
  baltic: { name: 'Baltic Sea', x: 545, y: 105, path: 'M 535 90 Q 560 95 555 125 Q 535 120 535 95 Z', color: '#06b6d4' },
  black_sea: { name: 'Black Sea', x: 590, y: 135, path: 'M 570 130 Q 615 130 615 150 Q 575 150 570 135 Z', color: '#0284c7' },

  // Rivers (Paths)
  nile: { name: 'Nile River', x: 580, y: 230, path: 'M 585 160 Q 590 200 580 250 Q 585 280 580 300', color: '#0284c7' },
  amazon: { name: 'Amazon River', x: 340, y: 275, path: 'M 285 270 Q 340 260 400 270 Q 350 285 295 280', color: '#0284c7' },
  yangtze: { name: 'Yangtze River', x: 800, y: 175, path: 'M 720 185 Q 780 170 835 180', color: '#0284c7' },
  mississippi: { name: 'Mississippi River', x: 235, y: 155, path: 'M 235 110 Q 240 145 235 185', color: '#0284c7' },
  danube: { name: 'Danube River', x: 535, y: 130, path: 'M 490 130 Q 540 125 580 140', color: '#0284c7' },
  rhine: { name: 'Rhine River', x: 505, y: 120, path: 'M 505 135 L 505 105', color: '#0284c7' },
  ganges: { name: 'Ganges River', x: 735, y: 195, path: 'M 710 185 Q 740 195 765 210', color: '#0284c7' },

  // Mountains & Volcanoes (Centroid Points)
  everest: { name: 'Mount Everest (Himalayas)', x: 740, y: 175, path: 'M 735 170 L 745 170 L 740 160 Z', color: '#e11d48' },
  k2: { name: 'K2 (Karakoram)', x: 715, y: 155, path: 'M 710 150 L 720 150 L 715 140 Z', color: '#e11d48' },
  aconcagua: { name: 'Aconcagua (Andes)', x: 305, y: 380, path: 'M 300 375 L 310 375 L 305 365 Z', color: '#e11d48' },
  denali: { name: 'Denali (Alaska)', x: 105, y: 75, path: 'M 100 70 L 110 70 L 105 60 Z', color: '#e11d48' },
  kilimanjaro: { name: 'Mount Kilimanjaro', x: 600, y: 270, path: 'M 595 265 L 605 265 L 600 255 Z', color: '#e11d48' },
  elbrus: { name: 'Mount Elbrus (Caucasus)', x: 620, y: 130, path: 'M 615 125 L 625 125 L 620 115 Z', color: '#e11d48' },
  mont_blanc: { name: 'Mont Blanc (Alps)', x: 510, y: 125, path: 'M 505 120 L 515 120 L 510 110 Z', color: '#e11d48' },
  fuji: { name: 'Mount Fuji', x: 885, y: 155, path: 'M 880 150 L 890 150 L 885 140 Z', color: '#e11d48' },

  // Deserts
  sahara: { name: 'Sahara Desert', x: 520, y: 200, path: 'M 440 180 Q 540 170 600 190 Q 560 240 450 230 Z', color: '#d97706' },
  arabian: { name: 'Arabian Desert', x: 625, y: 200, path: 'M 605 180 Q 650 180 655 220 Q 615 230 605 195 Z', color: '#d97706' },
  gobi: { name: 'Gobi Desert', x: 790, y: 135, path: 'M 740 120 Q 830 115 840 150 Q 770 160 740 135 Z', color: '#d97706' },
  kalahari: { name: 'Kalahari Desert', x: 560, y: 340, path: 'M 545 320 Q 580 320 580 360 Q 545 365 545 330 Z', color: '#d97706' },
  atacama: { name: 'Atacama Desert', x: 305, y: 340, path: 'M 300 310 Q 315 310 312 360 Q 298 360 300 320 Z', color: '#d97706' }
};

export function getMapFeaturesForGame(
  gameId: string,
  entities: CountryEntity[]
): MapFeature[] {
  // If game is in the India Dedicated Hub
  if (gameId.startsWith('india-')) {
    return indiaRealMap.map((f: any) => ({
      id: f.id,
      name: f.name,
      path: f.path,
      color: f.color || '#f59e0b',
      center: f.center as [number, number],
      category: 'india-state'
    }));
  }

  // If game is a physical feature quiz (Oceans, Rivers, Mountains, Deserts)
  if (gameId.startsWith('world-oceans') || gameId.startsWith('world-rivers') || gameId.startsWith('world-mountains') || gameId.startsWith('world-deserts')) {
    const baseWorld = realWorldMap.map((f: any) => ({
      id: f.id,
      name: f.name,
      path: f.path,
      color: '#94a3b8',
      category: 'background'
    }));

    const targetFeatures = Object.entries(physicalFeatureLocations).map(([id, feat]) => ({
      id,
      name: feat.name,
      path: feat.path,
      color: feat.color,
      center: [feat.x, feat.y] as [number, number],
      category: 'physical'
    }));

    return [...baseWorld, ...targetFeatures];
  }

  // Country & Territory standard world map
  return realWorldMap.map((f: any) => {
    let center: [number, number] | undefined = undefined;
    const match = f.path.match(/M([0-9.]+),([0-9.]+)/);
    if (match) {
      center = [parseFloat(match[1]), parseFloat(match[2])];
    }

    return {
      id: f.id,
      name: f.name,
      path: f.path,
      color: f.color || '#f59e0b',
      center,
      category: f.region
    };
  });
}
