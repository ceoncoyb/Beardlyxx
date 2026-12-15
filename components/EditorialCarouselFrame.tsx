import React, { useState } from 'react';
import rawMorenoBearLatex from '../src/assets/images/raw_moreno_bear_latex_1796771152093.jpg';
import rawMirrorMorenoDuo from '../src/assets/images/raw_mirror_moreno_duo_1796771152818.jpg';
import rawRoomAfterhoursChill from '../src/assets/images/raw_room_afterhours_chill_1796771153054.jpg';
import rawLatinoWideSuite from '../src/assets/images/raw_latino_wide_suite_1796771158336.jpg';
import SocialHandleRow from './SocialHandleRow';
import { getPosterTheme, LayoutVariantId, OverlayStyleId } from './themePalette';
import LOGO_URL from '../src/assets/images/logo_beardly.png';
import type { CreativeEditorialSlide } from '../src/editorialContent';

export type { CreativeEditorialSlide };

export const EDITORIAL_LATEX_IMAGES = [
  rawMorenoBearLatex,
  rawMirrorMorenoDuo,
  rawRoomAfterhoursChill,
  rawLatinoWideSuite,
];

interface Props {
  seriesTitle: string;
  slides: CreativeEditorialSlide[];
  slideIndex: number;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE' | 'TWEET';
  overlayStyle?: OverlayStyleId;
  customBgImage?: string;
  designVariant?: number;
  layoutMode?: LayoutVariantId;
  fontScale?: number;
  showSafeZones?: boolean;
  isCensored?: boolean;
  onSelectSlide?: (index: number) => void;
}

const EditorialCarouselFrame: React.FC<Props> = ({
  seriesTitle,
  slides,
  slideIndex,
  layoutSize = 'FEED',
  overlayStyle = 'DARK',
  customBgImage,
  designVariant = 1,
  layoutMode = 'EDITORIAL',
  fontScale = 1,
  showSafeZones = false,
  onSelectSlide,
}) => {
  const total = Math.max(1, slides.length);
  const safeIndex = Math.max(0, Math.min(total - 1, slideIndex));
  const slide = slides[safeIndex];
  const theme = getPosterTheme(designVariant, overlayStyle);
  const fallbackBg = EDITORIAL_LATEX_IMAGES[safeIndex % EDITORIAL_LATEX_IMAGES.length];
  const [imgFailed, setImgFailed] = useState(false);
  const currentBg = imgFailed ? fallbackBg : (customBgImage || fallbackBg);

  const isStory = layoutSize === 'STORY';
  const isSquare = layoutSize === 'SQUARE';

  const activeLayout = slide.layoutStyle || (safeIndex === 0 ? 'COVER_SPLIT' : safeIndex === total - 1 ? 'IDENTITY_CLOSE' : 'EDITORIAL_ASYMMETRIC');
  const isCover = safeIndex === 0 || activeLayout === 'COVER_SPLIT';
  const isFinale = safeIndex === total - 1 || activeLayout === 'IDENTITY_CLOSE';
  const isTypeStatement = activeLayout === 'TYPE_STATEMENT' || layoutMode === 'TIPO';
  const isPhotoFirst = layoutMode === 'FOTO';
  const isMinimal = layoutMode === 'MINIMALISTA';

  const isCyber = designVariant === 2;
  const isTusi = designVariant === 3;
  const isCrimson = designVariant === 4;

  const accentHex = isCyber
    ? '#BAE6FD'
    : isTusi
      ? '#FBCFE8'
      : isCrimson
        ? '#FECACA'
        : '#D9F99D';

  const accentText = isCyber
    ? 'text-[#BAE6FD]'
    : isTusi
      ? 'text-[#FBCFE8]'
      : isCrimson
        ? 'text-[#FECACA]'
        : 'text-[#D9F99D]';

  const framePadding = isStory ? 'py-12 px-20' : isSquare ? 'py-10 px-14' : 'py-11 px-20';
  const baseHeadlinePx = isCover
    ? isStory ? 76 : isSquare ? 52 : 66
    : isTypeStatement
      ? isStory ? 72 : isSquare ? 48 : 62
      : isStory ? 64 : isSquare ? 43 : 54;
  const scaledHeadlinePx = Math.round(baseHeadlinePx * fontScale);
  const scaledLeadPx = Math.round((isStory ? 31 : isSquare ? 23 : 26) * fontScale);
  const scaledPointTitlePx = Math.round((isStory ? 28 : isSquare ? 21 : 24) * fontScale);
  const scaledPointBodyPx = Math.round((isStory ? 26 : isSquare ? 19 : 22) * fontScale);

  const renderPointsLayout = () => {
    if (isCover) return null;

    if (activeLayout === 'CHECKLIST_SCENIC' || isFinale) {
      return (
        <div className="flex flex-col gap-3 border-t border-white/20 pt-4 mt-0.5">
          {slide.points.map((pt, idx) => (
            <div
              key={idx}
              className={`${isMinimal ? 'bg-transparent border-b border-white/15 pb-2.5' : `${theme.surfaceFrameClass} rounded-xl px-5 py-3`} flex items-baseline gap-4`}
            >
              <span className={`font-mono tabular-nums font-black ${accentText} shrink-0`} style={{ fontSize: `${scaledPointTitlePx}px` }}>
                0{idx + 1}
              </span>
              <div className="min-w-0">
                <span className="font-sans font-black uppercase text-white tracking-[0.02em] mr-2" style={{ fontSize: `${scaledPointTitlePx}px` }}>
                  {pt.label}:
                </span>
                <span className="font-sans text-zinc-200 font-bold leading-snug" style={{ fontSize: `${scaledPointBodyPx}px` }}>
                  {pt.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (activeLayout === 'CONTRAST_DUAL') {
      return (
        <div className="grid grid-cols-2 gap-4 border-t border-white/20 pt-4 mt-0.5">
          {slide.points.map((pt, idx) => (
            <div
              key={idx}
              className={`${
                idx === 0
                  ? 'bg-black/80 border border-white/20'
                  : `${theme.surfaceFrameClass}`
              } rounded-2xl p-4 flex flex-col gap-1.5 min-w-0`}
            >
              <div className={`font-sans font-black uppercase tracking-[0.04em] leading-none ${idx === 1 ? accentText : 'text-white'}`} style={{ fontSize: `${scaledPointTitlePx}px` }}>
                {pt.label}
              </div>
              <p className="font-sans text-zinc-200 font-bold leading-snug" style={{ fontSize: `${scaledPointBodyPx}px` }}>
                {pt.detail}
              </p>
            </div>
          ))}
        </div>
      );
    }

    if (activeLayout === 'TYPE_STATEMENT') {
      return (
        <div className="flex flex-col gap-2.5 border-t border-white/20 pt-4 mt-0.5">
          {slide.points.map((pt, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <span className={`font-mono tabular-nums font-black ${accentText} shrink-0 leading-none pt-1`} style={{ fontSize: `${scaledPointTitlePx}px` }}>
                /0{idx + 1}
              </span>
              <p className="font-sans text-zinc-100 font-bold leading-snug" style={{ fontSize: `${scaledPointBodyPx}px` }}>
                <strong className="text-white uppercase font-black mr-1.5">{pt.label}.</strong>
                {pt.detail}
              </p>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="grid grid-cols-2 gap-6 border-t border-white/20 pt-4 mt-0.5">
        {slide.points.map((pt, idx) => (
          <div key={idx} className="flex flex-col gap-1.5 min-w-0">
            <div className="flex items-baseline gap-2.5">
              <span className={`font-mono tabular-nums font-black ${accentText}`} style={{ fontSize: `${scaledPointTitlePx}px` }}>
                0{idx + 1}
              </span>
              <h3 className="font-sans font-black uppercase tracking-[0.02em] text-white leading-none" style={{ fontSize: `${scaledPointTitlePx}px` }}>
                {pt.label}
              </h3>
            </div>
            <p className="font-sans text-zinc-200 font-bold leading-snug" style={{ fontSize: `${scaledPointBodyPx}px` }}>
              {pt.detail}
            </p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="relative w-full h-full bg-[#070709] flex flex-col justify-between overflow-hidden select-none font-sans">
      {/* Safe-Zone Guide Overlay (Editor only) */}
      {showSafeZones && (
        <div className="absolute inset-0 z-50 pointer-events-none">
          <div
            className="absolute inset-x-10 inset-y-14 border-2 border-dashed border-amber-400/70 rounded-lg"
          />
          <span className="absolute top-3 left-10 text-[16px] font-mono font-bold uppercase text-amber-300 bg-black/80 px-2 py-0.5 rounded">
            ZONA SEGURA IG ({isStory ? '9:16' : isSquare ? '1:1' : '4:5'})
          </span>
        </div>
      )}

      {/* Specific Non-Duplicated Vertical Pillars (hidden cleanly in Minimalista if needed, preserved cleanly for vertical hierarchy) */}
      {!isMinimal && (
        <>
          <div className={`hidden sm:flex absolute ${isSquare ? 'left-3' : 'left-4'} inset-y-16 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-up font-mono tabular-nums font-black tracking-[0.12em] ${accentText} opacity-95 poster-stroke-sm ${isStory ? 'text-[34px]' : isSquare ? 'text-[22px]' : 'text-[28px]'}`}>
              0{safeIndex + 1}/0{total}
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
          <div className={`hidden sm:flex absolute ${isSquare ? 'right-3' : 'right-4'} inset-y-16 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-down font-sans font-black uppercase tracking-[0.12em] text-white/85 poster-stroke-sm ${isStory ? 'text-[28px]' : isSquare ? 'text-[20px]' : 'text-[24px]'}`}>
              {seriesTitle}
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
        </>
      )}

      {/* High-contrast scene layer */}
      <div className="absolute inset-0 z-0">
        <img
          src={currentBg}
          alt={slide.headline}
          referrerPolicy="no-referrer"
          crossOrigin={/^https?:\/\//i.test(currentBg) ? 'anonymous' : undefined}
          onError={() => {
            if (!imgFailed) setImgFailed(true);
          }}
          className={`w-full h-full object-cover object-top filter contrast-[1.1] ${
            isPhotoFirst
              ? 'brightness-[0.88]'
              : isTypeStatement
                ? 'brightness-[0.46]'
                : isCover
                  ? 'brightness-[0.80]'
                  : isFinale
                    ? 'brightness-[0.62]'
                    : 'brightness-[0.68]'
          }`}
        />
        {overlayStyle === 'RED' && <div className="absolute inset-0 bg-red-950/38 mix-blend-multiply" />}
        {isCyber && <div className="absolute inset-0 bg-cyan-950/35 mix-blend-multiply" />}
        {isTusi && <div className="absolute inset-0 bg-fuchsia-950/34 mix-blend-multiply" />}
        {isCrimson && <div className="absolute inset-0 bg-red-950/35 mix-blend-multiply" />}

        <div className="absolute inset-x-0 top-0 h-[210px] bg-gradient-to-b from-black/88 via-black/40 to-transparent" />
        <div
          className={`absolute inset-x-0 bottom-0 ${
            isPhotoFirst ? 'h-[58%]' : isCover ? 'h-[62%]' : 'h-[78%]'
          } bg-gradient-to-t from-[#050507] via-[#050507]/92 to-transparent`}
        />
      </div>

      <div className={`relative z-10 w-full h-full flex flex-col justify-between ${framePadding}`}>
        {/* TOP HEADER + PROGRESS */}
        <div className="flex flex-col gap-4 shrink-0">
          <div className="flex items-center gap-1.5 w-full">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectSlide && onSelectSlide(idx)}
                style={idx === safeIndex ? { backgroundColor: accentHex, boxShadow: `0 0 12px ${accentHex}` } : undefined}
                className={`h-2 flex-1 rounded-full cursor-pointer transition-all ${
                  idx === safeIndex ? '' : idx < safeIndex ? 'bg-white/65' : 'bg-white/20'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-between gap-4">
            <img
              src={LOGO_URL}
              alt="Beardly"
              style={{ filter: theme.logoGlowFilter }}
              className={`${isSquare ? 'w-[138px]' : 'w-[168px]'} h-auto object-contain shrink-0`}
            />
            <span className={`font-sans font-black uppercase tracking-[0.04em] ${accentText} poster-stroke-sm ${isStory ? 'text-[28px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              {slide.sceneTag || 'BEARDLY · +18'}
            </span>
          </div>
        </div>

        {/* MAIN EDITORIAL BLOCK */}
        <div
          className={`mt-auto flex flex-col gap-3.5 ${
            isFinale && !isPhotoFirst ? 'items-center text-center' : 'items-start text-left'
          }`}
        >
          <div className={`font-sans font-black uppercase tracking-[0.08em] ${accentText} ${isStory ? 'text-[27px]' : isSquare ? 'text-[21px]' : 'text-[24px]'} leading-none`}>
            {slide.chapter}
          </div>

          <h1
            className="font-poster font-extrabold text-white uppercase tracking-[0.01em] leading-[0.94] poster-stroke"
            style={{ fontSize: `${scaledHeadlinePx}px` }}
          >
            {slide.headline} <span className={accentText}>{slide.accentWord}</span>
          </h1>

          <p
            className="font-sans text-zinc-100 font-bold leading-snug max-w-[96%]"
            style={{ fontSize: `${scaledLeadPx}px` }}
          >
            {slide.lead}
          </p>

          <div className="w-full">{renderPointsLayout()}</div>

          <div className="w-full flex items-center justify-between gap-4 border-t border-white/15 pt-4 mt-0.5 flex-wrap">
            <span className={`font-sans font-black uppercase tracking-[0.03em] leading-tight ${isFinale ? accentText : 'text-zinc-100'} ${isStory ? 'text-[28px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              {slide.closingLine}
            </span>
            <SocialHandleRow size={isSquare ? 'sm' : 'md'} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorialCarouselFrame;
