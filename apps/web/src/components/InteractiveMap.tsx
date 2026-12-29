'use client';

import React, { useState, useRef } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Move, MapPin } from 'lucide-react';

export interface MapFeature {
  id: string;
  name: string;
  path: string;
  color?: string;
  center?: [number, number];
  category?: string;
}

interface InteractiveMapProps {
  viewBox?: string;
  features: MapFeature[];
  targetEntityId: string | null;
  lastResult: 'correct' | 'incorrect' | 'reveal' | null;
  clickedId: string | null;
  onSelect: (featureId: string) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  viewBox = '0 0 1000 500',
  features,
  targetEntityId,
  lastResult,
  clickedId,
  onSelect
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Zoom & Pan State
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hasDragged, setHasDragged] = useState<boolean>(false);

  // Mouse Wheel Zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.2 : 0.8;
    setZoomLevel(prev => Math.min(Math.max(prev * zoomFactor, 1), 6));
  };

  // Mouse Drag to Pan
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    setHasDragged(false);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const newX = e.clientX - dragStart.x;
    const newY = e.clientY - dragStart.y;
    if (Math.abs(newX - pan.x) > 3 || Math.abs(newY - pan.y) > 3) {
      setHasDragged(true);
    }
    setPan({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setHasDragged(false);
      setDragStart({ x: e.touches[0].clientX - pan.x, y: e.touches[0].clientY - pan.y });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    const newX = e.touches[0].clientX - dragStart.x;
    const newY = e.touches[0].clientY - dragStart.y;
    setHasDragged(true);
    setPan({ x: newX, y: newY });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev * 1.3, 6));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev / 1.3, 1));
  const handleResetZoom = () => {
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
  };

  const getFeatureFill = (f: MapFeature) => {
    // If target answer is being revealed (Pulsing Gold)
    if (lastResult === 'reveal' && f.id === targetEntityId) {
      return '#facc15';
    }
    // If correctly clicked (Green)
    if (lastResult === 'correct' && f.id === targetEntityId) {
      return '#22c55e';
    }
    // If incorrectly clicked (Red)
    if (lastResult === 'incorrect' && f.id === clickedId) {
      return '#ef4444';
    }
    // Hover state
    if (hoveredId === f.id) {
      return '#fde047';
    }
    return f.color || '#f59e0b';
  };

  const getFeatureStroke = (f: MapFeature) => {
    if (lastResult === 'reveal' && f.id === targetEntityId) {
      return '#ffffff';
    }
    if (hoveredId === f.id || f.id === targetEntityId) {
      return '#ffffff';
    }
    return '#1e293b';
  };

  const getFeatureStrokeWidth = (f: MapFeature) => {
    if (lastResult === 'reveal' && f.id === targetEntityId) {
      return (2.5 / zoomLevel).toFixed(2);
    }
    if (hoveredId === f.id || f.id === targetEntityId) {
      return (1.6 / zoomLevel).toFixed(2);
    }
    return (0.4 / zoomLevel).toFixed(2);
  };

  const hoveredFeature = features.find(f => f.id === hoveredId);
  const targetFeature = features.find(f => f.id === targetEntityId);

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`relative w-full bg-[#38bdf8] rounded-3xl border-4 border-white shadow-xl overflow-hidden select-none touch-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{ height: '65vh', minHeight: '420px', maxHeight: '720px' }}
    >
      {/* Zoom and Navigation Controls */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5 bg-white/95 backdrop-blur p-1.5 rounded-2xl shadow-lg border border-slate-200">
        <button
          onClick={(e) => { e.stopPropagation(); handleZoomIn(); }}
          className="p-2 text-slate-700 hover:text-[#00acc1] hover:bg-cyan-50 rounded-xl transition-colors"
          title="Zoom In (or Scroll Mouse Wheel)"
          aria-label="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); handleZoomOut(); }}
          className="p-2 text-slate-700 hover:text-[#00acc1] hover:bg-cyan-50 rounded-xl transition-colors"
          title="Zoom Out (or Scroll Mouse Wheel)"
          aria-label="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        {(zoomLevel > 1 || pan.x !== 0 || pan.y !== 0) && (
          <button
            onClick={(e) => { e.stopPropagation(); handleResetZoom(); }}
            className="p-2 text-slate-700 hover:text-[#00acc1] hover:bg-cyan-50 rounded-xl transition-colors"
            title="Reset View"
            aria-label="Reset View"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Helpful drag hint banner */}
      <div className="absolute top-4 left-4 z-10 hidden sm:flex items-center gap-1.5 px-3 py-1 bg-white/85 backdrop-blur text-slate-600 rounded-full text-xs font-semibold shadow-sm border border-slate-200 pointer-events-none">
        <Move className="w-3.5 h-3.5 text-[#00acc1]" />
        <span>Scroll to Zoom • Drag to Move</span>
      </div>

      {/* Interactive Map Vector SVG Canvas */}
      <div className="w-full h-full flex items-center justify-center overflow-hidden">
        <svg
          viewBox={viewBox}
          className="w-full h-full transition-transform duration-75"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
            transformOrigin: 'center center'
          }}
          role="region"
          aria-label="Interactive World Political Map"
          suppressHydrationWarning
        >
          {/* Ocean Canvas */}
          <rect width="1000" height="500" fill="#38bdf8" />

          {/* All Geographic Polygons */}
          <g id="world-polygons">
            {features.map((f, idx) => (
              <path
                key={`${f.id}-${idx}`}
                d={f.path}
                fill={getFeatureFill(f)}
                stroke={getFeatureStroke(f)}
                strokeWidth={getFeatureStrokeWidth(f)}
                strokeLinejoin="round"
                className="cursor-pointer transition-colors duration-100"
                onMouseEnter={() => setHoveredId(f.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={(e) => {
                  if (hasDragged) {
                    e.preventDefault();
                    return;
                  }
                  onSelect(f.id);
                }}
                tabIndex={0}
                role="button"
                aria-label={f.name}
                suppressHydrationWarning
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(f.id);
                  }
                }}
              />
            ))}
          </g>

          {/* Prominent Glowing Pulsing Pin Over Target When Revealed */}
          {lastResult === 'reveal' && targetFeature && targetFeature.center && (
            <g id="reveal-marker" className="animate-bounce">
              {/* Concentric pulsing ripple circles */}
              <circle
                cx={targetFeature.center[0]}
                cy={targetFeature.center[1]}
                r="18"
                fill="#facc15"
                fillOpacity="0.4"
                stroke="#ffffff"
                strokeWidth="2"
              />
              <circle
                cx={targetFeature.center[0]}
                cy={targetFeature.center[1]}
                r="8"
                fill="#e11d48"
                stroke="#ffffff"
                strokeWidth="2"
              />
              {/* Floating label tag */}
              <rect
                x={targetFeature.center[0] - 60}
                y={targetFeature.center[1] - 38}
                width="120"
                height="24"
                rx="6"
                fill="#0f172a"
                stroke="#facc15"
                strokeWidth="2"
              />
              <text
                x={targetFeature.center[0]}
                y={targetFeature.center[1] - 22}
                fill="#ffffff"
                fontSize="11"
                fontWeight="bold"
                textAnchor="middle"
              >
                📍 {targetFeature.name.slice(0, 14)}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Country Name Tooltip on Hover */}
      {hoveredFeature && (
        <div className="absolute bottom-4 left-4 z-20 bg-slate-900/90 backdrop-blur text-white px-4 py-2 rounded-xl text-sm font-black shadow-xl border border-slate-700 pointer-events-none">
          {hoveredFeature.name}
        </div>
      )}
    </div>
  );
};
