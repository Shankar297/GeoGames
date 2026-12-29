export type SupportedLocale = 'en' | 'es' | 'de' | 'fr' | 'nl' | 'ba' | 'pl' | 'ar';

export interface TranslationDictionary {
  appName: string;
  tagline: string;
  nav: {
    home: string;
    world: string;
    africa: string;
    americas: string;
    asia: string;
    europe: string;
    oceania: string;
    dailyChallenge: string;
    search: string;
  };
  game: {
    find: string;
    score: string;
    streak: string;
    accuracy: string;
    time: string;
    question: string;
    of: string;
    restart: string;
    nextGame: string;
    summaryTitle: string;
    correctFirstTry: string;
    greatJob: string;
    playAgain: string;
    hint: string;
  };
  categories: {
    countries: string;
    capitals: string;
    flags: string;
    subdivisions: string;
    rivers: string;
    mountains: string;
    waterBodies: string;
    islands: string;
    deserts: string;
  };
}

export const translations: Record<SupportedLocale, TranslationDictionary> = {
  en: {
    appName: 'GeoGames',
    tagline: 'Learn world geography with interactive map games and quizzes',
    nav: {
      home: 'Home',
      world: 'World',
      africa: 'Africa',
      americas: 'Americas',
      asia: 'Asia',
      europe: 'Europe',
      oceania: 'Oceania',
      dailyChallenge: 'Daily Challenge',
      search: 'Search Games & Countries...'
    },
    game: {
      find: 'Find',
      score: 'Score',
      streak: 'Streak',
      accuracy: 'Accuracy',
      time: 'Time',
      question: 'Question',
      of: 'of',
      restart: 'Restart',
      nextGame: 'Next Game',
      summaryTitle: 'Game Complete!',
      correctFirstTry: 'Correct on First Try',
      greatJob: 'Outstanding Geography Knowledge!',
      playAgain: 'Play Again',
      hint: 'Hint'
    },
    categories: {
      countries: 'Countries',
      capitals: 'Capitals',
      flags: 'Flags',
      subdivisions: 'Subdivisions & States',
      rivers: 'Rivers',
      mountains: 'Mountains & Volcanoes',
      waterBodies: 'Oceans & Seas',
      islands: 'Islands & Archipelagos',
      deserts: 'Deserts'
    }
  },
  es: {
    appName: 'GeoGames',
    tagline: 'Aprende geografía mundial con juegos interactivos de mapas y cuestionarios',
    nav: {
      home: 'Inicio',
      world: 'Mundo',
      africa: 'África',
      americas: 'América',
      asia: 'Asia',
      europe: 'Europa',
      oceania: 'Oceanía',
      dailyChallenge: 'Reto Diario',
      search: 'Buscar juegos y países...'
    },
    game: {
      find: 'Encuentra',
      score: 'Puntuación',
      streak: 'Racha',
      accuracy: 'Precisión',
      time: 'Tiempo',
      question: 'Pregunta',
      of: 'de',
      restart: 'Reiniciar',
      nextGame: 'Siguiente Juego',
      summaryTitle: '¡Juego Completado!',
      correctFirstTry: 'Correcto al Primer Intento',
      greatJob: '¡Excelente conocimiento geográfico!',
      playAgain: 'Jugar de Nuevo',
      hint: 'Pista'
    },
    categories: {
      countries: 'Países',
      capitals: 'Capitales',
      flags: 'Banderas',
      subdivisions: 'Estados y Provincias',
      rivers: 'Ríos',
      mountains: 'Montañas y Volcanes',
      waterBodies: 'Océanos y Mares',
      islands: 'Islas y Archipiélagos',
      deserts: 'Desiertos'
    }
  },
  de: {
    appName: 'GeoGames',
    tagline: 'Lerne Weltgeografie mit interaktiven Kartenspielen und Quizzen',
    nav: {
      home: 'Startseite',
      world: 'Welt',
      africa: 'Afrika',
      americas: 'Amerika',
      asia: 'Asien',
      europe: 'Europa',
      oceania: 'Ozeanien',
      dailyChallenge: 'Tägliche Herausforderung',
      search: 'Spiele & Länder suchen...'
    },
    game: {
      find: 'Finde',
      score: 'Punkte',
      streak: 'Serie',
      accuracy: 'Genauigkeit',
      time: 'Zeit',
      question: 'Frage',
      of: 'von',
      restart: 'Neu starten',
      nextGame: 'Nächstes Spiel',
      summaryTitle: 'Spiel beendet!',
      correctFirstTry: 'Richtig beim ersten Versuch',
      greatJob: 'Hervorragendes Geografiewissen!',
      playAgain: 'Nochmal spielen',
      hint: 'Hinweis'
    },
    categories: {
      countries: 'Länder',
      capitals: 'Hauptstädte',
      flags: 'Flaggen',
      subdivisions: 'Bundesländer & Regionen',
      rivers: 'Flüsse',
      mountains: 'Berge & Vulkane',
      waterBodies: 'Ozeane & Meere',
      islands: 'Inseln & Archipele',
      deserts: 'Wüsten'
    }
  },
  fr: {
    appName: 'GeoGames',
    tagline: 'Apprenez la géographie mondiale avec des jeux de cartes interactifs',
    nav: {
      home: 'Accueil',
      world: 'Monde',
      africa: 'Afrique',
      americas: 'Amériques',
      asia: 'Asie',
      europe: 'Europe',
      oceania: 'Océanie',
      dailyChallenge: 'Défi Quotidien',
      search: 'Rechercher des jeux et pays...'
    },
    game: {
      find: 'Trouve',
      score: 'Score',
      streak: 'Série',
      accuracy: 'Précision',
      time: 'Temps',
      question: 'Question',
      of: 'sur',
      restart: 'Recommencer',
      nextGame: 'Jeu Suivant',
      summaryTitle: 'Jeu Terminé !',
      correctFirstTry: 'Correct au premier essai',
      greatJob: 'Excellente culture géographique !',
      playAgain: 'Rejouer',
      hint: 'Indice'
    },
    categories: {
      countries: 'Pays',
      capitals: 'Capitales',
      flags: 'Drapeaux',
      subdivisions: 'Régions & Provinces',
      rivers: 'Fleuves',
      mountains: 'Montagnes & Volcans',
      waterBodies: 'Océans & Mers',
      islands: 'Îles & Archipels',
      deserts: 'Déserts'
    }
  },
  nl: {
    appName: 'GeoGames',
    tagline: 'Leer wereldgeografie met interactieve kaartspellen en quizzen',
    nav: {
      home: 'Home',
      world: 'Wereld',
      africa: 'Afrika',
      americas: 'Amerika',
      asia: 'Azië',
      europe: 'Europa',
      oceania: 'Oceanië',
      dailyChallenge: 'Dagelijkse Uitdaging',
      search: 'Zoek spellen en landen...'
    },
    game: {
      find: 'Zoek',
      score: 'Score',
      streak: 'Reeks',
      accuracy: 'Nauwkeurigheid',
      time: 'Tijd',
      question: 'Vraag',
      of: 'van',
      restart: 'Herstarten',
      nextGame: 'Volgend Spel',
      summaryTitle: 'Spel Voltooid!',
      correctFirstTry: 'In één keer goed',
      greatJob: 'Uitstekende topografische kennis!',
      playAgain: 'Opnieuw Spelen',
      hint: 'Hint'
    },
    categories: {
      countries: 'Landen',
      capitals: 'Hoofdsteden',
      flags: 'Vlaggen',
      subdivisions: 'Provincies & Staten',
      rivers: 'Rivieren',
      mountains: 'Bergen & Vulkanen',
      waterBodies: 'Oceanen & Zeeën',
      islands: 'Eilanden & Archipels',
      deserts: 'Woestijnen'
    }
  },
  ba: {
    appName: 'GeoGames',
    tagline: 'Učite geografiju svijeta uz interaktivne igre na mapi i kvizove',
    nav: {
      home: 'Početna',
      world: 'Svijet',
      africa: 'Afrika',
      americas: 'Amerika',
      asia: 'Azija',
      europe: 'Evropa',
      oceania: 'Okeanija',
      dailyChallenge: 'Dnevni Izazov',
      search: 'Pretraži igre i države...'
    },
    game: {
      find: 'Pronađi',
      score: 'Rezultat',
      streak: 'Niz',
      accuracy: 'Tačnost',
      time: 'Vrijeme',
      question: 'Pitanje',
      of: 'od',
      restart: 'Ponovo',
      nextGame: 'Sljedeća Igra',
      summaryTitle: 'Igra Završena!',
      correctFirstTry: 'Tačno iz prvog pokušaja',
      greatJob: 'Izvrsno znanje geografije!',
      playAgain: 'Igraj Ponovo',
      hint: 'Pomoć'
    },
    categories: {
      countries: 'Države',
      capitals: 'Glavni Gradovi',
      flags: 'Zastave',
      subdivisions: 'Regije i Kantoni',
      rivers: 'Rijeke',
      mountains: 'Planine i Vulkani',
      waterBodies: 'Okeani i Mora',
      islands: 'Ostrva i Arhipelazi',
      deserts: 'Pustinje'
    }
  },
  pl: {
    appName: 'GeoGames',
    tagline: 'Ucz się geografii świata z interaktywnymi grami na mapie i quizami',
    nav: {
      home: 'Strona Główna',
      world: 'Świat',
      africa: 'Afryka',
      americas: 'Ameryki',
      asia: 'Azja',
      europe: 'Europa',
      oceania: 'Oceania',
      dailyChallenge: 'Wyzwanie Dnia',
      search: 'Szukaj gier i państw...'
    },
    game: {
      find: 'Znajdź',
      score: 'Wynik',
      streak: 'Seria',
      accuracy: 'Dokładność',
      time: 'Czas',
      question: 'Pytanie',
      of: 'z',
      restart: 'Od nowa',
      nextGame: 'Następna Gra',
      summaryTitle: 'Koniec Gry!',
      correctFirstTry: 'Poprawnie za 1. razem',
      greatJob: 'Wspaniała wiedza geograficzna!',
      playAgain: 'Zagraj Ponownie',
      hint: 'Podpowiedź'
    },
    categories: {
      countries: 'Państwa',
      capitals: 'Stolice',
      flags: 'Flagi',
      subdivisions: 'Województwa i Regiony',
      rivers: 'Rzeki',
      mountains: 'Góry i Wulkany',
      waterBodies: 'Oceany i Morza',
      islands: 'Wyspy i Archipelagi',
      deserts: 'Pustynie'
    }
  },
  ar: {
    appName: 'ألعاب الجغرافيا',
    tagline: 'تعلم جغرافيا العالم من خلال ألعاب الخرائط التفاعلية والاختبارات',
    nav: {
      home: 'الرئيسية',
      world: 'العالم',
      africa: 'أفريقيا',
      americas: 'الأمريكتان',
      asia: 'آسيا',
      europe: 'أوروبا',
      oceania: 'أوقيانوسيا',
      dailyChallenge: 'التحدي اليومي',
      search: 'ابحث عن الألعاب والدول...'
    },
    game: {
      find: 'حدد موقع',
      score: 'النقاط',
      streak: 'التتالي',
      accuracy: 'الدقة',
      time: 'الوقت',
      question: 'السؤال',
      of: 'من',
      restart: 'إعادة البدء',
      nextGame: 'اللعبة التالية',
      summaryTitle: 'اكتملت اللعبة!',
      correctFirstTry: 'صحيح من المحاولة الأولى',
      greatJob: 'معرفة جغرافية متميزة!',
      playAgain: 'العب مرة أخرى',
      hint: 'تلميح'
    },
    categories: {
      countries: 'الدول',
      capitals: 'العواصم',
      flags: 'الأعلام',
      subdivisions: 'الولايات والمقاطعات',
      rivers: 'الأنهار',
      mountains: 'الجبال والبراكين',
      waterBodies: 'المحيطات والبحار',
      islands: 'الجزر والأرخبيلات',
      deserts: 'الصحاري'
    }
  }
};
