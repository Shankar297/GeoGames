'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Award, Sparkles, Trophy } from 'lucide-react';
import { useLocale } from '../../context/LocaleContext';
import { useProgress } from '../../context/ProgressContext';
import { allGames } from '@geogames/geo-data';
import { GeoGameEngine, seededRandom, getDailySeed, GameQuestion } from '@geogames/engine';
import { GameHUD } from '../../components/GameHUD';
import { InteractiveMap } from '../../components/InteractiveMap';
import { ResultsModal } from '../../components/ResultsModal';
import { CelebrationToast } from '../../components/CelebrationToast';
import { getMapFeaturesForGame } from '../../utils/mapData';
import countriesData from '@data/countries.json';

export default function DailyChallengePage() {
  const { t } = useLocale();
  const { saveGameResult } = useProgress();

  const [engine, setEngine] = useState<GeoGameEngine | null>(null);
  const [engineState, setEngineState] = useState<any>(null);
  const [activeQuestion, setActiveQuestion] = useState<GameQuestion | null>(null);
  const [clickedId, setClickedId] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [celebration, setCelebration] = useState<{ show: boolean; name: string; scoreDelta: number; streak: number }>({
    show: false,
    name: '',
    scoreDelta: 100,
    streak: 1
  });

  const dailySeed = getDailySeed();
  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  useEffect(() => {
    const rng = seededRandom(dailySeed);
    const shuffled = [...countriesData].sort(() => rng() - 0.5);
    const selected = shuffled.slice(0, 10);

    const questions: GameQuestion[] = selected.map((item, idx) => {
      const otherOptions = countriesData.filter(o => o.id !== item.id).sort(() => rng() - 0.5).slice(0, 3);
      const allOptions = [...otherOptions, item].sort(() => rng() - 0.5).map(o => ({
        id: o.id,
        label: o.name
      }));

      return {
        id: `daily-${idx}`,
        targetId: item.id,
        targetName: item.name,
        prompt: `Locate: ${item.name}`,
        options: allOptions
      };
    });

    const newEngine = new GeoGameEngine(`daily-${dailySeed}`, questions);
    setEngine(newEngine);
    setEngineState(newEngine.getState());
    setActiveQuestion(questions[0] || null);
    setShowResults(false);
    setClickedId(null);
    setIsLocked(false);
    setCelebration({ show: false, name: '', scoreDelta: 100, streak: 1 });
  }, [dailySeed]);

  const handleSelect = (selectedId: string) => {
    if (isLocked || !engine || !engineState || engineState.status !== 'playing' || !activeQuestion) return;

    setClickedId(selectedId);
    const result = engine.submitAnswer(selectedId);
    const updatedState = engine.getState();

    if (result.isCorrect) {
      setIsLocked(true);
      setCelebration({
        show: true,
        name: activeQuestion.targetName,
        scoreDelta: result.scoreDelta,
        streak: updatedState.streak
      });

      setEngineState({
        ...updatedState,
        lastAnswerResult: 'correct'
      });

      setTimeout(() => {
        setCelebration(prev => ({ ...prev, show: false }));
        setIsLocked(false);
        setClickedId(null);

        if (result.isComplete) {
          const accuracy = engine.getAccuracy();
          const stars = engine.getStarRating();
          saveGameResult(`daily-${dailySeed}`, updatedState.score, accuracy, stars);
          setShowResults(true);
        } else {
          setActiveQuestion(updatedState.currentQuestion);
          setEngineState(updatedState);
        }
      }, 2000);
    } else {
      setEngineState(updatedState);
    }
  };

  const handleReveal = () => {
    if (!engine || !engineState) return;
    setEngineState({
      ...engine.getState(),
      lastAnswerResult: 'reveal'
    });
  };

  const handleRestart = () => {
    window.location.reload();
  };

  const mapFeatures = getMapFeaturesForGame('world-countries', countriesData as any);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* 2-Second Congratulations Toast */}
      <CelebrationToast
        show={celebration.show}
        targetName={celebration.name}
        scoreDelta={celebration.scoreDelta}
        streak={celebration.streak}
      />

      {/* Breadcrumb */}
      <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-[#00acc1] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
        <span className="flex items-center gap-1 text-amber-600 font-black uppercase tracking-wider">
          <Trophy className="w-3.5 h-3.5" />
          <span>Daily Global Challenge</span>
        </span>
      </div>

      {/* Daily Banner */}
      <div className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 rounded-3xl p-6 shadow-xl text-slate-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-2 border-amber-300">
        <div>
          <div className="inline-flex items-center gap-1 bg-white/70 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-1.5">
            <Sparkles className="w-3 h-3 text-amber-700" />
            <span>{todayFormatted}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Today’s 10-Question Daily Challenge
          </h1>
          <p className="text-xs sm:text-sm text-slate-800 mt-0.5 font-medium">
            Same challenge for all players worldwide today. Test your daily global knowledge!
          </p>
        </div>
      </div>

      {/* Game HUD */}
      {engineState && activeQuestion && (
        <GameHUD
          currentQuestion={activeQuestion}
          currentIndex={engineState.currentIndex}
          totalQuestions={engineState.questions.length}
          score={engineState.score}
          streak={engineState.streak}
          attempts={engineState.attemptsCurrentQuestion}
          onRestart={handleRestart}
          onReveal={handleReveal}
        />
      )}

      {/* Map Surface */}
      <div className="space-y-4">
        <InteractiveMap
          features={mapFeatures}
          targetEntityId={activeQuestion?.targetId || null}
          lastResult={engineState?.lastAnswerResult}
          clickedId={clickedId}
          onSelect={handleSelect}
        />

        {/* Rapid Choice Button Row */}
        {activeQuestion?.options && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {activeQuestion.options.map((opt: { id: string; label: string }) => {
              const isTarget = opt.id === activeQuestion.targetId;
              const isRevealed = engineState?.lastAnswerResult === 'reveal';
              const isCorrect = engineState?.lastAnswerResult === 'correct' && isTarget;

              return (
                <button
                  key={opt.id}
                  disabled={isLocked}
                  onClick={() => handleSelect(opt.id)}
                  className={`p-4 rounded-xl font-extrabold text-sm transition-all shadow-md active:scale-95 text-center border-2 ${
                    isCorrect
                      ? 'bg-emerald-500 border-emerald-400 text-white animate-pulse'
                      : isRevealed && isTarget
                      ? 'bg-amber-100 border-amber-400 text-amber-900 animate-pulse'
                      : 'bg-white hover:bg-cyan-50 border-slate-200 hover:border-[#00acc1] text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Results Summary Modal */}
      {showResults && engine && (
        <ResultsModal
          score={engineState.score}
          accuracy={engine.getAccuracy()}
          stars={engine.getStarRating()}
          firstTryCount={engineState.firstTryCorrectCount}
          totalQuestions={engineState.questions.length}
          elapsedSeconds={engineState.elapsedSeconds}
          onPlayAgain={handleRestart}
          nextGameHref="/"
        />
      )}
    </div>
  );
}
