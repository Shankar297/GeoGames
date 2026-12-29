'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface GameRecord {
  gameId: string;
  bestScore: number;
  bestAccuracy: number;
  stars: number;
  lastPlayedAt: string;
  timesPlayed: number;
}

interface ProgressContextType {
  progress: Record<string, GameRecord>;
  saveGameResult: (gameId: string, score: number, accuracy: number, stars: number) => void;
  getGameStats: (gameId: string) => GameRecord | null;
  totalStars: number;
}

const ProgressContext = createContext<ProgressContextType | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<Record<string, GameRecord>>({});

  useEffect(() => {
    try {
      const data = localStorage.getItem('geogames_user_progress');
      if (data) {
        setProgress(JSON.parse(data));
      }
    } catch (e) {
      console.error('Error loading progress:', e);
    }
  }, []);

  const saveGameResult = (gameId: string, score: number, accuracy: number, stars: number) => {
    setProgress(prev => {
      const existing = prev[gameId];
      const updated: GameRecord = {
        gameId,
        bestScore: existing ? Math.max(existing.bestScore, score) : score,
        bestAccuracy: existing ? Math.max(existing.bestAccuracy, accuracy) : accuracy,
        stars: existing ? Math.max(existing.stars, stars) : stars,
        lastPlayedAt: new Date().toISOString(),
        timesPlayed: (existing ? existing.timesPlayed : 0) + 1
      };
      const next = { ...prev, [gameId]: updated };
      localStorage.setItem('geogames_user_progress', JSON.stringify(next));
      return next;
    });
  };

  const getGameStats = (gameId: string): GameRecord | null => {
    return progress[gameId] || null;
  };

  const totalStars = Object.values(progress).reduce((sum, r) => sum + r.stars, 0);

  return (
    <ProgressContext.Provider value={{ progress, saveGameResult, getGameStats, totalStars }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
