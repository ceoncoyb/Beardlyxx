import React from 'react';
import { Check, X } from 'lucide-react';
import { LAYOUT_VARIANT_META, LayoutVariantId } from './themePalette';

interface VariantComparatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeLayoutMode: LayoutVariantId;
  onSelectLayoutMode: (mode: LayoutVariantId) => void;
  formatLabel: string;
  canvasWidth: number;
  canvasHeight: number;
  renderVariantPreview: (mode: LayoutVariantId) => React.ReactNode;
}

const MODES: LayoutVariantId[] = ['EDITORIAL', 'MINIMALISTA', 'FOTO', 'TIPO'];

const VariantComparatorModal: React.FC<VariantComparatorModalProps> = ({
  isOpen,
  onClose,
  activeLayoutMode,
  onSelectLayoutMode,
  formatLabel,
  canvasWidth,
  canvasHeight,
  renderVariantPreview,
}) => {
  if (!isOpen) return null;

  const previewScale = Math.min(280 / canvasWidth, 340 / canvasHeight);
  const scaledW = Math.round(canvasWidth * previewScale);
  const scaledH = Math.round(canvasHeight * previewScale);

  return (
    <div className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-sm overflow-y-auto p-4 md:p-8 flex items-start justify-center">
      <div className="w-full max-w-6xl bg-zinc-950 border border-zinc-800 rounded-2xl p-5 md:p-6 flex flex-col gap-5 shadow-2xl my-auto">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400 block">
              COMPARADOR A / B / C / D SIN PERDER TU ESTADO ACTUAL
            </span>
            <h2 className="text-lg md:text-xl font-display font-extrabold uppercase text-white mt-0.5">
              {formatLabel}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Compara las 4 arquitecturas visuales lado a lado con la foto, atmósfera y canal actual.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700"
            title="Cerrar comparador"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {MODES.map((mode) => {
            const meta = LAYOUT_VARIANT_META[mode];
            const isSelected = activeLayoutMode === mode;
            return (
              <div
                key={mode}
                className={`rounded-xl border p-3.5 flex flex-col items-center gap-3 bg-black/70 ${
                  isSelected ? 'border-amber-400 ring-1 ring-amber-400/40' : 'border-zinc-800'
                }`}
              >
                <div className="w-full flex items-center justify-between gap-2">
                  <span className="text-xs font-black uppercase text-white">{meta.label}</span>
                  {isSelected && (
                    <span className="text-[10px] font-mono font-bold text-amber-400 flex items-center gap-1">
                      <Check size={12} /> Activa
                    </span>
                  )}
                </div>

                <div
                  className="rounded-lg overflow-hidden border border-zinc-800 bg-zinc-950 shadow-xl shrink-0"
                  style={{ width: scaledW, height: scaledH }}
                >
                  <div
                    className="origin-top-left"
                    style={{
                      width: canvasWidth,
                      height: canvasHeight,
                      transform: `scale(${previewScale})`,
                    }}
                  >
                    {renderVariantPreview(mode)}
                  </div>
                </div>

                <p className="text-[11px] text-zinc-400 text-center min-h-[32px]">{meta.description}</p>

                <button
                  onClick={() => {
                    onSelectLayoutMode(mode);
                    onClose();
                  }}
                  className={`w-full py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
                    isSelected
                      ? 'bg-amber-500 text-black'
                      : 'bg-zinc-900 hover:bg-red-600 text-zinc-200 hover:text-white border border-zinc-700'
                  }`}
                >
                  {isSelected ? 'Variante Activa' : 'Aplicar esta Variante'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VariantComparatorModal;
