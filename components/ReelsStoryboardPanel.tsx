import React, { useEffect, useState } from 'react';
import { Copy, Film, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { REELS_STORYBOARD_STORAGE_KEY } from '../src/campaignData';
import { REELS_STORYBOARDS_DATA, ReelShotItem, ReelStoryboard } from '../src/editorialContent';

interface ReelsStoryboardPanelProps {
  onCopyText: (text: string) => void;
  onApplyToPovCanvas?: (headline: string, subtitle: string) => void;
  onOpenPovCanvas?: () => void;
  compact?: boolean;
}

const ReelsStoryboardPanel: React.FC<ReelsStoryboardPanelProps> = ({
  onCopyText,
  onApplyToPovCanvas,
  onOpenPovCanvas,
  compact = false,
}) => {
  const [storyboards, setStoryboards] = useState<ReelStoryboard[]>(() => {
    try {
      const raw = localStorage.getItem(REELS_STORYBOARD_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return REELS_STORYBOARDS_DATA;
  });

  const [selectedId, setSelectedId] = useState<string>(storyboards[0]?.id || 'REEL_01');

  useEffect(() => {
    try {
      localStorage.setItem(REELS_STORYBOARD_STORAGE_KEY, JSON.stringify(storyboards));
    } catch {
      // ignore storage errors
    }
  }, [storyboards]);

  const activeReel = storyboards.find((r) => r.id === selectedId) || storyboards[0];

  const updateReelField = <K extends keyof ReelStoryboard>(key: K, value: ReelStoryboard[K]) => {
    setStoryboards((prev) =>
      prev.map((reel) => (reel.id === activeReel.id ? { ...reel, [key]: value } : reel))
    );
  };

  const updateShotField = (idx: number, key: keyof ReelShotItem, value: string) => {
    setStoryboards((prev) =>
      prev.map((reel) => {
        if (reel.id !== activeReel.id) return reel;
        const nextShots = reel.shots.map((shot, sIdx) =>
          sIdx === idx ? { ...shot, [key]: value } : shot
        );
        return { ...reel, shots: nextShots };
      })
    );
  };

  const addShot = () => {
    const newShot: ReelShotItem = {
      timecode: `${activeReel.durationSec}.0s – ${activeReel.durationSec + 2}.0s`,
      shotType: 'Plano detalle / textura oscura',
      cameraMove: 'Estático limpio',
      onScreenText: 'BEARDLY · LIMA NORTE',
      cutRhythm: 'Corte seco',
    };
    updateReelField('shots', [...activeReel.shots, newShot]);
  };

  const removeShot = (idx: number) => {
    if (activeReel.shots.length <= 1) return;
    updateReelField(
      'shots',
      activeReel.shots.filter((_, sIdx) => sIdx !== idx)
    );
  };

  const resetActiveReel = () => {
    const original = REELS_STORYBOARDS_DATA.find((r) => r.id === activeReel.id);
    if (!original) return;
    setStoryboards((prev) => prev.map((r) => (r.id === activeReel.id ? original : r)));
  };

  const buildStoryboardMarkdown = (reel: ReelStoryboard) => {
    const shotLines = reel.shots
      .map(
        (s, i) =>
          `${i + 1}. [${s.timecode}] ${s.shotType} | Cámara: ${s.cameraMove} | Texto: "${s.onScreenText}" | Corte: ${s.cutRhythm}`
      )
      .join('\n');
    return `${reel.title} (${reel.durationSec}s)
Gancho 0s (sin audio): ${reel.hook0sMuted}
Audio: ${reel.audioTreatment}

PLANOS:
${shotLines}

Frame final: ${reel.finalFrame}
CTA: ${reel.cta}

CAPTION:
${reel.caption}`;
  };

  return (
    <div className={`w-full ${compact ? '' : 'max-w-6xl'} bg-zinc-950 border border-zinc-800 rounded-2xl p-5 md:p-6 flex flex-col gap-5 shadow-2xl`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
        <div>
          <h2 className="text-lg md:text-xl font-display font-extrabold uppercase tracking-wide text-white flex items-center gap-2">
            <Film size={18} className="text-amber-400" /> Constructor de Reels · Guiones POV (6–9s)
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Edición interactiva de planos, textos en pantalla, gancho sin audio y caption listo para Instagram Reels y X Video.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onOpenPovCanvas && (
            <button
              onClick={onOpenPovCanvas}
              className="px-3 py-1.5 rounded-lg text-[11px] font-black uppercase bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700"
            >
              Abrir Lienzo POV 9:16
            </button>
          )}
          <button
            onClick={() => onCopyText(buildStoryboardMarkdown(activeReel))}
            className="px-3 py-1.5 rounded-lg text-[11px] font-black uppercase bg-amber-500 hover:bg-amber-400 text-black flex items-center gap-1.5"
          >
            <Copy size={12} /> Copiar Guion Completo
          </button>
          <button
            onClick={resetActiveReel}
            className="px-2.5 py-1.5 rounded-lg text-[11px] font-black uppercase bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800 flex items-center gap-1"
            title="Restaurar este guion a su versión base"
          >
            <RotateCcw size={12} /> Restaurar
          </button>
        </div>
      </div>

      {/* Selector of 4 Reels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {storyboards.map((reel) => {
          const active = reel.id === activeReel.id;
          return (
            <button
              key={reel.id}
              onClick={() => setSelectedId(reel.id)}
              className={`text-left p-3 rounded-xl border transition-all ${
                active
                  ? 'bg-red-600/15 border-red-500 text-white'
                  : 'bg-black/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              <span className="text-[10px] font-mono font-bold text-amber-400 tabular-nums block">
                {reel.durationSec}s · {reel.shots.length} planos
              </span>
              <span className="text-xs font-black uppercase block mt-0.5 truncate">{reel.title}</span>
            </button>
          );
        })}
      </div>

      {/* Reel Metadata Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 bg-black/50 border border-zinc-800 rounded-xl p-4">
        <label className="flex flex-col gap-1 text-[11px]">
          <span className="font-black uppercase text-zinc-400">Título del Reel</span>
          <input
            type="text"
            value={activeReel.title}
            onChange={(e) => updateReelField('title', e.target.value)}
            className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-white text-xs outline-none focus:border-amber-500"
          />
        </label>

        <label className="flex flex-col gap-1 text-[11px]">
          <span className="font-black uppercase text-zinc-400">Duración total (segundos)</span>
          <input
            type="number"
            min={4}
            max={30}
            value={activeReel.durationSec}
            onChange={(e) => updateReelField('durationSec', Math.max(4, Number(e.target.value) || 6))}
            className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-white text-xs tabular-nums outline-none focus:border-amber-500"
          />
        </label>

        <label className="flex flex-col gap-1 text-[11px]">
          <span className="font-black uppercase text-amber-400">Gancho Visual 0s (sin audio)</span>
          <textarea
            rows={2}
            value={activeReel.hook0sMuted}
            onChange={(e) => updateReelField('hook0sMuted', e.target.value)}
            className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-zinc-100 text-xs outline-none focus:border-amber-500"
          />
        </label>

        <label className="flex flex-col gap-1 text-[11px]">
          <span className="font-black uppercase text-sky-400">Tratamiento Sonoro</span>
          <textarea
            rows={2}
            value={activeReel.audioTreatment}
            onChange={(e) => updateReelField('audioTreatment', e.target.value)}
            className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-zinc-100 text-xs outline-none focus:border-sky-500"
          />
        </label>
      </div>

      {/* Shot-by-Shot Storyboard Table */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-zinc-300">
            Escaleta Plano por Plano ({activeReel.shots.length})
          </span>
          <button
            onClick={addShot}
            className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-[10px] font-black uppercase text-emerald-300 flex items-center gap-1"
          >
            <Plus size={12} /> Añadir Plano
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {activeReel.shots.map((shot, idx) => (
            <div
              key={idx}
              className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-3.5 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-start"
            >
              <div className="md:col-span-2 flex flex-col gap-1">
                <span className="text-[10px] font-mono text-zinc-400 uppercase">Tiempo</span>
                <input
                  type="text"
                  value={shot.timecode}
                  onChange={(e) => updateShotField(idx, 'timecode', e.target.value)}
                  className="bg-black border border-zinc-700 rounded px-2 py-1.5 text-xs font-mono text-amber-300 tabular-nums"
                />
              </div>

              <div className="md:col-span-3 flex flex-col gap-1">
                <span className="text-[10px] font-mono text-zinc-400 uppercase">Tipo de Plano</span>
                <input
                  type="text"
                  value={shot.shotType}
                  onChange={(e) => updateShotField(idx, 'shotType', e.target.value)}
                  className="bg-black border border-zinc-700 rounded px-2 py-1.5 text-xs text-white"
                />
              </div>

              <div className="md:col-span-2 flex flex-col gap-1">
                <span className="text-[10px] font-mono text-zinc-400 uppercase">Cámara</span>
                <input
                  type="text"
                  value={shot.cameraMove}
                  onChange={(e) => updateShotField(idx, 'cameraMove', e.target.value)}
                  className="bg-black border border-zinc-700 rounded px-2 py-1.5 text-xs text-zinc-200"
                />
              </div>

              <div className="md:col-span-3 flex flex-col gap-1">
                <span className="text-[10px] font-mono text-zinc-400 uppercase">Texto en Pantalla</span>
                <input
                  type="text"
                  value={shot.onScreenText}
                  onChange={(e) => updateShotField(idx, 'onScreenText', e.target.value)}
                  className="bg-black border border-zinc-700 rounded px-2 py-1.5 text-xs font-bold text-white"
                />
              </div>

              <div className="md:col-span-2 flex flex-col gap-1">
                <span className="text-[10px] font-mono text-zinc-400 uppercase">Ritmo / Acción</span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={shot.cutRhythm}
                    onChange={(e) => updateShotField(idx, 'cutRhythm', e.target.value)}
                    className="w-full bg-black border border-zinc-700 rounded px-2 py-1.5 text-xs text-zinc-300"
                  />
                  {activeReel.shots.length > 1 && (
                    <button
                      onClick={() => removeShot(idx)}
                      className="p-1.5 rounded bg-zinc-950 hover:bg-red-950 text-zinc-500 hover:text-red-400 border border-zinc-800 shrink-0"
                      title="Quitar plano"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Final Frame, CTA, Caption */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 border-t border-zinc-800 pt-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] font-black uppercase text-zinc-400">Frame Final</span>
          <textarea
            rows={3}
            value={activeReel.finalFrame}
            onChange={(e) => updateReelField('finalFrame', e.target.value)}
            className="bg-black border border-zinc-800 rounded-xl p-3 text-xs text-zinc-200 outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] font-black uppercase text-zinc-400">CTA Final</span>
          <textarea
            rows={3}
            value={activeReel.cta}
            onChange={(e) => updateReelField('cta', e.target.value)}
            className="bg-black border border-zinc-800 rounded-xl p-3 text-xs text-zinc-200 outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase text-emerald-400">Caption Publicación</span>
            <button
              onClick={() => onCopyText(activeReel.caption)}
              className="text-[10px] font-black uppercase text-emerald-300 hover:underline flex items-center gap-1"
            >
              <Copy size={11} /> Copiar
            </button>
          </div>
          <textarea
            rows={3}
            value={activeReel.caption}
            onChange={(e) => updateReelField('caption', e.target.value)}
            className="bg-black border border-zinc-800 rounded-xl p-3 text-xs text-zinc-200 outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {onApplyToPovCanvas && (
        <div className="flex justify-end">
          <button
            onClick={() =>
              onApplyToPovCanvas(
                activeReel.shots[0]?.onScreenText || activeReel.title,
                activeReel.finalFrame
              )
            }
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-black uppercase tracking-wider"
          >
            Aplicar titular al Lienzo POV 9:16 ➔
          </button>
        </div>
      )}
    </div>
  );
};

export default ReelsStoryboardPanel;
