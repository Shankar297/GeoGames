'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Award, Search, Sparkles } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { LanguageSelector } from './LanguageSelector';

export const Navigation: React.FC = () => {
  const pathname = usePathname();
  const { t } = useLocale();

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/regions/india', label: '🇮🇳 India', highlightSpecial: true },
    { href: '/regions/world', label: t.nav.world },
    { href: '/regions/asia', label: t.nav.asia },
    { href: '/regions/europe', label: t.nav.europe },
    { href: '/regions/americas', label: t.nav.americas },
    { href: '/regions/africa', label: t.nav.africa },
    { href: '/regions/oceania', label: t.nav.oceania },
    { href: '/daily', label: t.nav.dailyChallenge, icon: Award, highlight: true },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#00acc1] text-white shadow-md border-b border-cyan-600/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header: Brand logo + Language switch + Search */}
        <div className="flex items-center justify-between py-3 border-b border-cyan-500/40">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="bg-white text-[#00acc1] p-1.5 rounded-xl shadow-sm group-hover:rotate-6 transition-transform">
              <Globe className="w-5 h-5 fill-[#00acc1]" />
            </div>
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white drop-shadow-sm">
              World Geography Games
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/search"
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs sm:text-sm text-cyan-900 bg-white/95 hover:bg-white rounded-full font-semibold shadow-sm transition-all"
            >
              <Search className="w-3.5 h-3.5 text-[#00acc1]" />
              <span className="hidden sm:inline">{t.nav.search}</span>
            </Link>
            <LanguageSelector />
          </div>
        </div>

        {/* Region navigation bar with prominent India hub */}
        <nav className="flex items-center space-x-1 sm:space-x-2 py-2 overflow-x-auto scrollbar-none text-xs sm:text-sm font-bold uppercase tracking-wider">
          {navLinks.map(link => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  link.highlightSpecial
                    ? isActive
                      ? 'bg-orange-500 text-white shadow-md font-black border border-orange-400 ring-2 ring-white'
                      : 'bg-white text-orange-600 hover:bg-orange-50 shadow-sm font-black'
                    : link.highlight
                    ? 'bg-amber-400 text-slate-950 hover:bg-amber-300 shadow-sm'
                    : isActive
                    ? 'bg-white text-[#00838f] shadow-sm font-black'
                    : 'text-white/90 hover:text-white hover:bg-cyan-600/40'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
