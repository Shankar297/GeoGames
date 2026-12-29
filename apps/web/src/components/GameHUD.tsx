'use client';

import React from 'react';
import { RotateCcw, Flame, Award, HelpCircle, Eye } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { GameQuestion } from '@geogames/engine';
import { FlagImage } from './FlagImage';

interface GameHUDProps {
  currentQuestion: GameQuestion | null;
  currentIndex: number;
  totalQuestions: number;
  score: number;
  streak: number;
  attempts: number;
  onRestart: () => void;
  onHint?: () => void;
  onReveal?: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  currentQuestion,
  currentIndex,
  totalQuestions,
  score,
  streak,
  attempts,
  onRestart,
  onHint,
  onReveal
}) => {
  const { t } = useLocale();

  if (!currentQuestion) return null;

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-lg border border-slate-100 text-slate-900 mb-6">
      {/* Top row: Progress & Stats */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3 text-xs sm:text-sm font-semibold">
        <div className="flex items-center gap-4">
          <span className="text-slate-500">
            {t.game.question} <strong className="text-slate-900 text-base font-black">{currentIndex + 1}</strong> {t.game.of} {totalQuestions}
          </span>

          {streak > 1 && (
            <span className="flex items-center gap-1 bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full font-bold animate-pulse border border-amber-300">
              <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>{streak} {t.game.streak}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-cyan-50 border border-cyan-200 px-3.5 py-1 rounded-lg text-cyan-800 font-black text-sm sm:text-base">
            <Award className="w-4 h-4 text-[#00acc1]" />
            <span>{score} pts</span>
          </div>

          <button
            onClick={onRestart}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            title={t.game.restart}
            aria-label={t.game.restart}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Target Prompt */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="flex items-center gap-3.5">
          {currentQuestion.targetId && (
            <FlagImage
              iso2={currentQuestion.targetId}
              alt={`Flag of ${currentQuestion.targetName}`}
              className="w-14 h-10 object-cover rounded-lg shadow-sm border border-slate-200"
            />
          )}

          <div>
            <div className="text-xs uppercase tracking-widest text-[#00acc1] font-black mb-0.5">
              {t.game.find}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              {currentQuestion.prompt}
            </h2>
          </div>
        </div>

        {/* Feedback & Reveal Action Buttons */}
        <div className="flex items-center gap-2">
          {attempts > 0 && attempts < 3 && (
            <span className="text-xs text-rose-700 bg-rose-50 px-3 py-1 rounded-md border border-rose-200 font-bold">
              Try again ({3 - attempts} left)
            </span>
          )}
          {attempts >= 3 && (
            <span className="text-xs text-amber-800 bg-amber-50 px-3 py-1 rounded-md border border-amber-300 font-bold animate-pulse">
              📍 Answer Revealed on Map
            </span>
          )}
          {onReveal && (
            <button
              onClick={onReveal}
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 rounded-lg border border-amber-300 transition-colors shadow-sm"
              title="Show answer location"
            >
              <Eye className="w-3.5 h-3.5 text-amber-600" />
              <span>Reveal Answer</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
