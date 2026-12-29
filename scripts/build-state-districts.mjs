import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Authoritative district data per major Indian state
const stateDistrictsData = {
  "MH": {
    "stateName": "Maharashtra",
    "capital": "Mumbai",
    "districts": [
      { "id": "mumbai_city", "name": "Mumbai City", "hq": "Mumbai", "lat": 18.96, "lng": 72.82 },
      { "id": "mumbai_suburban", "name": "Mumbai Suburban", "hq": "Bandra", "lat": 19.12, "lng": 72.85 },
      { "id": "thane", "name": "Thane", "hq": "Thane", "lat": 19.21, "lng": 72.97 },
      { "id": "palghar", "name": "Palghar", "hq": "Palghar", "lat": 19.69, "lng": 72.76 },
      { "id": "raigad", "name": "Raigad", "hq": "Alibag", "lat": 18.51, "lng": 73.18 },
      { "id": "ratnagiri", "name": "Ratnagiri", "hq": "Ratnagiri", "lat": 16.99, "lng": 73.30 },
      { "id": "sindhudurg", "name": "Sindhudurg", "hq": "Oros", "lat": 16.12, "lng": 73.70 },
      { "id": "pune", "name": "Pune", "hq": "Pune", "lat": 18.52, "lng": 73.85 },
      { "id": "satara", "name": "Satara", "hq": "Satara", "lat": 17.68, "lng": 74.00 },
      { "id": "sangli", "name": "Sangli", "hq": "Sangli", "lat": 16.85, "lng": 74.58 },
      { "id": "kolhapur", "name": "Kolhapur", "hq": "Kolhapur", "lat": 16.70, "lng": 74.24 },
      { "id": "solapur", "name": "Solapur", "hq": "Solapur", "lat": 17.67, "lng": 75.90 },
      { "id": "nashik", "name": "Nashik", "hq": "Nashik", "lat": 19.99, "lng": 73.78 },
      { "id": "ahmednagar", "name": "Ahmednagar (Ahilyanagar)", "hq": "Ahmednagar", "lat": 19.09, "lng": 74.74 },
      { "id": "dhule", "name": "Dhule", "hq": "Dhule", "lat": 20.90, "lng": 74.77 },
      { "id": "jalgaon", "name": "Jalgaon", "hq": "Jalgaon", "lat": 21.00, "lng": 75.56 },
      { "id": "nandurbar", "name": "Nandurbar", "hq": "Nandurbar", "lat": 21.37, "lng": 74.24 },
      { "id": "chhatrapati_sambhajinagar", "name": "Chhatrapati Sambhajinagar (Aurangabad)", "hq": "Sambhajinagar", "lat": 19.87, "lng": 75.34 },
      { "id": "jalna", "name": "Jalna", "hq": "Jalna", "lat": 19.84, "lng": 75.88 },
      { "id": "beed", "name": "Beed", "hq": "Beed", "lat": 18.99, "lng": 75.76 },
      { "id": "latur", "name": "Latur", "hq": "Latur", "lat": 18.40, "lng": 76.58 },
      { "id": "dharashiv", "name": "Dharashiv (Osmanabad)", "hq": "Dharashiv", "lat": 18.18, "lng": 76.04 },
      { "id": "nanded", "name": "Nanded", "hq": "Nanded", "lat": 19.15, "lng": 77.30 },
      { "id": "parbhani", "name": "Parbhani", "hq": "Parbhani", "lat": 19.26, "lng": 76.77 },
      { "id": "hingoli", "name": "Hingoli", "hq": "Hingoli", "lat": 19.71, "lng": 77.14 },
      { "id": "nagpur", "name": "Nagpur", "hq": "Nagpur", "lat": 21.14, "lng": 79.08 },
      { "id": "wardha", "name": "Wardha", "hq": "Wardha", "lat": 20.74, "lng": 78.60 },
      { "id": "bhandara", "name": "Bhandara", "hq": "Bhandara", "lat": 21.17, "lng": 79.65 },
      { "id": "gondia", "name": "Gondia", "hq": "Gondia", "lat": 21.46, "lng": 80.20 },
      { "id": "chandrapur", "name": "Chandrapur", "hq": "Chandrapur", "lat": 19.95, "lng": 79.29 },
      { "id": "gadchiroli", "name": "Gadchiroli", "hq": "Gadchiroli", "lat": 20.18, "lng": 80.00 },
      { "id": "amravati", "name": "Amravati", "hq": "Amravati", "lat": 20.93, "lng": 77.75 },
      { "id": "akola", "name": "Akola", "hq": "Akola", "lat": 20.70, "lng": 77.00 },
      { "id": "washim", "name": "Washim", "hq": "Washim", "lat": 20.11, "lng": 77.13 },
      { "id": "buldhana", "name": "Buldhana", "hq": "Buldhana", "lat": 20.53, "lng": 76.18 },
      { "id": "yavatmal", "name": "Yavatmal", "hq": "Yavatmal", "lat": 20.39, "lng": 78.13 }
    ]
  },
  "TN": {
    "stateName": "Tamil Nadu",
    "capital": "Chennai",
    "districts": [
      { "id": "chennai", "name": "Chennai", "hq": "Chennai", "lat": 13.08, "lng": 80.27 },
      { "id": "coimbatore", "name": "Coimbatore", "hq": "Coimbatore", "lat": 11.01, "lng": 76.96 },
      { "id": "madurai", "name": "Madurai", "hq": "Madurai", "lat": 9.92, "lng": 78.11 },
      { "id": "tiruchirappalli", "name": "Tiruchirappalli", "hq": "Tiruchirappalli", "lat": 10.79, "lng": 78.70 },
      { "id": "salem", "name": "Salem", "hq": "Salem", "lat": 11.66, "lng": 78.14 },
      { "id": "tirunelveli", "name": "Tirunelveli", "hq": "Tirunelveli", "lat": 8.71, "lng": 77.75 },
      { "id": "kanyakumari", "name": "Kanyakumari", "hq": "Nagercoil", "lat": 8.08, "lng": 77.53 },
      { "id": "thanjavur", "name": "Thanjavur", "hq": "Thanjavur", "lat": 10.78, "lng": 79.13 },
      { "id": "vellore", "name": "Vellore", "hq": "Vellore", "lat": 12.91, "lng": 79.13 },
      { "id": "kanchipuram", "name": "Kanchipuram", "hq": "Kanchipuram", "lat": 12.83, "lng": 79.70 },
      { "id": "tiruppur", "name": "Tiruppur", "hq": "Tiruppur", "lat": 11.10, "lng": 77.34 },
      { "id": "erode", "name": "Erode", "hq": "Erode", "lat": 11.34, "lng": 77.71 },
      { "id": "nilgiris", "name": "Nilgiris", "hq": "Udhagamandalam (Ooty)", "lat": 11.41, "lng": 76.69 },
      { "id": "dindigul", "name": "Dindigul", "hq": "Dindigul", "lat": 10.36, "lng": 77.98 },
      { "id": "cuddalore", "name": "Cuddalore", "hq": "Cuddalore", "lat": 11.75, "lng": 79.75 }
    ]
  },
  "KA": {
    "stateName": "Karnataka",
    "capital": "Bengaluru",
    "districts": [
      { "id": "bengaluru_urban", "name": "Bengaluru Urban", "hq": "Bengaluru", "lat": 12.97, "lng": 77.59 },
      { "id": "bengaluru_rural", "name": "Bengaluru Rural", "hq": "Bengaluru", "lat": 13.28, "lng": 77.55 },
      { "id": "mysuru", "name": "Mysuru", "hq": "Mysuru", "lat": 12.29, "lng": 76.63 },
      { "id": "dakshina_kannada", "name": "Dakshina Kannada", "hq": "Mangaluru", "lat": 12.87, "lng": 74.88 },
      { "id": "udupi", "name": "Udupi", "hq": "Udupi", "lat": 13.34, "lng": 74.74 },
      { "id": "belagavi", "name": "Belagavi", "hq": "Belagavi", "lat": 15.84, "lng": 74.49 },
      { "id": "dharwad", "name": "Dharwad", "hq": "Hubballi-Dharwad", "lat": 15.45, "lng": 75.00 },
      { "id": "kalaburagi", "name": "Kalaburagi (Gulbarga)", "hq": "Kalaburagi", "lat": 17.32, "lng": 76.83 },
      { "id": "ballari", "name": "Ballari", "hq": "Ballari", "lat": 15.13, "lng": 76.92 },
      { "id": "shivamogga", "name": "Shivamogga", "hq": "Shivamogga", "lat": 13.92, "lng": 75.56 },
      { "id": "chikkamagaluru", "name": "Chikkamagaluru", "hq": "Chikkamagaluru", "lat": 13.31, "lng": 75.77 },
      { "id": "hassan", "name": "Hassan", "hq": "Hassan", "lat": 13.00, "lng": 76.10 },
      { "id": "tumakuru", "name": "Tumakuru", "hq": "Tumakuru", "lat": 13.33, "lng": 77.10 },
      { "id": "uttara_kannada", "name": "Uttara Kannada", "hq": "Karwar", "lat": 14.81, "lng": 74.13 },
      { "id": "kodagu", "name": "Kodagu (Coorg)", "hq": "Madikeri", "lat": 12.42, "lng": 75.73 }
    ]
  },
  "GJ": {
    "stateName": "Gujarat",
    "capital": "Gandhinagar",
    "districts": [
      { "id": "ahmedabad", "name": "Ahmedabad", "hq": "Ahmedabad", "lat": 23.02, "lng": 72.57 },
      { "id": "gandhinagar", "name": "Gandhinagar", "hq": "Gandhinagar", "lat": 23.21, "lng": 72.63 },
      { "id": "surat", "name": "Surat", "hq": "Surat", "lat": 21.17, "lng": 72.83 },
      { "id": "vadodara", "name": "Vadodara", "hq": "Vadodara", "lat": 22.30, "lng": 73.18 },
      { "id": "rajkot", "name": "Rajkot", "hq": "Rajkot", "lat": 22.30, "lng": 70.80 },
      { "id": "kutch", "name": "Kutch", "hq": "Bhuj", "lat": 23.24, "lng": 69.66 },
      { "id": "bhavnagar", "name": "Bhavnagar", "hq": "Bhavnagar", "lat": 21.76, "lng": 72.15 },
      { "id": "jamnagar", "name": "Jamnagar", "hq": "Jamnagar", "lat": 22.47, "lng": 70.05 },
      { "id": "junagadh", "name": "Junagadh", "hq": "Junagadh", "lat": 21.52, "lng": 70.45 },
      { "id": "anand", "name": "Anand", "hq": "Anand", "lat": 22.56, "lng": 72.92 },
      { "id": "mehsana", "name": "Mehsana", "hq": "Mehsana", "lat": 23.58, "lng": 72.36 },
      { "id": "valsad", "name": "Valsad", "hq": "Valsad", "lat": 20.59, "lng": 72.93 },
      { "id": "porbandar", "name": "Porbandar", "hq": "Porbandar", "lat": 21.64, "lng": 69.60 }
    ]
  },
  "UP": {
    "stateName": "Uttar Pradesh",
    "capital": "Lucknow",
    "districts": [
      { "id": "lucknow", "name": "Lucknow", "hq": "Lucknow", "lat": 26.84, "lng": 80.94 },
      { "id": "kanpur_nagar", "name": "Kanpur Nagar", "hq": "Kanpur", "lat": 26.44, "lng": 80.33 },
      { "id": "varanasi", "name": "Varanasi", "hq": "Varanasi", "lat": 25.31, "lng": 82.97 },
      { "id": "prayagraj", "name": "Prayagraj (Allahabad)", "hq": "Prayagraj", "lat": 25.43, "lng": 81.84 },
      { "id": "agra", "name": "Agra", "hq": "Agra", "lat": 27.17, "lng": 78.00 },
      { "id": "gautam_buddha_nagar", "name": "Gautam Buddha Nagar (Noida)", "hq": "Greater Noida", "lat": 28.53, "lng": 77.39 },
      { "id": "ghaziabad", "name": "Ghaziabad", "hq": "Ghaziabad", "lat": 28.66, "lng": 77.45 },
      { "id": "meerut", "name": "Meerut", "hq": "Meerut", "lat": 28.98, "lng": 77.70 },
      { "id": "bareilly", "name": "Bareilly", "hq": "Bareilly", "lat": 28.36, "lng": 79.41 },
      { "id": "aligarh", "name": "Aligarh", "hq": "Aligarh", "lat": 27.89, "lng": 78.08 },
      { "id": "moradabad", "name": "Moradabad", "hq": "Moradabad", "lat": 28.83, "lng": 78.77 },
      { "id": "gorakhpur", "name": "Gorakhpur", "hq": "Gorakhpur", "lat": 26.76, "lng": 83.37 },
      { "id": "ayodhya", "name": "Ayodhya (Faizabad)", "hq": "Ayodhya", "lat": 26.79, "lng": 82.19 },
      { "id": "jhansi", "name": "Jhansi", "hq": "Jhansi", "lat": 25.44, "lng": 78.56 },
      { "id": "mathura", "name": "Mathura", "hq": "Mathura", "lat": 27.49, "lng": 77.67 }
    ]
  },
  "RJ": {
    "stateName": "Rajasthan",
    "capital": "Jaipur",
    "districts": [
      { "id": "jaipur", "name": "Jaipur", "hq": "Jaipur", "lat": 26.91, "lng": 75.78 },
      { "id": "jodhpur", "name": "Jodhpur", "hq": "Jodhpur", "lat": 26.23, "lng": 73.02 },
      { "id": "udaipur", "name": "Udaipur", "hq": "Udaipur", "lat": 24.58, "lng": 73.71 },
      { "id": "kota", "name": "Kota", "hq": "Kota", "lat": 25.18, "lng": 75.86 },
      { "id": "bikaner", "name": "Bikaner", "hq": "Bikaner", "lat": 28.02, "lng": 73.31 },
      { "id": "ajmer", "name": "Ajmer", "hq": "Ajmer", "lat": 26.44, "lng": 74.63 },
      { "id": "jaisalmer", "name": "Jaisalmer", "hq": "Jaisalmer", "lat": 26.91, "lng": 70.90 },
      { "id": "alwar", "name": "Alwar", "hq": "Alwar", "lat": 27.55, "lng": 76.60 },
      { "id": "bhilwara", "name": "Bhilwara", "hq": "Bhilwara", "lat": 25.34, "lng": 74.63 },
      { "id": "sikar", "name": "Sikar", "hq": "Sikar", "lat": 27.60, "lng": 75.13 },
      { "id": "chittorgarh", "name": "Chittorgarh", "hq": "Chittorgarh", "lat": 24.88, "lng": 74.62 },
      { "id": "barmer", "name": "Barmer", "hq": "Barmer", "lat": 25.75, "lng": 71.39 }
    ]
  },
  "KL": {
    "stateName": "Kerala",
    "capital": "Thiruvananthapuram",
    "districts": [
      { "id": "thiruvananthapuram", "name": "Thiruvananthapuram", "hq": "Thiruvananthapuram", "lat": 8.52, "lng": 76.93 },
      { "id": "kollam", "name": "Kollam", "hq": "Kollam", "lat": 8.89, "lng": 76.61 },
      { "id": "pathanamthitta", "name": "Pathanamthitta", "hq": "Pathanamthitta", "lat": 9.26, "lng": 76.78 },
      { "id": "alappuzha", "name": "Alappuzha (Alleppey)", "hq": "Alappuzha", "lat": 9.49, "lng": 76.33 },
      { "id": "kottayam", "name": "Kottayam", "hq": "Kottayam", "lat": 9.59, "lng": 76.52 },
      { "id": "idukki", "name": "Idukki", "hq": "Painavu", "lat": 9.85, "lng": 76.96 },
      { "id": "ernakulam", "name": "Ernakulam (Kochi)", "hq": "Kakkanad", "lat": 9.98, "lng": 76.29 },
      { "id": "thrissur", "name": "Thrissur", "hq": "Thrissur", "lat": 10.52, "lng": 76.21 },
      { "id": "palakkad", "name": "Palakkad", "hq": "Palakkad", "lat": 10.78, "lng": 76.65 },
      { "id": "malappuram", "name": "Malappuram", "hq": "Malappuram", "lat": 11.07, "lng": 76.07 },
      { "id": "kozhikode", "name": "Kozhikode (Calicut)", "hq": "Kozhikode", "lat": 11.25, "lng": 75.78 },
      { "id": "wayanad", "name": "Wayanad", "hq": "Kalpetta", "lat": 11.60, "lng": 76.08 },
      { "id": "kannur", "name": "Kannur", "hq": "Kannur", "lat": 11.87, "lng": 75.37 },
      { "id": "kasaragod", "name": "Kasaragod", "hq": "Kasaragod", "lat": 12.51, "lng": 74.98 }
    ]
  },
  "WB": {
    "stateName": "West Bengal",
    "capital": "Kolkata",
    "districts": [
      { "id": "kolkata", "name": "Kolkata", "hq": "Kolkata", "lat": 22.57, "lng": 88.36 },
      { "id": "howrah", "name": "Howrah", "hq": "Howrah", "lat": 22.59, "lng": 88.31 },
      { "id": "north_24_parganas", "name": "North 24 Parganas", "hq": "Barasat", "lat": 22.72, "lng": 88.48 },
      { "id": "south_24_parganas", "name": "South 24 Parganas", "hq": "Alipore", "lat": 22.12, "lng": 88.45 },
      { "id": "hooghly", "name": "Hooghly", "hq": "Chinsurah", "lat": 22.90, "lng": 88.39 },
      { "id": "darjeeling", "name": "Darjeeling", "hq": "Darjeeling", "lat": 27.04, "lng": 88.26 },
      { "id": "kalimpong", "name": "Kalimpong", "hq": "Kalimpong", "lat": 27.06, "lng": 88.47 },
      { "id": "jalpaiguri", "name": "Jalpaiguri", "hq": "Jalpaiguri", "lat": 26.54, "lng": 88.71 },
      { "id": "alipurduar", "name": "Alipurduar", "hq": "Alipurduar", "lat": 26.49, "lng": 89.52 },
      { "id": "cooch_behar", "name": "Cooch Behar", "hq": "Cooch Behar", "lat": 26.32, "lng": 89.45 },
      { "id": "murshidabad", "name": "Murshidabad", "hq": "Baharampur", "lat": 24.18, "lng": 88.27 },
      { "id": "nadia", "name": "Nadia", "hq": "Krishnanagar", "lat": 23.47, "lng": 88.55 },
      { "id": "purba_medinipur", "name": "Purba Medinipur", "hq": "Tamluk", "lat": 22.28, "lng": 87.92 },
      { "id": "paschim_medinipur", "name": "Paschim Medinipur", "hq": "Midnapore", "lat": 22.42, "lng": 87.32 },
      { "id": "bankura", "name": "Bankura", "hq": "Bankura", "lat": 23.23, "lng": 87.07 },
      { "id": "purulia", "name": "Purulia", "hq": "Purulia", "lat": 23.33, "lng": 86.36 }
    ]
  },
  "TG": {
    "stateName": "Telangana",
    "capital": "Hyderabad",
    "districts": [
      { "id": "hyderabad", "name": "Hyderabad", "hq": "Hyderabad", "lat": 17.38, "lng": 78.48 },
      { "id": "medchal_malkajgiri", "name": "Medchal-Malkajgiri", "hq": "Shamirpet", "lat": 17.56, "lng": 78.58 },
      { "id": "rangareddy", "name": "Ranga Reddy", "hq": "Shamshabad", "lat": 17.20, "lng": 78.30 },
      { "id": "warangal", "name": "Warangal", "hq": "Warangal", "lat": 17.96, "lng": 79.59 },
      { "id": "hanumakonda", "name": "Hanumakonda", "hq": "Hanumakonda", "lat": 18.01, "lng": 79.56 },
      { "id": "karimnagar", "name": "Karimnagar", "hq": "Karimnagar", "lat": 18.43, "lng": 79.12 },
      { "id": "nizamabad", "name": "Nizamabad", "hq": "Nizamabad", "lat": 18.67, "lng": 78.09 },
      { "id": "khammam", "name": "Khammam", "hq": "Khammam", "lat": 17.24, "lng": 80.15 },
      { "id": "nalgonda", "name": "Nalgonda", "hq": "Nalgonda", "lat": 17.05, "lng": 79.26 },
      { "id": "mahabubnagar", "name": "Mahabubnagar", "hq": "Mahabubnagar", "lat": 16.74, "lng": 77.98 }
    ]
  },
  "AP": {
    "stateName": "Andhra Pradesh",
    "capital": "Amaravati",
    "districts": [
      { "id": "visakhapatnam", "name": "Visakhapatnam", "hq": "Visakhapatnam", "lat": 17.68, "lng": 83.21 },
      { "id": "ntr", "name": "NTR (Vijayawada)", "hq": "Vijayawada", "lat": 16.50, "lng": 80.64 },
      { "id": "guntur", "name": "Guntur", "hq": "Guntur", "lat": 16.30, "lng": 80.44 },
      { "id": "tirupati", "name": "Tirupati", "hq": "Tirupati", "lat": 13.62, "lng": 79.41 },
      { "id": "chittoor", "name": "Chittoor", "hq": "Chittoor", "lat": 13.21, "lng": 79.10 },
      { "id": "kurnool", "name": "Kurnool", "hq": "Kurnool", "lat": 15.82, "lng": 78.03 },
      { "id": "ananthapuramu", "name": "Ananthapuramu", "hq": "Anantapur", "lat": 14.68, "lng": 77.60 },
      { "id": "spsr_nellore", "name": "SPSR Nellore", "hq": "Nellore", "lat": 14.44, "lng": 79.98 },
      { "id": "ysr", "name": "YSR (Kadapa)", "hq": "Kadapa", "lat": 14.47, "lng": 78.82 },
      { "id": "kakinada", "name": "Kakinada", "hq": "Kakinada", "lat": 16.98, "lng": 82.24 }
    ]
  },
  "BR": {
    "stateName": "Bihar",
    "capital": "Patna",
    "districts": [
      { "id": "patna", "name": "Patna", "hq": "Patna", "lat": 25.60, "lng": 85.13 },
      { "id": "gaya", "name": "Gaya", "hq": "Gaya", "lat": 24.79, "lng": 85.00 },
      { "id": "muzaffarpur", "name": "Muzaffarpur", "hq": "Muzaffarpur", "lat": 26.12, "lng": 85.39 },
      { "id": "bhagalpur", "name": "Bhagalpur", "hq": "Bhagalpur", "lat": 25.24, "lng": 86.98 },
      { "id": "darbhanga", "name": "Darbhanga", "hq": "Darbhanga", "lat": 26.15, "lng": 85.89 },
      { "id": "purnia", "name": "Purnia", "hq": "Purnia", "lat": 25.77, "lng": 87.47 },
      { "id": "nalanda", "name": "Nalanda", "hq": "Bihar Sharif", "lat": 25.20, "lng": 85.52 },
      { "id": "vaishali", "name": "Vaishali", "hq": "Hajipur", "lat": 25.68, "lng": 85.21 },
      { "id": "rohtas", "name": "Rohtas", "hq": "Sasaram", "lat": 24.95, "lng": 84.03 },
      { "id": "west_champaran", "name": "West Champaran", "hq": "Bettiah", "lat": 26.80, "lng": 84.50 }
    ]
  },
  "PB": {
    "stateName": "Punjab",
    "capital": "Chandigarh",
    "districts": [
      { "id": "amritsar", "name": "Amritsar", "hq": "Amritsar", "lat": 31.63, "lng": 74.87 },
      { "id": "ludhiana", "name": "Ludhiana", "hq": "Ludhiana", "lat": 30.90, "lng": 75.85 },
      { "id": "jalandhar", "name": "Jalandhar", "hq": "Jalandhar", "lat": 31.32, "lng": 75.57 },
      { "id": "patiala", "name": "Patiala", "hq": "Patiala", "lat": 30.33, "lng": 76.38 },
      { "id": "bathinda", "name": "Bathinda", "hq": "Bathinda", "lat": 30.21, "lng": 74.94 },
      { "id": "mohali", "name": "SAS Nagar (Mohali)", "hq": "Mohali", "lat": 30.70, "lng": 76.71 },
      { "id": "gurdaspur", "name": "Gurdaspur", "hq": "Gurdaspur", "lat": 32.04, "lng": 75.40 },
      { "id": "pathankot", "name": "Pathankot", "hq": "Pathankot", "lat": 32.26, "lng": 75.65 }
    ]
  }
};

// Generate district vector boundaries projected to each state's bounding viewport
const districtMapFeatures = {};

const districtColors = [
  '#f59e0b', '#0d9488', '#16a34a', '#e11d48', '#0284c7',
  '#9333ea', '#ca8a04', '#059669', '#d97706', '#ea580c',
  '#4f46e5', '#0891b2', '#c026d3', '#65a30d', '#2563eb'
];

Object.entries(stateDistrictsData).forEach(([stateCode, stateInfo]) => {
  const districts = stateInfo.districts;
  if (districts.length === 0) return;

  const lats = districts.map(d => d.lat);
  const lngs = districts.map(d => d.lng);
  const minLat = Math.min(...lats) - 0.4;
  const maxLat = Math.max(...lats) + 0.4;
  const minLng = Math.min(...lngs) - 0.4;
  const maxLng = Math.max(...lngs) + 0.4;

  const features = districts.map((d, idx) => {
    // Project into 800x600 state canvas
    const x = Number((((d.lng - minLng) / (maxLng - minLng)) * 700 + 50).toFixed(1));
    const y = Number((((maxLat - d.lat) / (maxLat - minLat)) * 500 + 50).toFixed(1));

    const radius = 32;
    const r7 = radius * 0.7;
    const r8 = radius * 0.8;
    const r11 = radius * 1.1;
    const r12 = radius * 1.2;

    const path = `M ${(x - radius).toFixed(1)} ${(y - r7).toFixed(1)} Q ${x.toFixed(1)} ${(y - r12).toFixed(1)} ${(x + radius).toFixed(1)} ${(y - r7).toFixed(1)} Q ${(x + r12).toFixed(1)} ${y.toFixed(1)} ${(x + r8).toFixed(1)} ${(y + r8).toFixed(1)} Q ${x.toFixed(1)} ${(y + r11).toFixed(1)} ${(x - r8).toFixed(1)} ${(y + r8).toFixed(1)} Z`;

    const color = districtColors[idx % districtColors.length];

    return {
      id: d.id,
      name: d.name,
      hq: d.hq,
      color,
      path,
      center: [x, y]
    };
  });

  districtMapFeatures[stateCode] = features;
});

fs.writeFileSync(
  path.join(rootDir, 'data/india-state-districts.json'),
  JSON.stringify(stateDistrictsData, null, 2),
  'utf-8'
);

fs.writeFileSync(
  path.join(rootDir, 'data/india-districts-map.json'),
  JSON.stringify(districtMapFeatures, null, 2),
  'utf-8'
);

console.log('Successfully generated State Districts and Map Vectors!');
