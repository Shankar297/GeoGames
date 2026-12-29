'use client';

import React from 'react';
import { Sparkles, CheckCircle2, Award } from 'lucide-react';

interface CelebrationToastProps {
  show: boolean;
  targetName: string;
  scoreDelta?: number;
  streak?: number;
}

export const CelebrationToast: React.FC<CelebrationToastProps> = ({
  show,
  targetName,
  scoreDelta = 100,
  streak = 1
}) => {
  if (!show) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-bounce pointer-events-none">
      <div className="bg-emerald-500 text-white px-6 py-3.5 rounded-2xl shadow-2xl border-2 border-emerald-300 flex items-center gap-3.5 backdrop-blur-md">
        <div className="bg-white text-emerald-600 p-1.5 rounded-xl shadow-sm animate-spin">
          <Sparkles className="w-5 h-5 fill-current" />
        </div>

        <div>
          <div className="text-xs font-black uppercase tracking-wider text-emerald-100 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>🎉 Congratulations! Correct!</span>
          </div>
          <div className="text-base sm:text-lg font-black tracking-tight">
            {targetName} <span className="text-amber-200 text-sm font-bold ml-1">+{scoreDelta} pts</span>
          </div>
        </div>

        {streak > 1 && (
          <div className="bg-emerald-600/80 px-2.5 py-1 rounded-xl text-xs font-black text-amber-300 border border-emerald-400/40 ml-1">
            🔥 {streak}x Streak
          </div>
        )}
      </div>
    </div>
  );
};
