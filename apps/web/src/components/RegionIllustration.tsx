'use client';

import React from 'react';
import { FlagImage } from './FlagImage';

interface RegionIllustrationProps {
  regionId: string;
}

export const RegionIllustration: React.FC<RegionIllustrationProps> = ({ regionId }) => {
  switch (regionId) {
    case 'india':
      return (
        <div className="w-full h-36 rounded-2xl bg-gradient-to-r from-orange-400 via-amber-200 to-emerald-500 p-3 flex items-center justify-center relative overflow-hidden shadow-inner group-hover:scale-105 transition-transform duration-300">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />
          <div className="relative z-10 flex flex-col items-center gap-2">
            <FlagImage iso2="in" className="w-24 h-15 object-cover rounded-xl shadow-2xl border-2 border-white" />
            <span className="text-xs font-black text-slate-900 bg-white/90 backdrop-blur px-3 py-0.5 rounded-full shadow-sm">
              🇮🇳 Bharat • India
            </span>
          </div>
        </div>
      );

    case 'world':
      return (
        <div className="w-full h-36 rounded-2xl bg-[#ff9800] p-4 flex items-center justify-center relative overflow-hidden shadow-inner group-hover:scale-105 transition-transform duration-300">
          <svg viewBox="0 0 200 120" className="w-full h-full drop-shadow-md">
            {/* Folded Map Shape */}
            <polygon points="10,20 60,35 140,20 190,35 190,105 140,90 60,105 10,90" fill="#2563eb" stroke="#1d4ed8" strokeWidth="2" />
            <polygon points="60,35 140,20 140,90 60,105" fill="#3b82f6" opacity="0.9" />
            <polygon points="140,20 190,35 190,105 140,90" fill="#1d4ed8" opacity="0.9" />
            {/* Continent shapes on map */}
            <path d="M 25 45 Q 40 40 45 55 Q 35 70 25 65 Z" fill="#60a5fa" />
            <path d="M 75 45 Q 110 35 125 55 Q 115 80 80 75 Z" fill="#93c5fd" />
            <path d="M 155 50 Q 175 45 180 65 Q 170 85 155 80 Z" fill="#60a5fa" />
            <path d="M 35 75 Q 45 75 45 90 Q 35 95 30 85 Z" fill="#93c5fd" />
          </svg>
        </div>
      );

    case 'africa':
      return (
        <div className="w-full h-36 rounded-2xl bg-[#fbc02d] p-3 flex items-center justify-center relative overflow-hidden shadow-inner group-hover:scale-105 transition-transform duration-300">
          <svg viewBox="0 0 120 120" className="h-full drop-shadow-lg">
            {/* Globe Outer Ring */}
            <circle cx="60" cy="60" r="54" fill="#0284c7" stroke="#1e293b" strokeWidth="3" />
            {/* Africa Continent Shape */}
            <path
              d="M 45 28 Q 72 24 82 40 Q 86 54 74 65 Q 68 85 60 98 Q 50 82 50 68 Q 36 60 36 44 Q 40 32 45 28 Z"
              fill="#22c55e"
              stroke="#15803d"
              strokeWidth="2"
            />
            {/* Madagascar */}
            <ellipse cx="84" cy="78" rx="4" ry="10" transform="rotate(-20 84 78)" fill="#22c55e" stroke="#15803d" strokeWidth="1" />
            {/* Europe/Arabia top hint */}
            <path d="M 48 18 Q 65 14 78 22" fill="none" stroke="#ca8a04" strokeWidth="3" />
          </svg>
        </div>
      );

    case 'americas':
      return (
        <div className="w-full h-36 rounded-2xl bg-[#00897b] p-3 flex items-center justify-center relative overflow-hidden shadow-inner group-hover:scale-105 transition-transform duration-300">
          <svg viewBox="0 0 120 120" className="h-full drop-shadow-lg">
            {/* Globe Outer Ring */}
            <circle cx="60" cy="60" r="54" fill="#0284c7" stroke="#1e293b" strokeWidth="3" />
            {/* North America */}
            <path
              d="M 28 20 Q 55 16 68 30 Q 58 45 48 48 Q 42 56 42 62 Q 32 50 25 36 Z"
              fill="#84cc16"
              stroke="#4d7c0f"
              strokeWidth="2"
            />
            {/* South America */}
            <path
              d="M 45 64 Q 62 66 65 76 Q 58 96 48 106 Q 40 94 40 76 Z"
              fill="#22c55e"
              stroke="#15803d"
              strokeWidth="2"
            />
          </svg>
        </div>
      );

    case 'asia':
      return (
        <div className="w-full h-36 rounded-2xl bg-[#7b1fa2] p-3 flex items-center justify-center relative overflow-hidden shadow-inner group-hover:scale-105 transition-transform duration-300">
          <svg viewBox="0 0 120 120" className="h-full drop-shadow-lg">
            <circle cx="60" cy="60" r="54" fill="#0284c7" stroke="#1e293b" strokeWidth="3" />
            {/* Asia continent */}
            <path
              d="M 28 26 Q 60 18 96 32 Q 98 62 82 74 Q 68 70 60 82 Q 52 64 42 58 Q 30 50 28 26 Z"
              fill="#f59e0b"
              stroke="#b45309"
              strokeWidth="2"
            />
            {/* Japan & Indonesian archipelagos */}
            <ellipse cx="100" cy="46" rx="3" ry="8" transform="rotate(25 100 46)" fill="#fbbf24" />
            <circle cx="75" cy="90" r="3" fill="#fbbf24" />
            <circle cx="85" cy="92" r="3.5" fill="#fbbf24" />
          </svg>
        </div>
      );

    case 'europe':
      return (
        <div className="w-full h-36 rounded-2xl bg-[#43a047] p-3 flex items-center justify-center relative overflow-hidden shadow-inner group-hover:scale-105 transition-transform duration-300">
          <svg viewBox="0 0 120 120" className="h-full drop-shadow-lg">
            <circle cx="60" cy="60" r="54" fill="#0284c7" stroke="#1e293b" strokeWidth="3" />
            {/* Europe continent */}
            <path
              d="M 35 30 Q 55 22 75 30 Q 78 50 68 62 Q 52 68 40 60 Q 30 48 35 30 Z"
              fill="#fbbf24"
              stroke="#d97706"
              strokeWidth="2"
            />
            {/* British Isles */}
            <ellipse cx="32" cy="38" rx="5" ry="8" transform="rotate(-15 32 38)" fill="#fde047" stroke="#d97706" strokeWidth="1" />
            {/* Scandinavia */}
            <path d="M 52 14 Q 62 10 65 24 Q 55 26 52 14 Z" fill="#fde047" stroke="#d97706" strokeWidth="1" />
            {/* Italy boot */}
            <path d="M 55 60 L 60 76 L 65 74" fill="none" stroke="#d97706" strokeWidth="3" />
          </svg>
        </div>
      );

    case 'oceania':
      return (
        <div className="w-full h-36 rounded-2xl bg-[#0288d1] p-3 flex items-center justify-center relative overflow-hidden shadow-inner group-hover:scale-105 transition-transform duration-300">
          <svg viewBox="0 0 120 120" className="h-full drop-shadow-lg">
            <circle cx="60" cy="60" r="54" fill="#0369a1" stroke="#1e293b" strokeWidth="3" />
            {/* Australia landmass */}
            <path
              d="M 40 50 Q 75 42 85 58 Q 80 82 65 85 Q 45 88 35 70 Q 34 56 40 50 Z"
              fill="#fb923c"
              stroke="#c2410c"
              strokeWidth="2"
            />
            {/* New Zealand */}
            <ellipse cx="94" cy="85" rx="3" ry="8" transform="rotate(35 94 85)" fill="#fdba74" />
            <ellipse cx="98" cy="94" rx="2.5" ry="6" transform="rotate(35 98 94)" fill="#fdba74" />
          </svg>
        </div>
      );

    default:
      return (
        <div className="w-full h-36 rounded-2xl bg-cyan-600 p-4 flex items-center justify-center">
          <span className="text-5xl">🌍</span>
        </div>
      );
  }
};
