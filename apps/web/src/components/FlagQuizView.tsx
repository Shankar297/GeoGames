'use client';

import React from 'react';
import { GameQuestion } from '@geogames/engine';
import { FlagImage } from './FlagImage';

interface FlagOption {
  id: string;
  name: string;
  iso2?: string;
  flag?: string;
}

interface FlagQuizViewProps {
  currentQuestion: GameQuestion | null;
  options: FlagOption[];
  lastResult: 'correct' | 'incorrect' | 'reveal' | null;
  clickedId: string | null;
  onSelect: (id: string) => void;
}

export const FlagQuizView: React.FC<FlagQuizViewProps> = ({
  currentQuestion,
  options,
  lastResult,
  clickedId,
  onSelect
}) => {
  if (!currentQuestion) return null;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-100 max-w-4xl mx-auto space-y-8">
      {/* Target Prompt Header */}
      <div className="text-center space-y-2">
        <div className="text-xs font-black uppercase tracking-widest text-[#00acc1]">
          FLAG IDENTIFICATION CHALLENGE
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Which flag belongs to <span className="text-[#00acc1] underline decoration-cyan-300 decoration-4">{currentQuestion.targetName}</span>?
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Click the correct national flag below
        </p>
      </div>

      {/* Flag Cards Grid (6 real, colorful high-definition flag cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
        {options.map((opt) => {
          const isTarget = opt.id === currentQuestion.targetId;
          const isClicked = opt.id === clickedId;

          let cardStyle = 'border-2 border-slate-200 hover:border-[#00acc1] hover:shadow-xl bg-slate-50 hover:bg-cyan-50/40';

          if (lastResult === 'correct' && isTarget) {
            cardStyle = 'border-4 border-emerald-500 bg-emerald-50 shadow-emerald-500/20 shadow-xl scale-105';
          } else if (lastResult === 'incorrect' && isClicked) {
            cardStyle = 'border-4 border-rose-500 bg-rose-50 animate-shake';
          } else if (lastResult === 'reveal' && isTarget) {
            cardStyle = 'border-4 border-amber-400 bg-amber-50 animate-pulse';
          }

          return (
            <button
              key={opt.id}
              onClick={() => onSelect(opt.id)}
              className={`rounded-2xl p-5 sm:p-7 flex flex-col items-center justify-center gap-3.5 transition-all duration-200 cursor-pointer active:scale-95 group shadow-sm ${cardStyle}`}
              aria-label={`Flag of ${opt.name}`}
            >
              {/* Real Colorful Flag Image */}
              <div className="group-hover:scale-105 transition-transform duration-200">
                <FlagImage
                  iso2={opt.iso2 || opt.id}
                  alt={`Flag of ${opt.name}`}
                  className="w-28 h-18 sm:w-36 sm:h-24 object-cover rounded-xl shadow-md border-2 border-white/80"
                />
              </div>

              <div className="text-xs sm:text-sm font-bold text-slate-600 group-hover:text-[#00acc1] transition-colors">
                Select Flag
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
