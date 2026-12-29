'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, Globe, MapPin } from 'lucide-react';
import { allGames } from '@geogames/geo-data';
import countriesData from '@data/countries.json';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [filterRegion, setFilterRegion] = useState('All');

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();

    // Filter games
    const matchedGames = allGames.filter(g => {
      const matchQuery = !q || g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q) || g.region.toLowerCase().includes(q);
      const matchRegion = filterRegion === 'All' || g.region.toLowerCase() === filterRegion.toLowerCase();
      return matchQuery && matchRegion;
    });

    // Filter countries
    const matchedCountries = !q ? [] : countriesData.filter(c => {
      const matchQuery = c.name.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q) || c.iso3.toLowerCase().includes(q);
      const matchRegion = filterRegion === 'All' || c.continent.toLowerCase() === filterRegion.toLowerCase();
      return matchQuery && matchRegion;
    });

    return { games: matchedGames, countries: matchedCountries };
  }, [query, filterRegion]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Search Input Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Search Geography Games & Countries
        </h1>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by country, capital, region, or game name (e.g. France, Tokyo, Europe, Rivers)..."
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-12 pr-4 py-3.5 text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition-colors shadow-inner"
            autoFocus
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 text-xs">
          {['All', 'World', 'Europe', 'Americas', 'Asia', 'Africa', 'Oceania'].map(r => (
            <button
              key={r}
              onClick={() => setFilterRegion(r)}
              className={`px-3 py-1.5 rounded-full font-medium transition-colors ${
                filterRegion === r
                  ? 'bg-sky-500 text-white font-bold'
                  : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Games Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <Globe className="w-5 h-5 text-sky-400" />
          <span>Games ({filteredResults.games.length})</span>
        </h2>

        {filteredResults.games.length === 0 ? (
          <div className="p-8 text-center bg-slate-900/60 rounded-2xl border border-slate-800 text-slate-400 text-sm">
            No matching geography games found for "{query}".
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredResults.games.map(g => (
              <Link
                key={g.id}
                href={`/games/${g.id}`}
                className="group bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-sky-500/50 rounded-2xl p-5 transition-all shadow-md flex items-center justify-between"
              >
                <div>
                  <div className="text-xs text-sky-400 font-semibold uppercase tracking-wider mb-1">
                    {g.region} • {g.category}
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                    {g.title}
                  </h3>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Matching Geographic Entities (when query is entered) */}
      {query.trim() && (
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-400" />
            <span>Countries & Capitals ({filteredResults.countries.length})</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredResults.countries.slice(0, 18).map(c => (
              <div
                key={c.id}
                className="bg-slate-900 border border-slate-800/80 rounded-xl p-4 flex items-center gap-3 text-xs"
              >
                <span className="text-2xl p-1 bg-slate-800/60 rounded border border-slate-700">{c.flag}</span>
                <div>
                  <div className="font-bold text-white text-sm">{c.name}</div>
                  <div className="text-slate-400">Capital: <span className="text-slate-200">{c.capital}</span></div>
                  <div className="text-slate-500">{c.region} • {c.iso3}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
