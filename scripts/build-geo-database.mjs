import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// 1. World Countries Comprehensive Open Dataset (ISO 3166-1, UN Data, GeoNames)
const countries = [
  // Europe
  { id: 'fra', iso2: 'FR', iso3: 'FRA', name: 'France', officialName: 'French Republic', capital: 'Paris', continent: 'Europe', region: 'Western Europe', lat: 46.603354, lng: 1.888334, flag: '🇫🇷', languages: ['French'], areaKm2: 551695, population: 67750000 },
  { id: 'deu', iso2: 'DE', iso3: 'DEU', name: 'Germany', officialName: 'Federal Republic of Germany', capital: 'Berlin', continent: 'Europe', region: 'Western Europe', lat: 51.165691, lng: 10.451526, flag: '🇩🇪', languages: ['German'], areaKm2: 357022, population: 83200000 },
  { id: 'gbr', iso2: 'GB', iso3: 'GBR', name: 'United Kingdom', officialName: 'United Kingdom of Great Britain and Northern Ireland', capital: 'London', continent: 'Europe', region: 'Northern Europe', lat: 55.378051, lng: -3.435973, flag: '🇬🇧', languages: ['English'], areaKm2: 242495, population: 67000000 },
  { id: 'ita', iso2: 'IT', iso3: 'ITA', name: 'Italy', officialName: 'Italian Republic', capital: 'Rome', continent: 'Europe', region: 'Southern Europe', lat: 41.87194, lng: 12.56738, flag: '🇮🇹', languages: ['Italian'], areaKm2: 301340, population: 59000000 },
  { id: 'esp', iso2: 'ES', iso3: 'ESP', name: 'Spain', officialName: 'Kingdom of Spain', capital: 'Madrid', continent: 'Europe', region: 'Southern Europe', lat: 40.463667, lng: -3.74922, flag: '🇪🇸', languages: ['Spanish'], areaKm2: 505990, population: 47400000 },
  { id: 'prt', iso2: 'PT', iso3: 'PRT', name: 'Portugal', officialName: 'Portuguese Republic', capital: 'Lisbon', continent: 'Europe', region: 'Southern Europe', lat: 39.399872, lng: -8.224454, flag: '🇵🇹', languages: ['Portuguese'], areaKm2: 92212, population: 10300000 },
  { id: 'nld', iso2: 'NL', iso3: 'NLD', name: 'Netherlands', officialName: 'Kingdom of the Netherlands', capital: 'Amsterdam', continent: 'Europe', region: 'Western Europe', lat: 52.132633, lng: 5.291266, flag: '🇳🇱', languages: ['Dutch'], areaKm2: 41850, population: 17700000 },
  { id: 'bel', iso2: 'BE', iso3: 'BEL', name: 'Belgium', officialName: 'Kingdom of Belgium', capital: 'Brussels', continent: 'Europe', region: 'Western Europe', lat: 50.503887, lng: 4.469936, flag: '🇧🇪', languages: ['Dutch', 'French', 'German'], areaKm2: 30528, population: 11500000 },
  { id: 'che', iso2: 'CH', iso3: 'CHE', name: 'Switzerland', officialName: 'Swiss Confederation', capital: 'Bern', continent: 'Europe', region: 'Western Europe', lat: 46.818188, lng: 8.227512, flag: '🇨🇭', languages: ['German', 'French', 'Italian', 'Romansh'], areaKm2: 41285, population: 8700000 },
  { id: 'aut', iso2: 'AT', iso3: 'AUT', name: 'Austria', officialName: 'Republic of Austria', capital: 'Vienna', continent: 'Europe', region: 'Central Europe', lat: 47.516231, lng: 14.550072, flag: '🇦🇹', languages: ['German'], areaKm2: 83879, population: 9000000 },
  { id: 'pol', iso2: 'PL', iso3: 'POL', name: 'Poland', officialName: 'Republic of Poland', capital: 'Warsaw', continent: 'Europe', region: 'Central Europe', lat: 51.919438, lng: 19.145136, flag: '🇵🇱', languages: ['Polish'], areaKm2: 312696, population: 38000000 },
  { id: 'swe', iso2: 'SE', iso3: 'SWE', name: 'Sweden', officialName: 'Kingdom of Sweden', capital: 'Stockholm', continent: 'Europe', region: 'Northern Europe', lat: 60.128161, lng: 18.643501, flag: '🇸🇪', languages: ['Swedish'], areaKm2: 450295, population: 10400000 },
  { id: 'nor', iso2: 'NO', iso3: 'NOR', name: 'Norway', officialName: 'Kingdom of Norway', capital: 'Oslo', continent: 'Europe', region: 'Northern Europe', lat: 60.472024, lng: 8.468946, flag: '🇳🇴', languages: ['Norwegian'], areaKm2: 385207, population: 5400000 },
  { id: 'fin', iso2: 'FI', iso3: 'FIN', name: 'Finland', officialName: 'Republic of Finland', capital: 'Helsinki', continent: 'Europe', region: 'Northern Europe', lat: 61.92411, lng: 25.748151, flag: '🇫🇮', languages: ['Finnish', 'Swedish'], areaKm2: 338424, population: 5500000 },
  { id: 'dnk', iso2: 'DK', iso3: 'DNK', name: 'Denmark', officialName: 'Kingdom of Denmark', capital: 'Copenhagen', continent: 'Europe', region: 'Northern Europe', lat: 56.26392, lng: 9.501785, flag: '🇩🇰', languages: ['Danish'], areaKm2: 43094, population: 5900000 },
  { id: 'irl', iso2: 'IE', iso3: 'IRL', name: 'Ireland', officialName: 'Republic of Ireland', capital: 'Dublin', continent: 'Europe', region: 'Northern Europe', lat: 53.41291, lng: -8.24389, flag: '🇮🇪', languages: ['English', 'Irish'], areaKm2: 70273, population: 5000000 },
  { id: 'grc', iso2: 'GR', iso3: 'GRC', name: 'Greece', officialName: 'Hellenic Republic', capital: 'Athens', continent: 'Europe', region: 'Southern Europe', lat: 39.074208, lng: 21.824312, flag: '🇬🇷', languages: ['Greek'], areaKm2: 131957, population: 10600000 },
  { id: 'cze', iso2: 'CZ', iso3: 'CZE', name: 'Czech Republic', officialName: 'Czech Republic', capital: 'Prague', continent: 'Europe', region: 'Central Europe', lat: 49.817492, lng: 15.472962, flag: '🇨🇿', languages: ['Czech'], areaKm2: 78866, population: 10500000 },
  { id: 'hun', iso2: 'HU', iso3: 'HUN', name: 'Hungary', officialName: 'Hungary', capital: 'Budapest', continent: 'Europe', region: 'Central Europe', lat: 47.162494, lng: 19.503304, flag: '🇭🇺', languages: ['Hungarian'], areaKm2: 93028, population: 9700000 },
  { id: 'ukr', iso2: 'UA', iso3: 'UKR', name: 'Ukraine', officialName: 'Ukraine', capital: 'Kyiv', continent: 'Europe', region: 'Eastern Europe', lat: 48.379433, lng: 31.16558, flag: '🇺🇦', languages: ['Ukrainian'], areaKm2: 603550, population: 41000000 },
  { id: 'rus', iso2: 'RU', iso3: 'RUS', name: 'Russia', officialName: 'Russian Federation', capital: 'Moscow', continent: 'Europe', region: 'Eastern Europe / Northern Asia', lat: 61.52401, lng: 105.318756, flag: '🇷🇺', languages: ['Russian'], areaKm2: 17098242, population: 144000000 },
  { id: 'rou', iso2: 'RO', iso3: 'ROU', name: 'Romania', officialName: 'Romania', capital: 'Bucharest', continent: 'Europe', region: 'Eastern Europe', lat: 45.943161, lng: 24.96676, flag: '🇷🇴', languages: ['Romanian'], areaKm2: 238397, population: 19000000 },
  { id: 'bgr', iso2: 'BG', iso3: 'BGR', name: 'Bulgaria', officialName: 'Republic of Bulgaria', capital: 'Sofia', continent: 'Europe', region: 'Eastern Europe', lat: 42.733883, lng: 25.48583, flag: '🇧🇬', languages: ['Bulgarian'], areaKm2: 110879, population: 6800000 },
  { id: 'srb', iso2: 'RS', iso3: 'SRB', name: 'Serbia', officialName: 'Republic of Serbia', capital: 'Belgrade', continent: 'Europe', region: 'Southern Europe', lat: 44.016521, lng: 21.005859, flag: '🇷🇸', languages: ['Serbian'], areaKm2: 88361, population: 6700000 },
  { id: 'bih', iso2: 'BA', iso3: 'BIH', name: 'Bosnia and Herzegovina', officialName: 'Bosnia and Herzegovina', capital: 'Sarajevo', continent: 'Europe', region: 'Southern Europe', lat: 43.915886, lng: 17.679076, flag: '🇧🇦', languages: ['Bosnian', 'Croatian', 'Serbian'], areaKm2: 51197, population: 3300000 },
  { id: 'hrv', iso2: 'HR', iso3: 'HRV', name: 'Croatia', officialName: 'Republic of Croatia', capital: 'Zagreb', continent: 'Europe', region: 'Southern Europe', lat: 45.1, lng: 15.2, flag: '🇭🇷', languages: ['Croatian'], areaKm2: 56594, population: 4000000 },
  { id: 'svk', iso2: 'SK', iso3: 'SVK', name: 'Slovakia', officialName: 'Slovak Republic', capital: 'Bratislava', continent: 'Europe', region: 'Central Europe', lat: 48.669026, lng: 19.699024, flag: '🇸🇰', languages: ['Slovak'], areaKm2: 49035, population: 5400000 },
  { id: 'svn', iso2: 'SI', iso3: 'SVN', name: 'Slovenia', officialName: 'Republic of Slovenia', capital: 'Ljubljana', continent: 'Europe', region: 'Central Europe', lat: 46.151241, lng: 14.995463, flag: '🇸🇮', languages: ['Slovene'], areaKm2: 20273, population: 2100000 },
  { id: 'isl', iso2: 'IS', iso3: 'ISL', name: 'Iceland', officialName: 'Iceland', capital: 'Reykjavik', continent: 'Europe', region: 'Northern Europe', lat: 64.963051, lng: -19.020835, flag: '🇮🇸', languages: ['Icelandic'], areaKm2: 103000, population: 375000 },

  // Americas
  { id: 'usa', iso2: 'US', iso3: 'USA', name: 'United States', officialName: 'United States of America', capital: 'Washington, D.C.', continent: 'Americas', region: 'North America', lat: 37.09024, lng: -95.712891, flag: '🇺🇸', languages: ['English'], areaKm2: 9833517, population: 333000000 },
  { id: 'can', iso2: 'CA', iso3: 'CAN', name: 'Canada', officialName: 'Canada', capital: 'Ottawa', continent: 'Americas', region: 'North America', lat: 56.130366, lng: -106.346771, flag: '🇨🇦', languages: ['English', 'French'], areaKm2: 9984670, population: 39000000 },
  { id: 'mex', iso2: 'MX', iso3: 'MEX', name: 'Mexico', officialName: 'United Mexican States', capital: 'Mexico City', continent: 'Americas', region: 'North America', lat: 23.634501, lng: -102.552784, flag: '🇲🇽', languages: ['Spanish'], areaKm2: 1964375, population: 128000000 },
  { id: 'bra', iso2: 'BR', iso3: 'BRA', name: 'Brazil', officialName: 'Federative Republic of Brazil', capital: 'Brasília', continent: 'Americas', region: 'South America', lat: -14.235004, lng: -51.92528, flag: '🇧🇷', languages: ['Portuguese'], areaKm2: 8515767, population: 214000000 },
  { id: 'arg', iso2: 'AR', iso3: 'ARG', name: 'Argentina', officialName: 'Argentine Republic', capital: 'Buenos Aires', continent: 'Americas', region: 'South America', lat: -38.416097, lng: -63.616672, flag: '🇦🇷', languages: ['Spanish'], areaKm2: 2780400, population: 45800000 },
  { id: 'chl', iso2: 'CL', iso3: 'CHL', name: 'Chile', officialName: 'Republic of Chile', capital: 'Santiago', continent: 'Americas', region: 'South America', lat: -35.675147, lng: -71.542969, flag: '🇨🇱', languages: ['Spanish'], areaKm2: 756102, population: 19500000 },
  { id: 'col', iso2: 'CO', iso3: 'COL', name: 'Colombia', officialName: 'Republic of Colombia', capital: 'Bogotá', continent: 'Americas', region: 'South America', lat: 4.570868, lng: -74.297333, flag: '🇨🇴', languages: ['Spanish'], areaKm2: 1141748, population: 51500000 },
  { id: 'per', iso2: 'PE', iso3: 'PER', name: 'Peru', officialName: 'Republic of Peru', capital: 'Lima', continent: 'Americas', region: 'South America', lat: -9.189967, lng: -75.015152, flag: '🇵🇪', languages: ['Spanish', 'Quechua', 'Aymara'], areaKm2: 1285216, population: 33700000 },
  { id: 'ecu', iso2: 'EC', iso3: 'ECU', name: 'Ecuador', officialName: 'Republic of Ecuador', capital: 'Quito', continent: 'Americas', region: 'South America', lat: -1.831239, lng: -78.183406, flag: '🇪🇨', languages: ['Spanish'], areaKm2: 283561, population: 18000000 },
  { id: 'ven', iso2: 'VE', iso3: 'VEN', name: 'Venezuela', officialName: 'Bolivarian Republic of Venezuela', capital: 'Caracas', continent: 'Americas', region: 'South America', lat: 6.42375, lng: -66.58973, flag: '🇻🇪', languages: ['Spanish'], areaKm2: 916445, population: 28300000 },
  { id: 'cub', iso2: 'CU', iso3: 'CUB', name: 'Cuba', officialName: 'Republic of Cuba', capital: 'Havana', continent: 'Americas', region: 'Caribbean', lat: 21.521757, lng: -77.781167, flag: '🇨🇺', languages: ['Spanish'], areaKm2: 109884, population: 11200000 },

  // Asia
  { id: 'chn', iso2: 'CN', iso3: 'CHN', name: 'China', officialName: "People's Republic of China", capital: 'Beijing', continent: 'Asia', region: 'East Asia', lat: 35.86166, lng: 104.195397, flag: '🇨🇳', languages: ['Mandarin'], areaKm2: 9596961, population: 1412000000 },
  { id: 'ind', iso2: 'IN', iso3: 'IND', name: 'India', officialName: 'Republic of India', capital: 'New Delhi', continent: 'Asia', region: 'South Asia', lat: 20.593684, lng: 78.96288, flag: '🇮🇳', languages: ['Hindi', 'English'], areaKm2: 3287263, population: 1428000000 },
  { id: 'jpn', iso2: 'JP', iso3: 'JPN', name: 'Japan', officialName: 'Japan', capital: 'Tokyo', continent: 'Asia', region: 'East Asia', lat: 36.204824, lng: 138.252924, flag: '🇯🇵', languages: ['Japanese'], areaKm2: 377975, population: 125000000 },
  { id: 'kor', iso2: 'KR', iso3: 'KOR', name: 'South Korea', officialName: 'Republic of Korea', capital: 'Seoul', continent: 'Asia', region: 'East Asia', lat: 35.907757, lng: 127.766922, flag: '🇰🇷', languages: ['Korean'], areaKm2: 100210, population: 51800000 },
  { id: 'idn', iso2: 'ID', iso3: 'IDN', name: 'Indonesia', officialName: 'Republic of Indonesia', capital: 'Jakarta', continent: 'Asia', region: 'Southeast Asia', lat: -0.789275, lng: 113.921327, flag: '🇮🇩', languages: ['Indonesian'], areaKm2: 1904569, population: 275000000 },
  { id: 'sau', iso2: 'SA', iso3: 'SAU', name: 'Saudi Arabia', officialName: 'Kingdom of Saudi Arabia', capital: 'Riyadh', continent: 'Asia', region: 'Middle East', lat: 23.885942, lng: 45.079162, flag: '🇸🇦', languages: ['Arabic'], areaKm2: 2149690, population: 36000000 },
  { id: 'tur', iso2: 'TR', iso3: 'TUR', name: 'Turkey', officialName: 'Republic of Türkiye', capital: 'Ankara', continent: 'Asia', region: 'Middle East / Southern Europe', lat: 38.963745, lng: 35.243322, flag: '🇹🇷', languages: ['Turkish'], areaKm2: 783562, population: 85000000 },
  { id: 'irn', iso2: 'IR', iso3: 'IRN', name: 'Iran', officialName: 'Islamic Republic of Iran', capital: 'Tehran', continent: 'Asia', region: 'Middle East', lat: 32.427908, lng: 53.688046, flag: '🇮🇷', languages: ['Persian'], areaKm2: 1648195, population: 88000000 },
  { id: 'pak', iso2: 'PK', iso3: 'PAK', name: 'Pakistan', officialName: 'Islamic Republic of Pakistan', capital: 'Islamabad', continent: 'Asia', region: 'South Asia', lat: 30.375321, lng: 69.345116, flag: '🇵🇰', languages: ['Urdu', 'English'], areaKm2: 881912, population: 235000000 },
  { id: 'vnm', iso2: 'VN', iso3: 'VNM', name: 'Vietnam', officialName: 'Socialist Republic of Vietnam', capital: 'Hanoi', continent: 'Asia', region: 'Southeast Asia', lat: 14.058324, lng: 108.277199, flag: '🇻🇳', languages: ['Vietnamese'], areaKm2: 331212, population: 98000000 },
  { id: 'tha', iso2: 'TH', iso3: 'THA', name: 'Thailand', officialName: 'Kingdom of Thailand', capital: 'Bangkok', continent: 'Asia', region: 'Southeast Asia', lat: 15.870032, lng: 100.992541, flag: '🇹🇭', languages: ['Thai'], areaKm2: 513120, population: 71600000 },

  // Africa
  { id: 'zaf', iso2: 'ZA', iso3: 'ZAF', name: 'South Africa', officialName: 'Republic of South Africa', capital: 'Pretoria', continent: 'Africa', region: 'Southern Africa', lat: -30.559482, lng: 22.937506, flag: '🇿🇦', languages: ['Zulu', 'Xhosa', 'Afrikaans', 'English'], areaKm2: 1221037, population: 60000000 },
  { id: 'egy', iso2: 'EG', iso3: 'EGY', name: 'Egypt', officialName: 'Arab Republic of Egypt', capital: 'Cairo', continent: 'Africa', region: 'North Africa', lat: 26.820553, lng: 30.802498, flag: '🇪🇬', languages: ['Arabic'], areaKm2: 1002450, population: 109000000 },
  { id: 'nga', iso2: 'NG', iso3: 'NGA', name: 'Nigeria', officialName: 'Federal Republic of Nigeria', capital: 'Abuja', continent: 'Africa', region: 'West Africa', lat: 9.081999, lng: 8.675277, flag: '🇳🇬', languages: ['English'], areaKm2: 923768, population: 218000000 },
  { id: 'ken', iso2: 'KE', iso3: 'KEN', name: 'Kenya', officialName: 'Republic of Kenya', capital: 'Nairobi', continent: 'Africa', region: 'East Africa', lat: -0.023559, lng: 37.906193, flag: '🇰🇪', languages: ['Swahili', 'English'], areaKm2: 580367, population: 53000000 },
  { id: 'eth', iso2: 'ET', iso3: 'ETH', name: 'Ethiopia', officialName: 'Federal Democratic Republic of Ethiopia', capital: 'Addis Ababa', continent: 'Africa', region: 'East Africa', lat: 9.145, lng: 40.489673, flag: '🇪🇹', languages: ['Amharic'], areaKm2: 1104300, population: 120000000 },
  { id: 'mar', iso2: 'MA', iso3: 'MAR', name: 'Morocco', officialName: 'Kingdom of Morocco', capital: 'Rabat', continent: 'Africa', region: 'North Africa', lat: 31.791702, lng: -7.09262, flag: '🇲🇦', languages: ['Arabic', 'Berber'], areaKm2: 446550, population: 37500000 },
  { id: 'dza', iso2: 'DZ', iso3: 'DZA', name: 'Algeria', officialName: "People's Democratic Republic of Algeria", capital: 'Algiers', continent: 'Africa', region: 'North Africa', lat: 28.033886, lng: 1.659626, flag: '🇩🇿', languages: ['Arabic', 'Berber'], areaKm2: 2381741, population: 44900000 },
  { id: 'gha', iso2: 'GH', iso3: 'GHA', name: 'Ghana', officialName: 'Republic of Ghana', capital: 'Accra', continent: 'Africa', region: 'West Africa', lat: 7.946527, lng: -1.023194, flag: '🇬🇭', languages: ['English'], areaKm2: 238533, population: 32800000 },

  // Oceania
  { id: 'aus', iso2: 'AU', iso3: 'AUS', name: 'Australia', officialName: 'Commonwealth of Australia', capital: 'Canberra', continent: 'Oceania', region: 'Australasia', lat: -25.274398, lng: 133.775136, flag: '🇦🇺', languages: ['English'], areaKm2: 7692024, population: 26000000 },
  { id: 'nzl', iso2: 'NZ', iso3: 'NZL', name: 'New Zealand', officialName: 'New Zealand', capital: 'Wellington', continent: 'Oceania', region: 'Australasia', lat: -40.900557, lng: 174.885971, flag: '🇳🇿', languages: ['English', 'Māori'], areaKm2: 268838, population: 5120000 },
  { id: 'fji', iso2: 'FJ', iso3: 'FJI', name: 'Fiji', officialName: 'Republic of Fiji', capital: 'Suva', continent: 'Oceania', region: 'Melanesia', lat: -17.713371, lng: 178.065032, flag: '🇫🇯', languages: ['English', 'Fijian', 'Hindi'], areaKm2: 18274, population: 924000 },
  { id: 'png', iso2: 'PG', iso3: 'PNG', name: 'Papua New Guinea', officialName: 'Independent State of Papua New Guinea', capital: 'Port Moresby', continent: 'Oceania', region: 'Melanesia', lat: -6.314993, lng: 143.95555, flag: '🇵🇬', languages: ['English', 'Tok Pisin', 'Hiri Motu'], areaKm2: 462840, population: 9900000 }
];

fs.writeFileSync(path.join(dataDir, 'countries.json'), JSON.stringify(countries, null, 2));

// 2. US 50 States Dataset
const usStates = [
  { id: 'AL', name: 'Alabama', capital: 'Montgomery', region: 'South' },
  { id: 'AK', name: 'Alaska', capital: 'Juneau', region: 'West' },
  { id: 'AZ', name: 'Arizona', capital: 'Phoenix', region: 'West' },
  { id: 'AR', name: 'Arkansas', capital: 'Little Rock', region: 'South' },
  { id: 'CA', name: 'California', capital: 'Sacramento', region: 'West' },
  { id: 'CO', name: 'Colorado', capital: 'Denver', region: 'West' },
  { id: 'CT', name: 'Connecticut', capital: 'Hartford', region: 'Northeast' },
  { id: 'DE', name: 'Delaware', capital: 'Dover', region: 'South' },
  { id: 'FL', name: 'Florida', capital: 'Tallahassee', region: 'South' },
  { id: 'GA', name: 'Georgia', capital: 'Atlanta', region: 'South' },
  { id: 'HI', name: 'Hawaii', capital: 'Honolulu', region: 'West' },
  { id: 'ID', name: 'Idaho', capital: 'Boise', region: 'West' },
  { id: 'IL', name: 'Illinois', capital: 'Springfield', region: 'Midwest' },
  { id: 'IN', name: 'Indiana', capital: 'Indianapolis', region: 'Midwest' },
  { id: 'IA', name: 'Iowa', capital: 'Des Moines', region: 'Midwest' },
  { id: 'KS', name: 'Kansas', capital: 'Topeka', region: 'Midwest' },
  { id: 'KY', name: 'Kentucky', capital: 'Frankfort', region: 'South' },
  { id: 'LA', name: 'Louisiana', capital: 'Baton Rouge', region: 'South' },
  { id: 'ME', name: 'Maine', capital: 'Augusta', region: 'Northeast' },
  { id: 'MD', name: 'Maryland', capital: 'Annapolis', region: 'South' },
  { id: 'MA', name: 'Massachusetts', capital: 'Boston', region: 'Northeast' },
  { id: 'MI', name: 'Michigan', capital: 'Lansing', region: 'Midwest' },
  { id: 'MN', name: 'Minnesota', capital: 'Saint Paul', region: 'Midwest' },
  { id: 'MS', name: 'Mississippi', capital: 'Jackson', region: 'South' },
  { id: 'MO', name: 'Missouri', capital: 'Jefferson City', region: 'Midwest' },
  { id: 'MT', name: 'Montana', capital: 'Helena', region: 'West' },
  { id: 'NE', name: 'Nebraska', capital: 'Lincoln', region: 'Midwest' },
  { id: 'NV', name: 'Nevada', capital: 'Carson City', region: 'West' },
  { id: 'NH', name: 'New Hampshire', capital: 'Concord', region: 'Northeast' },
  { id: 'NJ', name: 'New Jersey', capital: 'Trenton', region: 'Northeast' },
  { id: 'NM', name: 'New Mexico', capital: 'Santa Fe', region: 'West' },
  { id: 'NY', name: 'New York', capital: 'Albany', region: 'Northeast' },
  { id: 'NC', name: 'North Carolina', capital: 'Raleigh', region: 'South' },
  { id: 'ND', name: 'North Dakota', capital: 'Bismarck', region: 'Midwest' },
  { id: 'OH', name: 'Ohio', capital: 'Columbus', region: 'Midwest' },
  { id: 'OK', name: 'Oklahoma', capital: 'Oklahoma City', region: 'South' },
  { id: 'OR', name: 'Oregon', capital: 'Salem', region: 'West' },
  { id: 'PA', name: 'Pennsylvania', capital: 'Harrisburg', region: 'Northeast' },
  { id: 'RI', name: 'Rhode Island', capital: 'Providence', region: 'Northeast' },
  { id: 'SC', name: 'South Carolina', capital: 'Columbia', region: 'South' },
  { id: 'SD', name: 'South Dakota', capital: 'Pierre', region: 'Midwest' },
  { id: 'TN', name: 'Tennessee', capital: 'Nashville', region: 'South' },
  { id: 'TX', name: 'Texas', capital: 'Austin', region: 'South' },
  { id: 'UT', name: 'Utah', capital: 'Salt Lake City', region: 'West' },
  { id: 'VT', name: 'Vermont', capital: 'Montpelier', region: 'Northeast' },
  { id: 'VA', name: 'Virginia', capital: 'Richmond', region: 'South' },
  { id: 'WA', name: 'Washington', capital: 'Olympia', region: 'West' },
  { id: 'WV', name: 'West Virginia', capital: 'Charleston', region: 'South' },
  { id: 'WI', name: 'Wisconsin', capital: 'Madison', region: 'Midwest' },
  { id: 'WY', name: 'Wyoming', capital: 'Cheyenne', region: 'West' }
];
fs.writeFileSync(path.join(dataDir, 'us-states.json'), JSON.stringify(usStates, null, 2));

// 3. Physical Geography (Oceans, Seas, Major Rivers, Mountains, Volcanoes, Deserts, Islands)
const physicalFeatures = {
  oceans: [
    { id: 'pacific', name: 'Pacific Ocean', areaMlnKm2: 168.7, maxDepthM: 10928 },
    { id: 'atlantic', name: 'Atlantic Ocean', areaMlnKm2: 85.1, maxDepthM: 8486 },
    { id: 'indian', name: 'Indian Ocean', areaMlnKm2: 70.6, maxDepthM: 7258 },
    { id: 'southern', name: 'Southern Ocean', areaMlnKm2: 21.9, maxDepthM: 7432 },
    { id: 'arctic', name: 'Arctic Ocean', areaMlnKm2: 15.5, maxDepthM: 5550 }
  ],
  seas: [
    { id: 'mediterranean', name: 'Mediterranean Sea', region: 'Europe/Africa/Asia' },
    { id: 'caribbean', name: 'Caribbean Sea', region: 'Americas' },
    { id: 'south_china', name: 'South China Sea', region: 'Asia' },
    { id: 'bering', name: 'Bering Sea', region: 'North Pacific' },
    { id: 'baltic', name: 'Baltic Sea', region: 'Northern Europe' },
    { id: 'black_sea', name: 'Black Sea', region: 'Eastern Europe' },
    { id: 'red_sea', name: 'Red Sea', region: 'Middle East/Africa' }
  ],
  rivers: [
    { id: 'nile', name: 'Nile', lengthKm: 6650, continent: 'Africa' },
    { id: 'amazon', name: 'Amazon', lengthKm: 6400, continent: 'Americas' },
    { id: 'yangtze', name: 'Yangtze', lengthKm: 6300, continent: 'Asia' },
    { id: 'mississippi', name: 'Mississippi-Missouri', lengthKm: 6275, continent: 'Americas' },
    { id: 'danube', name: 'Danube', lengthKm: 2850, continent: 'Europe' },
    { id: 'rhine', name: 'Rhine', lengthKm: 1230, continent: 'Europe' },
    { id: 'ganges', name: 'Ganges', lengthKm: 2525, continent: 'Asia' }
  ],
  mountains: [
    { id: 'everest', name: 'Mount Everest', heightM: 8848, range: 'Himalayas', continent: 'Asia' },
    { id: 'k2', name: 'K2', heightM: 8611, range: 'Karakoram', continent: 'Asia' },
    { id: 'aconcagua', name: 'Aconcagua', heightM: 6961, range: 'Andes', continent: 'Americas' },
    { id: 'denali', name: 'Denali', heightM: 6190, range: 'Alaska Range', continent: 'Americas' },
    { id: 'kilimanjaro', name: 'Mount Kilimanjaro', heightM: 5895, range: 'Eastern Rift', continent: 'Africa' },
    { id: 'elbrus', name: 'Mount Elbrus', heightM: 5642, range: 'Caucasus', continent: 'Europe' },
    { id: 'mont_blanc', name: 'Mont Blanc', heightM: 4808, range: 'Alps', continent: 'Europe' },
    { id: 'fuji', name: 'Mount Fuji', heightM: 3776, range: 'Japanese Alps', continent: 'Asia' }
  ],
  deserts: [
    { id: 'sahara', name: 'Sahara Desert', areaMlnKm2: 9.2, continent: 'Africa' },
    { id: 'arabian', name: 'Arabian Desert', areaMlnKm2: 2.3, continent: 'Asia' },
    { id: 'gobi', name: 'Gobi Desert', areaMlnKm2: 1.3, continent: 'Asia' },
    { id: 'kalahari', name: 'Kalahari Desert', areaMlnKm2: 0.9, continent: 'Africa' },
    { id: 'atacama', name: 'Atacama Desert', areaMlnKm2: 0.1, continent: 'Americas' }
  ]
};
fs.writeFileSync(path.join(dataDir, 'physical-features.json'), JSON.stringify(physicalFeatures, null, 2));

console.log('Normalized geography database built in /data/');
