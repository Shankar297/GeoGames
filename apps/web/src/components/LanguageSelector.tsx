'use client';

import React from 'react';
import { useLocale } from '../context/LocaleContext';
import { SupportedLocale } from '@geogames/geo-data';

const LANGUAGES: Array<{ code: SupportedLocale; name: string; flag: string }> = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  { code: 'ba', name: 'Bosanski', flag: '🇧🇦' },
  { code: 'pl', name: 'Polski', flag: '🇵🇱' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

export const LanguageSelector: React.FC = () => {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center space-x-1 sm:space-x-1.5 overflow-x-auto py-1 text-xs">
      {LANGUAGES.map(lang => (
        <button
          key={lang.code}
          onClick={() => setLocale(lang.code)}
          className={`px-2 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${
            locale === lang.code
              ? 'bg-white text-[#00838f] shadow-sm'
              : 'text-white/90 hover:text-white hover:bg-cyan-600/50'
          }`}
          title={lang.name}
          aria-label={`Switch language to ${lang.name}`}
        >
          <span>{lang.flag}</span>
          <span className="hidden lg:inline">{lang.name}</span>
        </button>
      ))}
    </div>
  );
};
