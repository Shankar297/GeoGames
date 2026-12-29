'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useLocale } from '../../../context/LocaleContext';
import { useProgress } from '../../../context/ProgressContext';
import { allGames } from '@geogames/geo-data';
import { GeoGameEngine, GameQuestion } from '@geogames/engine';
import { GameHUD } from '../../../components/GameHUD';
import { InteractiveMap } from '../../../components/InteractiveMap';
import { FlagQuizView } from '../../../components/FlagQuizView';
import { ResultsModal } from '../../../components/ResultsModal';
import { CelebrationToast } from '../../../components/CelebrationToast';
import { getMapFeaturesForGame } from '../../../utils/mapData';
import countriesData from '@data/countries.json';
import usStatesData from '@data/us-states.json';
import indiaStatesData from '@data/india-states.json';
import indiaPhysicalData from '@data/india-physical.json';

interface GamePageProps {
  params: Promise<{ gameId: string }>;
}

export default function GamePage({ params }: GamePageProps) {
  const { gameId } = use(params);
  const { t } = useLocale();
  const { saveGameResult } = useProgress();

  const gameDef = allGames.find(g => g.id === gameId);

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

  // Initialize game on load or when gameId changes
  useEffect(() => {
    if (!gameDef) return;

    let targetList: Array<{ id: string; name: string; iso2?: string; flag?: string; capital?: string }> = [];

    // 1. India Dedicated Games
    if (gameDef.region === 'India' || gameDef.id.startsWith('india-')) {
      if (gameDef.id === 'india-rivers') {
        targetList = indiaPhysicalData.rivers.map(r => ({ id: r.id, name: r.name, capital: r.origin }));
      } else if (gameDef.id === 'india-mountains') {
        targetList = indiaPhysicalData.mountains.map(m => ({ id: m.id, name: m.name, capital: m.state }));
      } else if (gameDef.id === 'india-monuments') {
        targetList = indiaPhysicalData.monuments.map(mon => ({ id: mon.id, name: mon.name, capital: mon.location }));
      } else if (gameDef.id === 'india-districts') {
        targetList = indiaPhysicalData.districts.map(d => ({ id: d.id, name: d.name, capital: d.state }));
      } else if (gameDef.id === 'india-ut') {
        targetList = indiaStatesData.filter(s => s.region === 'UT').map(s => ({ id: s.id, name: s.name, capital: s.capital }));
      } else {
        const targetIds = gameDef.targetEntities || [];
        targetList = indiaStatesData.filter(s => targetIds.includes(s.id) || s.region !== 'UT').map(s => ({
          id: s.id,
          name: s.name,
          capital: s.capital
        }));
      }
    }
    // 2. US States
    else if (gameDef.mechanic === 'subdivision-location') {
      targetList = usStatesData.map(s => ({
        id: s.id,
        name: s.name,
        capital: s.capital
      }));
    }
    // 3. Physical Features (World)
    else if (gameDef.mechanic === 'feature-identification') {
      const targetEntities = gameDef.targetEntities || [];
      targetList = targetEntities.map(id => ({
        id,
        name: id.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        capital: ''
      }));
    }
    // 4. World / Regional Countries & Capitals
    else {
      const targetEntities = gameDef.targetEntities || [];
      const validCountries = countriesData.filter(c =>
        targetEntities.includes(c.id) ||
        (gameDef.region !== 'World' && c.continent.toLowerCase() === gameDef.region.toLowerCase())
      );
      targetList = (validCountries.length > 0 ? validCountries : countriesData.slice(0, 20)).map(c => ({
        id: c.id,
        name: c.name,
        iso2: c.iso2 || c.id,
        flag: c.flag,
        capital: c.capital
      }));
    }

    const shuffled = [...targetList].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(gameDef.questionCount, shuffled.length));

    const questions: GameQuestion[] = selected.map((item, idx) => {
      let prompt = item.name;
      if (gameDef.mechanic === 'capital-quiz') {
        prompt = `What is the capital of ${item.name}? (${item.capital})`;
      } else if (gameDef.mechanic === 'flag-quiz') {
        prompt = `${item.name}`;
      }

      const optionCount = gameDef.mechanic === 'flag-quiz' ? 5 : 3;
      const otherOptions = targetList.filter(o => o.id !== item.id).sort(() => Math.random() - 0.5).slice(0, optionCount);
      const allOptions: Array<{ id: string; label: string; name: string; iso2?: string; flag?: string }> = [...otherOptions, item].sort(() => Math.random() - 0.5).map(o => ({
        id: o.id,
        name: o.name,
        iso2: o.iso2 || o.id,
        flag: o.flag,
        label: gameDef.mechanic === 'capital-quiz' && o.capital ? o.capital : o.name
      }));

      return {
        id: `q-${idx}`,
        targetId: item.id,
        targetName: item.name,
        prompt,
        flag: gameDef.mechanic === 'flag-quiz' ? item.flag : undefined,
        capital: item.capital,
        options: allOptions as any
      };
    });

    const newEngine = new GeoGameEngine(gameDef.id, questions);
    setEngine(newEngine);
    setEngineState(newEngine.getState());
    setActiveQuestion(questions[0] || null);
    setShowResults(false);
    setClickedId(null);
    setIsLocked(false);
    setCelebration({ show: false, name: '', scoreDelta: 100, streak: 1 });
  }, [gameId, gameDef]);

  if (!gameDef) {
    notFound();
  }

  const handleSelect = (selectedId: string) => {
    if (isLocked || !engine || !engineState || engineState.status !== 'playing' || !activeQuestion) return;

    setClickedId(selectedId);
    const result = engine.submitAnswer(selectedId);
    const updatedState = engine.getState();

    if (result.isCorrect) {
      // 1. Lock clicks and trigger 2-second Congratulations celebration
      setIsLocked(true);
      setCelebration({
        show: true,
        name: activeQuestion.targetName,
        scoreDelta: result.scoreDelta,
        streak: updatedState.streak
      });

      // Update state but keep the current target highlighted in green for 2 seconds
      setEngineState({
        ...updatedState,
        lastAnswerResult: 'correct'
      });

      // 2. Wait exactly 2 seconds (2000 ms) before proceeding
      setTimeout(() => {
        setCelebration(prev => ({ ...prev, show: false }));
        setIsLocked(false);
        setClickedId(null);

        if (result.isComplete) {
          const accuracy = engine.getAccuracy();
          const stars = engine.getStarRating();
          saveGameResult(gameDef.id, updatedState.score, accuracy, stars);
          setShowResults(true);
        } else {
          setActiveQuestion(updatedState.currentQuestion);
          setEngineState(updatedState);
        }
      }, 2000);
    } else {
      // Incorrect answer: immediate feedback (shake / try again)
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
    if (gameDef) {
      window.location.reload();
    }
  };

  const mapFeatures = getMapFeaturesForGame(gameDef.id, countriesData as any);
  const isFlagQuiz = gameDef.mechanic === 'flag-quiz';
  const isIndiaMap = gameDef.region === 'India' || gameDef.id.startsWith('india-');

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* 2-Second Congratulations Banner */}
      <CelebrationToast
        show={celebration.show}
        targetName={celebration.name}
        scoreDelta={celebration.scoreDelta}
        streak={celebration.streak}
      />

      {/* Back link & breadcrumb */}
      <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
        <Link
          href={`/regions/${gameDef.region.toLowerCase()}`}
          className="flex items-center gap-1.5 text-[#00acc1] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {gameDef.region}</span>
        </Link>
        <span className="uppercase tracking-wider">
          {gameDef.category} Quiz
        </span>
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

      {/* Main Game Interface: Flag Quiz vs Interactive Map */}
      {isFlagQuiz ? (
        <FlagQuizView
          currentQuestion={activeQuestion}
          options={activeQuestion?.options || []}
          lastResult={engineState?.lastAnswerResult}
          clickedId={clickedId}
          onSelect={handleSelect}
        />
      ) : (
        <div className="space-y-4">
          <InteractiveMap
            viewBox={isIndiaMap ? "0 0 800 900" : "0 0 1000 500"}
            features={mapFeatures}
            targetEntityId={activeQuestion?.targetId || null}
            lastResult={engineState?.lastAnswerResult}
            clickedId={clickedId}
            onSelect={handleSelect}
          />

          {/* Rapid Choice Button Row (for Capital & Multiple-Choice Mode) */}
          {(gameDef.mechanic === 'capital-quiz' || gameDef.id.startsWith('india-rivers') || gameDef.id.startsWith('india-mountains') || gameDef.id.startsWith('india-monuments') || gameDef.id.startsWith('india-districts')) && activeQuestion?.options && (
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
      )}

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
          nextGameHref={`/regions/${gameDef.region.toLowerCase()}`}
        />
      )}
    </div>
  );
}
