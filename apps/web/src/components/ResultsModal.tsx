'use client';

import React from 'react';
import Link from 'next/link';
import { Star, Trophy, RotateCcw, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

interface ResultsModalProps {
  score: number;
  accuracy: number;
  stars: 1 | 2 | 3;
  firstTryCount: number;
  totalQuestions: number;
  elapsedSeconds: number;
  onPlayAgain: () => void;
  nextGameHref?: string;
}

export const ResultsModal: React.FC<ResultsModalProps> = ({
  score,
  accuracy,
  stars,
  firstTryCount,
  totalQuestions,
  elapsedSeconds,
  onPlayAgain,
  nextGameHref = '/'
}) => {
  const { t } = useLocale();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-center text-white transform animate-scale-up">
        {/* Star Rating Display */}
        <div className="flex items-center justify-center gap-2 mb-4">
          {[1, 2, 3].map(s => (
            <Star
              key={s}
              className={`w-10 h-10 ${
                s <= stars
                  ? 'text-amber-400 fill-amber-400 animate-bounce'
                  : 'text-slate-700'
              }`}
            />
          ))}
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-1">
          {t.game.summaryTitle}
        </h3>
        <p className="text-sm text-slate-400 mb-6">
          {t.game.greatJob}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 mb-6">
          <div>
            <div className="text-xs text-slate-400 mb-1">{t.game.score}</div>
            <div className="text-lg sm:text-xl font-bold text-sky-400">{score}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 mb-1">{t.game.accuracy}</div>
            <div className="text-lg sm:text-xl font-bold text-emerald-400">{accuracy}%</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 mb-1">{t.game.time}</div>
            <div className="text-lg sm:text-xl font-bold text-indigo-400">{elapsedSeconds}s</div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-slate-400 mb-6">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>
            {t.game.correctFirstTry}: <strong className="text-white">{firstTryCount}/{totalQuestions}</strong>
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={onPlayAgain}
            className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.game.playAgain}</span>
          </button>

          <Link
            href={nextGameHref}
            className="w-full py-3 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-lg shadow-sky-900/40"
          >
            <span>{t.game.nextGame}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
