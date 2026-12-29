'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MapPin, BookOpen, Gamepad2 } from 'lucide-react';
import { useProgress } from '../../../../context/ProgressContext';
import { GeoGameEngine, GameQuestion } from '@geogames/engine';
import { GameHUD } from '../../../../components/GameHUD';
import { InteractiveMap } from '../../../../components/InteractiveMap';
import { ResultsModal } from '../../../../components/ResultsModal';
import { CelebrationToast } from '../../../../components/CelebrationToast';
import stateDistrictsDataRaw from '@data/india-state-districts.json';
import districtMapDataRaw from '@data/india-districts-map.json';

const stateDistrictsData = stateDistrictsDataRaw as Record<string, { stateName: string; capital: string; districts: Array<{ id: string; name: string; hq: string; lat: number; lng: number }> }>;
const districtMapData = districtMapDataRaw as Record<string, any[]>;

interface StatePageProps {
  params: Promise<{ stateId: string }>;
}

export default function StateDistrictsPage({ params }: StatePageProps) {
  const { stateId } = use(params);
  const code = stateId.toUpperCase();
  const stateData = stateDistrictsData[code];
  const { saveGameResult } = useProgress();

  const [mode, setMode] = useState<'play' | 'explore'>('play');
  const [selectedDistrict, setSelectedDistrict] = useState<any | null>(null);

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

  useEffect(() => {
    if (!stateData || !stateData.districts) return;

    const districts = stateData.districts;
    const shuffled = [...districts].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(15, shuffled.length));

    const questions: GameQuestion[] = selected.map((d, idx) => {
      const otherOptions = districts.filter(o => o.id !== d.id).sort(() => Math.random() - 0.5).slice(0, 3);
      const allOptions = [...otherOptions, d].sort(() => Math.random() - 0.5).map(o => ({
        id: o.id,
        label: o.name
      }));

      return {
        id: `q-dist-${idx}`,
        targetId: d.id,
        targetName: d.name,
        prompt: d.name,
        options: allOptions
      };
    });

    const newEngine = new GeoGameEngine(`india-district-${code.toLowerCase()}`, questions);
    setEngine(newEngine);
    setEngineState(newEngine.getState());
    setActiveQuestion(questions[0] || null);
    setShowResults(false);
    setClickedId(null);
    setIsLocked(false);
    setCelebration({ show: false, name: '', scoreDelta: 100, streak: 1 });
  }, [code, stateData]);

  if (!stateData) {
    notFound();
  }

  const mapFeatures = districtMapData[code] || [];

  const handleSelect = (districtId: string) => {
    const foundDistrict = stateData.districts.find(d => d.id === districtId);
    setSelectedDistrict(foundDistrict || null);

    if (mode === 'explore') return;

    if (isLocked || !engine || !engineState || engineState.status !== 'playing' || !activeQuestion) return;

    setClickedId(districtId);
    const result = engine.submitAnswer(districtId);
    const updatedState = engine.getState();

    if (result.isCorrect) {
      // 1. Lock input and trigger 2-second Congratulations celebration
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

      // 2. Wait exactly 2 seconds (2000 ms) before proceeding
      setTimeout(() => {
        setCelebration(prev => ({ ...prev, show: false }));
        setIsLocked(false);
        setClickedId(null);

        if (result.isComplete) {
          const accuracy = engine.getAccuracy();
          const stars = engine.getStarRating();
          saveGameResult(`india-districts-${code.toLowerCase()}`, updatedState.score, accuracy, stars);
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

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* 2-Second Congratulations Banner */}
      <CelebrationToast
        show={celebration.show}
        targetName={celebration.name}
        scoreDelta={celebration.scoreDelta}
        streak={celebration.streak}
      />

      {/* Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <Link
          href="/regions/india"
          className="flex items-center gap-1.5 text-orange-600 hover:underline font-bold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to India Hub</span>
        </Link>

        {/* Mode Toggle: Play Quiz vs Explore Mode */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          <button
            onClick={() => setMode('play')}
            className={`px-3.5 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
              mode === 'play'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>Play Quiz</span>
          </button>
          <button
            onClick={() => setMode('explore')}
            className={`px-3.5 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
              mode === 'explore'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Explore & Learn</span>
          </button>
        </div>
      </div>

      {/* State Overview Banner */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-black uppercase tracking-widest text-orange-600 mb-1">
            INDIAN STATE DISTRICT MAP
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {stateData.stateName} Districts Map
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Capital: <strong>{stateData.capital}</strong> • <strong>{stateData.districts.length} Districts</strong>
          </p>
        </div>
      </div>

      {/* Mode HUD */}
      {mode === 'play' && engineState && activeQuestion && (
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

      {mode === 'explore' && (
        <div className="bg-cyan-50 border border-cyan-200 rounded-2xl p-4 text-cyan-900 text-sm flex items-center gap-3">
          <MapPin className="w-5 h-5 text-[#00acc1] shrink-0" />
          <span>
            {selectedDistrict ? (
              <>Selected District: <strong>{selectedDistrict.name}</strong> (Headquarters: <strong>{selectedDistrict.hq}</strong>)</>
            ) : (
              <>Click on any district in the map below to explore its headquarters and details!</>
            )}
          </span>
        </div>
      )}

      {/* Interactive State District Map */}
      <div className="space-y-4">
        <InteractiveMap
          viewBox="0 0 800 600"
          features={mapFeatures}
          targetEntityId={mode === 'play' ? (activeQuestion?.targetId || null) : (selectedDistrict?.id || null)}
          lastResult={mode === 'play' ? engineState?.lastAnswerResult : null}
          clickedId={clickedId}
          onSelect={handleSelect}
        />

        {/* Rapid Choice Button Row */}
        {mode === 'play' && activeQuestion?.options && (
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
                      : 'bg-white hover:bg-orange-50 border-slate-200 hover:border-orange-500 text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* District Cards Directory */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-100 space-y-4">
        <h3 className="text-lg font-black text-slate-900">
          All Districts of {stateData.stateName} ({stateData.districts.length})
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {stateData.districts.map(d => (
            <button
              key={d.id}
              onClick={() => handleSelect(d.id)}
              className={`p-3 rounded-xl border text-left transition-all ${
                selectedDistrict?.id === d.id
                  ? 'border-orange-500 bg-orange-50 text-orange-950 font-black shadow-sm'
                  : 'border-slate-200 hover:border-orange-300 hover:bg-slate-50 text-slate-700 font-bold'
              }`}
            >
              <div className="text-xs text-slate-900">{d.name}</div>
              <div className="text-[10px] text-slate-400 font-normal">HQ: {d.hq}</div>
            </button>
          ))}
        </div>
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
          nextGameHref="/regions/india"
        />
      )}
    </div>
  );
}
