'use client';

import React from 'react';
import Link from 'next/link';
import { Award, Star, ArrowRight, Play, Sparkles } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useProgress } from '../context/ProgressContext';
import { allGames } from '@geogames/geo-data';
import { RegionIllustration } from '../components/RegionIllustration';

export default function HomePage() {
  const { t } = useLocale();
  const { totalStars, getGameStats } = useProgress();

  const regions = [
    { id: 'india', name: '🇮🇳 INDIA GAMES', desc: '28 States, 8 UTs, Capitals, Major Rivers, Peaks, Monuments & Districts.', count: 7, isSpecial: true },
    { id: 'world', name: 'WORLD GAMES', desc: 'Global oceans, continents, rivers, and worldwide countries.', count: 7 },
    { id: 'asia', name: 'ASIA GAMES', desc: 'Asian countries, capitals, flags, and Middle Eastern geography.', count: 3 },
    { id: 'europe', name: 'EUROPE GAMES', desc: 'European nations, capitals, flags, and regional subdivisions.', count: 3 },
    { id: 'americas', name: 'AMERICAS GAMES', desc: 'North & South America, US 50 States, and Caribbean geography.', count: 4 },
    { id: 'africa', name: 'AFRICA GAMES', desc: 'African countries, capitals, flags, and natural landmarks.', count: 3 },
    { id: 'oceania', name: 'OCEANIA GAMES', desc: 'Australia, New Zealand, Pacific islands and territories.', count: 2 },
  ];

  const featuredGames = allGames.slice(0, 6);

  return (
    <div className="space-y-10">
      {/* Top Banner with India & World Quick Actions */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-wider border border-orange-200">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive World & India Geography Platform</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Learn Geography with Interactive Map Games!
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl">
            Test and build your knowledge of Indian States & UTs, World Countries, Capitals, Flags, Rivers, Mountains, and Oceans.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/regions/india"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-sm sm:text-base transition-all shadow-md shadow-orange-500/20 flex items-center gap-2"
          >
            <span>🇮🇳 Play India Map</span>
          </Link>

          <Link
            href="/games/world-countries"
            className="px-5 py-3 rounded-xl bg-[#00acc1] hover:bg-[#0097a7] text-white font-extrabold text-sm sm:text-base transition-all shadow-md flex items-center gap-2"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Play World Map</span>
          </Link>
        </div>
      </section>

      {/* Exploration Hubs (featuring colorful illustrated cards) */}
      <section className="space-y-5">
        <div className="text-center sm:text-left">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Explore by Region & Country</h2>
          <p className="text-sm text-slate-600">Select a section to start playing interactive geography games</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {regions.map(r => (
            <Link
              key={r.id}
              href={`/regions/${r.id}`}
              className={`group bg-white rounded-2xl border-2 hover:shadow-xl transition-all flex flex-col justify-between p-5 shadow-md ${
                r.isSpecial
                  ? 'border-orange-300 hover:border-orange-500 ring-2 ring-orange-100'
                  : 'border-slate-100 hover:border-[#00acc1]'
              }`}
            >
              <div className="space-y-3">
                {/* Real colorful illustration per continent/country tile */}
                <RegionIllustration regionId={r.id} />

                <p className="text-xs text-slate-500 leading-relaxed font-medium pt-1">
                  {r.desc}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">{r.count} games</span>
                <span className={`px-4 py-2 rounded-lg text-white font-black text-xs tracking-wider uppercase shadow-sm ${
                  r.isSpecial
                    ? 'bg-orange-500 group-hover:bg-orange-600'
                    : 'bg-[#00acc1] group-hover:bg-[#0097a7]'
                }`}>
                  {r.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Geography Games Section */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Popular Geography Games</h2>
            <p className="text-sm text-slate-600">Most played country, capital, flag, and state quizzes</p>
          </div>
          <Link href="/regions/india" className="text-orange-600 hover:underline font-bold text-sm flex items-center gap-1">
            <span>Explore India Games</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredGames.map(g => {
            const stats = getGameStats(g.id);
            const isIndia = g.region === 'India';
            return (
              <Link
                key={g.id}
                href={`/games/${g.id}`}
                className="group bg-white rounded-2xl border border-slate-100 hover:border-[#00acc1] p-5 shadow-md hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2">
                    <span className={isIndia ? 'text-orange-600 font-black' : 'text-[#00acc1]'}>
                      {g.region} • {g.category}
                    </span>
                    {stats && stats.stars > 0 && (
                      <span className="flex items-center gap-1 text-amber-500 font-black">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{stats.stars} Stars</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-black text-slate-900 group-hover:text-[#00acc1] transition-colors mb-1.5">
                    {g.title}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                    {g.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">{g.questionCount} questions</span>
                  <span className={`px-3.5 py-1.5 rounded-lg font-black transition-colors flex items-center gap-1 ${
                    isIndia
                      ? 'bg-orange-50 group-hover:bg-orange-500 text-orange-600 group-hover:text-white'
                      : 'bg-cyan-50 group-hover:bg-[#00acc1] text-[#00acc1] group-hover:text-white'
                  }`}>
                    PLAY NOW <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
