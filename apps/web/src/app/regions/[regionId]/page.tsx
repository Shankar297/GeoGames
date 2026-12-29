'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Globe, ArrowRight, Play, Star, MapPin, Sparkles } from 'lucide-react';
import { allGames } from '@geogames/geo-data';
import { useProgress } from '../../../context/ProgressContext';
import indiaStatesData from '@data/india-states.json';
import stateDistrictsDataRaw from '@data/india-state-districts.json';

const stateDistrictsData = stateDistrictsDataRaw as Record<string, { stateName: string; capital: string; districts: any[] }>;

interface RegionPageProps {
  params: Promise<{ regionId: string }>;
}

export default function RegionPage({ params }: RegionPageProps) {
  const { regionId } = use(params);
  const { getGameStats } = useProgress();

  const isIndia = regionId.toLowerCase() === 'india';
  const formattedRegion = isIndia ? 'India' : (regionId.charAt(0).toUpperCase() + regionId.slice(1));
  const regionGames = allGames.filter(g => g.region.toLowerCase() === regionId.toLowerCase());

  if (regionGames.length === 0 && regionId.toLowerCase() !== 'world' && !isIndia) {
    notFound();
  }

  return (
    <div className="space-y-10">
      {/* Header Banner */}
      <div className={`rounded-3xl p-6 sm:p-8 shadow-lg border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
        isIndia
          ? 'bg-gradient-to-r from-orange-50 via-white to-emerald-50 border-orange-200'
          : 'bg-white border-slate-100'
      }`}>
        <div>
          <div className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest mb-1.5 ${
            isIndia ? 'text-orange-600' : 'text-[#00acc1]'
          }`}>
            <Globe className="w-4 h-4" />
            <span>{isIndia ? 'DEDICATED NATIONAL HUB' : 'CONTINENT HUB'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {isIndia ? '🇮🇳 India Geography & District Explorer' : `${formattedRegion} Geography Games`}
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
            {isIndia
              ? 'Master all 28 States, 8 Union Territories, state capitals, rivers, peaks, heritage monuments, and drill down into every state to learn all districts on interactive maps.'
              : `Test and improve your knowledge of ${formattedRegion} countries, capitals, flags, administrative regions, and natural features.`}
          </p>
        </div>

        {isIndia && (
          <Link
            href="/games/india-states"
            className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-sm transition-all shadow-md shrink-0 flex items-center gap-2"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Play 28 States Map</span>
          </Link>
        )}
      </div>

      {/* State & District Drill-down Explorer Section (Only on India page) */}
      {isIndia && (
        <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border-2 border-orange-100 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-1.5 text-orange-600 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>State & District Drill-down</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Select a State to Explore & Play its District Map
              </h2>
              <p className="text-xs text-slate-500">
                Click any Indian state to load its exclusive district vector map, district quizzes, and interactive explorer.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {indiaStatesData.map((state) => {
              const districtCount = stateDistrictsData[state.id]?.districts?.length || 10;
              const hasDedicatedMap = !!stateDistrictsData[state.id];

              return (
                <Link
                  key={state.id}
                  href={hasDedicatedMap ? `/india/states/${state.id.toLowerCase()}` : `/games/india-states`}
                  className="group p-4 rounded-2xl border-2 border-slate-100 hover:border-orange-500 bg-slate-50 hover:bg-orange-50/50 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold text-orange-600 uppercase tracking-wider mb-1">
                      <span>{state.region} India</span>
                      <span className="text-slate-400">{state.id}</span>
                    </div>

                    <h3 className="text-base font-black text-slate-900 group-hover:text-orange-600 transition-colors">
                      {state.name}
                    </h3>

                    <div className="text-xs text-slate-500 mt-1 space-y-0.5">
                      <div>Capital: <span className="font-semibold text-slate-700">{state.capital}</span></div>
                      <div>Language: <span className="font-semibold text-slate-700">{state.language}</span></div>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-500">{districtCount} Districts</span>
                    <span className="text-orange-600 group-hover:underline font-extrabold flex items-center gap-1">
                      Play Map <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Main Geography Games Grid */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {isIndia ? 'National India Quizzes & Maps' : 'Regional Games'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            {isIndia ? 'Interactive quizzes for all aspects of Indian geography' : 'Select a game to begin'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {regionGames.map(g => {
            const stats = getGameStats(g.id);
            return (
              <Link
                key={g.id}
                href={`/games/${g.id}`}
                className="group bg-white rounded-2xl border-2 border-slate-100 hover:border-[#00acc1] p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#00acc1] font-black uppercase tracking-wider mb-2">
                    <span>{g.category}</span>
                    {stats && stats.stars > 0 && (
                      <span className="flex items-center gap-1 text-amber-500 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{stats.stars} Stars</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-black text-slate-900 group-hover:text-[#00acc1] transition-colors mb-2">
                    {g.title}
                  </h3>

                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    {g.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-400">{g.questionCount} questions</span>
                  <span className="px-3.5 py-1.5 rounded-lg bg-cyan-50 group-hover:bg-[#00acc1] text-[#00acc1] group-hover:text-white transition-colors flex items-center gap-1 font-black">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play</span>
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
