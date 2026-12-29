import { GameDefinition } from './types';

export const allGames: GameDefinition[] = [
  // India Dedicated Hub
  {
    id: 'india-states',
    title: '28 States of India',
    description: 'Locate all 28 sovereign states of India on the interactive national map.',
    category: 'States & UTs',
    region: 'India',
    mechanic: 'subdivision-location',
    questionCount: 20,
    targetEntities: ['AP', 'AR', 'AS', 'BR', 'CT', 'GA', 'GJ', 'HR', 'HP', 'JH', 'KA', 'KL', 'MP', 'MH', 'MN', 'ML', 'MZ', 'NL', 'OD', 'PB', 'RJ', 'SK', 'TN', 'TG', 'TR', 'UP', 'UT', 'WB']
  },
  {
    id: 'india-ut',
    title: 'Union Territories of India',
    description: 'Find all 8 Union Territories across the Republic of India on the map.',
    category: 'States & UTs',
    region: 'India',
    mechanic: 'subdivision-location',
    questionCount: 8,
    targetEntities: ['AN', 'CH', 'DN', 'DL', 'JK', 'LA', 'LD', 'PY']
  },
  {
    id: 'india-capitals',
    title: 'Capitals of Indian States',
    description: 'Test your knowledge of Indian state and UT capital cities.',
    category: 'Capitals',
    region: 'India',
    mechanic: 'capital-quiz',
    questionCount: 15,
    targetEntities: ['MH', 'KA', 'TN', 'DL', 'WB', 'UP', 'GJ', 'RJ', 'TG', 'KL', 'PB', 'AP', 'BR', 'MP', 'AS']
  },
  {
    id: 'india-rivers',
    title: 'Major Rivers of India',
    description: 'Identify the sacred and lifeline rivers of India from Himalayas to the peninsular south.',
    category: 'Rivers',
    region: 'India',
    mechanic: 'feature-identification',
    questionCount: 10,
    targetEntities: ['ganga', 'yamuna', 'brahmaputra', 'godavari', 'krishna', 'narmada', 'kaveri', 'mahanadi', 'tapti', 'indus']
  },
  {
    id: 'india-mountains',
    title: 'Peaks & Mountain Ranges of India',
    description: 'Find highest peaks of Himalayas, Western Ghats, Aravalli, and Sahyadri ranges.',
    category: 'Mountains & Volcanoes',
    region: 'India',
    mechanic: 'feature-identification',
    questionCount: 7,
    targetEntities: ['kanchenjunga', 'nanda_devi', 'kamet', 'anamudi', 'doddabetta', 'guru_shikhar', 'kalsubai']
  },
  {
    id: 'india-monuments',
    title: 'Heritage Monuments of India',
    description: 'Identify UNESCO World Heritage architectural wonders and iconic Indian landmarks.',
    category: 'Heritage & Landmarks',
    region: 'India',
    mechanic: 'feature-identification',
    questionCount: 10,
    targetEntities: ['taj_mahal', 'red_fort', 'qutub_minar', 'hampi', 'sun_temple', 'gateway_of_india', 'ajanta_ellora', 'meenakshi_temple', 'charminar', 'victoria_memorial']
  },
  {
    id: 'india-districts',
    title: 'Famous Districts of India',
    description: 'Learn and identify major economic, cultural, and historic districts across Indian states.',
    category: 'Districts',
    region: 'India',
    mechanic: 'feature-identification',
    questionCount: 10,
    targetEntities: ['mumbai_suburban', 'pune', 'bengaluru_urban', 'ahmedabad', 'jaipur', 'lucknow', 'varanasi', 'patna', 'chennai', 'kolkata']
  },

  // World
  {
    id: 'world-countries',
    title: 'Countries of the World',
    description: 'Locate sovereign countries across all continents on the interactive world map.',
    category: 'Countries',
    region: 'World',
    mechanic: 'map-location',
    questionCount: 20,
    targetEntities: ['fra', 'deu', 'gbr', 'ita', 'esp', 'usa', 'can', 'bra', 'arg', 'chn', 'ind', 'jpn', 'sau', 'zaf', 'egy', 'nga', 'aus', 'nzl', 'rus', 'tur']
  },
  {
    id: 'world-capitals',
    title: 'World Capitals',
    description: 'Test your knowledge of world capital cities.',
    category: 'Capitals',
    region: 'World',
    mechanic: 'capital-quiz',
    questionCount: 15,
    targetEntities: ['fra', 'deu', 'gbr', 'ita', 'esp', 'usa', 'can', 'bra', 'arg', 'chn', 'ind', 'jpn', 'sau', 'zaf', 'egy']
  },
  {
    id: 'world-flags',
    title: 'Flags of the World',
    description: 'Identify national flags of countries across the globe.',
    category: 'Flags',
    region: 'World',
    mechanic: 'flag-quiz',
    questionCount: 15,
    targetEntities: ['fra', 'deu', 'gbr', 'ita', 'esp', 'usa', 'can', 'bra', 'arg', 'chn', 'ind', 'jpn', 'sau', 'zaf', 'aus']
  },
  {
    id: 'world-oceans-seas',
    title: 'Oceans and Seas of the World',
    description: 'Find major oceans and marginal seas across planet Earth.',
    category: 'Oceans & Seas',
    region: 'World',
    mechanic: 'feature-identification',
    questionCount: 10,
    targetEntities: ['pacific', 'atlantic', 'indian', 'southern', 'arctic', 'mediterranean', 'caribbean', 'south_china', 'baltic', 'black_sea']
  },
  {
    id: 'world-rivers',
    title: 'Major Rivers of the World',
    description: 'Identify the world’s longest and most famous rivers.',
    category: 'Rivers',
    region: 'World',
    mechanic: 'feature-identification',
    questionCount: 7,
    targetEntities: ['nile', 'amazon', 'yangtze', 'mississippi', 'danube', 'rhine', 'ganges']
  },
  {
    id: 'world-mountains',
    title: 'Famous Mountains & Peaks',
    description: 'Find highest peaks and iconic mountain summits.',
    category: 'Mountains & Volcanoes',
    region: 'World',
    mechanic: 'feature-identification',
    questionCount: 8,
    targetEntities: ['everest', 'k2', 'aconcagua', 'denali', 'kilimanjaro', 'elbrus', 'mont_blanc', 'fuji']
  },
  {
    id: 'world-deserts',
    title: 'Deserts of the World',
    description: 'Locate the vast arid landscapes and deserts of Earth.',
    category: 'Deserts',
    region: 'World',
    mechanic: 'feature-identification',
    questionCount: 5,
    targetEntities: ['sahara', 'arabian', 'gobi', 'kalahari', 'atacama']
  },

  // Europe
  {
    id: 'europe-countries',
    title: 'Countries of Europe',
    description: 'Locate European nations on the map.',
    category: 'Countries',
    region: 'Europe',
    mechanic: 'map-location',
    questionCount: 18,
    targetEntities: ['fra', 'deu', 'gbr', 'ita', 'esp', 'prt', 'nld', 'bel', 'che', 'aut', 'pol', 'swe', 'nor', 'fin', 'dnk', 'irl', 'grc', 'cze']
  },
  {
    id: 'europe-capitals',
    title: 'Capitals of Europe',
    description: 'Name and locate capitals of European nations.',
    category: 'Capitals',
    region: 'Europe',
    mechanic: 'capital-quiz',
    questionCount: 15,
    targetEntities: ['fra', 'deu', 'gbr', 'ita', 'esp', 'prt', 'nld', 'bel', 'che', 'aut', 'pol', 'swe', 'nor', 'fin', 'grc']
  },
  {
    id: 'europe-flags',
    title: 'Flags of Europe',
    description: 'Match European flags with their sovereign nations.',
    category: 'Flags',
    region: 'Europe',
    mechanic: 'flag-quiz',
    questionCount: 15,
    targetEntities: ['fra', 'deu', 'gbr', 'ita', 'esp', 'prt', 'nld', 'bel', 'che', 'aut', 'pol', 'swe', 'nor', 'fin', 'dnk']
  },

  // Americas
  {
    id: 'americas-countries',
    title: 'Countries of the Americas',
    description: 'Locate countries in North, Central, and South America.',
    category: 'Countries',
    region: 'Americas',
    mechanic: 'map-location',
    questionCount: 12,
    targetEntities: ['usa', 'can', 'mex', 'bra', 'arg', 'chl', 'col', 'per', 'ecu', 'ven', 'cub']
  },
  {
    id: 'americas-capitals',
    title: 'Capitals of the Americas',
    description: 'Identify capitals in North and South America.',
    category: 'Capitals',
    region: 'Americas',
    mechanic: 'capital-quiz',
    questionCount: 10,
    targetEntities: ['usa', 'can', 'mex', 'bra', 'arg', 'chl', 'col', 'per', 'ecu', 'cub']
  },
  {
    id: 'americas-flags',
    title: 'Flags of the Americas',
    description: 'Recognize national flags across the American continents.',
    category: 'Flags',
    region: 'Americas',
    mechanic: 'flag-quiz',
    questionCount: 10,
    targetEntities: ['usa', 'can', 'mex', 'bra', 'arg', 'chl', 'col', 'per', 'cub']
  },
  {
    id: 'us-states',
    title: '50 States of the USA',
    description: 'Find all 50 states on the map of the United States.',
    category: 'Subdivisions & States',
    region: 'Americas',
    mechanic: 'subdivision-location',
    questionCount: 20,
    targetEntities: ['CA', 'TX', 'FL', 'NY', 'IL', 'PA', 'OH', 'GA', 'NC', 'MI', 'WA', 'AZ', 'MA', 'CO', 'VA', 'NV', 'OR', 'UT', 'MN', 'HI']
  },

  // Asia
  {
    id: 'asia-countries',
    title: 'Countries of Asia',
    description: 'Locate Asian and Middle Eastern countries.',
    category: 'Countries',
    region: 'Asia',
    mechanic: 'map-location',
    questionCount: 12,
    targetEntities: ['chn', 'ind', 'jpn', 'kor', 'idn', 'sau', 'tur', 'irn', 'pak', 'vnm', 'tha', 'rus']
  },
  {
    id: 'asia-capitals',
    title: 'Capitals of Asia',
    description: 'Identify capitals of Asian countries.',
    category: 'Capitals',
    region: 'Asia',
    mechanic: 'capital-quiz',
    questionCount: 10,
    targetEntities: ['chn', 'ind', 'jpn', 'kor', 'idn', 'sau', 'tur', 'irn', 'pak', 'tha']
  },
  {
    id: 'asia-flags',
    title: 'Flags of Asia',
    description: 'Identify national flags of Asian nations.',
    category: 'Flags',
    region: 'Asia',
    mechanic: 'flag-quiz',
    questionCount: 10,
    targetEntities: ['chn', 'ind', 'jpn', 'kor', 'idn', 'sau', 'tur', 'irn', 'pak', 'vnm']
  },

  // Africa
  {
    id: 'africa-countries',
    title: 'Countries of Africa',
    description: 'Find countries across the African continent.',
    category: 'Countries',
    region: 'Africa',
    mechanic: 'map-location',
    questionCount: 10,
    targetEntities: ['zaf', 'egy', 'nga', 'ken', 'eth', 'mar', 'dza', 'gha']
  },
  {
    id: 'africa-capitals',
    title: 'Capitals of Africa',
    description: 'Test your knowledge of African capital cities.',
    category: 'Capitals',
    region: 'Africa',
    mechanic: 'capital-quiz',
    questionCount: 8,
    targetEntities: ['zaf', 'egy', 'nga', 'ken', 'eth', 'mar', 'dza', 'gha']
  },
  {
    id: 'africa-flags',
    title: 'Flags of Africa',
    description: 'Recognize the vibrant flags of African nations.',
    category: 'Flags',
    region: 'Africa',
    mechanic: 'flag-quiz',
    questionCount: 8,
    targetEntities: ['zaf', 'egy', 'nga', 'ken', 'eth', 'mar', 'dza', 'gha']
  },

  // Oceania
  {
    id: 'oceania-countries',
    title: 'Countries and Territories of Oceania',
    description: 'Locate Australia, New Zealand, and Pacific Island nations.',
    category: 'Countries',
    region: 'Oceania',
    mechanic: 'map-location',
    questionCount: 4,
    targetEntities: ['aus', 'nzl', 'fji', 'png']
  },
  {
    id: 'oceania-flags',
    title: 'Flags of Oceania',
    description: 'Identify flags of Pacific island nations.',
    category: 'Flags',
    region: 'Oceania',
    mechanic: 'flag-quiz',
    questionCount: 4,
    targetEntities: ['aus', 'nzl', 'fji', 'png']
  }
];
