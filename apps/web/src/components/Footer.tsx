import React from 'react';
import Link from 'next/link';
import { Globe, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs py-10 mt-12 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-base font-extrabold text-[#00acc1] mb-3">
              <Globe className="w-5 h-5" />
              <span>World Geography Games</span>
            </div>
            <p className="text-slate-500 leading-relaxed">
              An open, interactive geography learning platform designed to test and expand knowledge of countries, capitals, flags, physical geography, and administrative regions with real political maps.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-3">Regional Hubs</h4>
            <ul className="space-y-2">
              <li><Link href="/regions/world" className="hover:text-[#00acc1] transition-colors">World Geography</Link></li>
              <li><Link href="/regions/europe" className="hover:text-[#00acc1] transition-colors">Europe Quizzes</Link></li>
              <li><Link href="/regions/americas" className="hover:text-[#00acc1] transition-colors">Americas & US States</Link></li>
              <li><Link href="/regions/asia" className="hover:text-[#00acc1] transition-colors">Asia & Middle East</Link></li>
              <li><Link href="/regions/africa" className="hover:text-[#00acc1] transition-colors">Africa Geography</Link></li>
              <li><Link href="/regions/oceania" className="hover:text-[#00acc1] transition-colors">Oceania & Pacific</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-3">Data Provenance & Open GIS</h4>
            <ul className="space-y-2">
              <li>Boundaries: <span className="text-slate-800 font-medium">Natural Earth (Public Domain)</span></li>
              <li>Coordinates: <span className="text-slate-800 font-medium">GeoNames (CC-BY 4.0)</span></li>
              <li>Flags: <span className="text-slate-800 font-medium">Wikimedia Commons (Public Domain / CC0)</span></li>
              <li>Standards: <span className="text-slate-800 font-medium">UN Geospatial & ISO 3166</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-3">Principles</h4>
            <div className="flex items-start gap-2 mb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <span>100% independent codebase, zero proprietary code or tracking.</span>
            </div>
            <div className="flex items-start gap-2">
              <Heart className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
              <span>Free, accessible, multilingual educational resource for everyone.</span>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-slate-400">
          <p>© {new Date().getFullYear()} World Geography Games Platform. Open educational resource.</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0 font-medium">
            <span>WCAG 2.2 AA Accessible</span>
            <span>•</span>
            <span>8 Supported Languages</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
