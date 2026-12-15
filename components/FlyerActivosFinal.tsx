import React from 'react';
import BackgroundLayer from './BackgroundLayer';
import SocialHandleRow from './SocialHandleRow';
import { getPosterTheme, DesignVariantId, LayoutVariantId, OverlayStyleId } from './themePalette';
import { getPeruCampaignState, PeruCampaignState } from '../src/campaignData';
import LOGO_URL from '../src/assets/images/logo_beardly.png';

interface Props {
  bgImage: string;
  secondaryBgImage?: string;
  blendMode?: 'screen' | 'color-dodge' | 'overlay' | 'soft-light' | 'difference' | 'multiply' | 'luminosity';
  blendOpacity?: number;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE' | 'TWEET';
  overlayStyle?: OverlayStyleId;
  designVariant?: DesignVariantId;
  layoutMode?: LayoutVariantId;
  roleTarget?: 'ACTIVOS' | 'PASIVOS';
  peruState?: PeruCampaignState;
}

const FlyerActivosFinal: React.FC<Props> = ({
  bgImage,
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored = false,
  layoutSize = 'STORY',
  overlayStyle = 'RED',
  designVariant = 4,
  layoutMode = 'EDITORIAL',
  peruState,
}) => {
  const theme = getPosterTheme(designVariant, overlayStyle);
  const state = peruState ?? getPeruCampaignState();
  const isMinimal = layoutMode === 'MINIMALISTA';
  const isTipo = layoutMode === 'TIPO';

  const isStory = layoutSize === 'STORY';
  const isSquare = layoutSize === 'SQUARE';
  const isTweet = layoutSize === 'TWEET';

  const pad = isStory ? 'py-14 px-20' : isTweet ? 'py-7 px-16' : isSquare ? 'py-10 px-14' : 'py-12 px-20';
  const logoWidth = isStory ? 'w-[185px]' : isTweet ? 'w-[140px]' : isSquare ? 'w-[138px]' : 'w-[162px]';

  const soldOutLabel = 'PAS AGOTADO · SOLO CUPOS ACT';
  const passiveSubLabel = isCensored ? 'LIMA NORTE · UBICACIÓN RESERVADA' : 'PASIVOS CONFIRMADOS · CUPO ACT ABIERTO';

  const headlineTop = 'PAS AGOTADO';
  const headlineBottom = 'SOLO CUPOS ACT';

  const scarcityBadge = 'ENCUENTRO PRIVADO +18 · LIMA NORTE';
  const challengeLine = isCensored
    ? 'CUPOS DISPONIBLES SOLO PARA ACTIVOS'
    : 'ACT ALFA DISPONIBLE · SÁB 19 & DOM 20 DIC';

  const publicBottomBanner = 'LIMA NORTE · UBICACIÓN RESERVADA · INFO Y ACCESO POR DM';

  if (isTweet) {
    return (
      <div className="w-full h-full relative bg-zinc-950 font-sans flex items-center justify-between overflow-hidden select-none">
        <BackgroundLayer
          bgImage={bgImage}
          secondaryBgImage={secondaryBgImage}
          blendMode={blendMode}
          blendOpacity={blendOpacity}
          isCensored={isCensored}
          overlayStyle={overlayStyle}
          designVariant={designVariant}
          hasSnowflakes={theme.hasSnowflakes}
          watermarkOpacity="opacity-10"
          featuredBg
          layoutMode={layoutMode}
        />

        {/* Specific Non-Duplicated Vertical Edge Data */}
        <div className="absolute left-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
          <span className="poster-vertical-up font-sans font-black text-[22px] tracking-[0.12em] uppercase text-white/90 poster-stroke-sm">
            LIMA NORTE · UBICACIÓN RESERVADA
          </span>
        </div>
        <div className="absolute right-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
          <span className={`poster-vertical-down font-sans font-black text-[22px] tracking-[0.12em] uppercase ${theme.date1Color} opacity-95 poster-stroke-sm`}>
            PAS AGOTADO · SOLO ACT
          </span>
        </div>

        <div className={`relative z-20 w-full h-full flex items-center justify-between ${pad} gap-8`}>
          <div className="flex flex-col justify-between h-full items-start text-left min-w-0 flex-1">
            <div className="flex items-center gap-4">
              <img src={LOGO_URL} alt="Beardly" style={{ filter: theme.logoGlowFilter }} className={`${logoWidth} object-contain`} crossOrigin="anonymous" />
              <div className="flex items-baseline gap-1.5 leading-none border-l border-white/25 pl-4">
                <span className="font-poster font-extrabold text-[32px] mm-title-white">GANG</span>
                <span className={`font-poster font-extrabold text-[32px] ${theme.heroAccentClass}`}>x2</span>
                <span className="font-sans font-black text-[21px] text-white ml-2 uppercase tracking-[0.02em]">
                  ENCUENTRO PRIVADO +18
                </span>
              </div>
            </div>

            <div className="my-auto flex items-center gap-4">
              <span className={`poster-vertical-up font-sans font-black text-[24px] leading-none tracking-[0.1em] uppercase ${theme.preventaColor} border-l-2 border-white/30 pl-2`}>
                SOLO ACTIVOS
              </span>
              <div className="flex flex-col items-start">
                <div className={`${theme.bandRight} font-sans font-black text-[21px] uppercase tracking-[0.03em] px-4 py-1.5 rounded-lg mb-2`}>
                  {soldOutLabel}
                </div>
                <div className="font-poster font-extrabold mm-title-white text-[58px] uppercase leading-[0.88] tracking-[0.01em] poster-stroke">
                  {headlineTop}
                </div>
                <div className={`font-poster font-extrabold uppercase text-[54px] leading-[0.9] tracking-[0.01em] poster-stroke-lg ${theme.date1Color}`}>
                  {headlineBottom}
                </div>
                <div className="font-sans font-black text-[20px] uppercase tracking-[0.02em] text-zinc-100 poster-stroke-sm mt-2">
                  {publicBottomBanner}
                </div>
              </div>
            </div>

            <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-xl px-4 py-2 inline-flex items-center gap-4 flex-wrap`}>
              <span className={`font-sans font-black text-[24px] uppercase tracking-[0.04em] ${theme.dmColor} leading-none`}>
                DM ⬇️
              </span>
              <SocialHandleRow size="sm" />
            </div>
          </div>

          <div className={`${theme.surfaceFrameClass} rounded-2xl px-7 py-5 text-left w-[570px] shrink-0 flex flex-col gap-3`}>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className={`${theme.bandRight} font-sans font-black text-[19px] uppercase tracking-[0.04em] px-3.5 py-1 rounded`}>
                {scarcityBadge}
              </span>
              <span className="font-sans font-black text-[18px] uppercase tracking-[0.04em] text-zinc-200">
                {passiveSubLabel}
              </span>
            </div>
            <div className="font-sans font-black text-[30px] uppercase text-white leading-[1.12] poster-stroke-sm">
              {challengeLine}
            </div>
            <div className="border-t border-white/15 pt-2.5 flex items-center justify-between gap-3">
              <div>
                <div className={`font-sans font-black text-[30px] uppercase leading-none ${theme.date1Color}`}>
                  SÁB 19 DIC · 11 PM
                </div>
                <div className="font-sans font-black text-[25px] uppercase leading-tight text-white mt-1.5">
                  DOM 20 DIC · 4 PM
                </div>
              </div>
              <span className="font-sans font-black text-[20px] tracking-[0.04em] uppercase text-zinc-200 text-right">
                UBICACIÓN RESERVADA
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative overflow-hidden bg-zinc-950 text-white font-sans select-none">
      <BackgroundLayer
        bgImage={bgImage}
        secondaryBgImage={secondaryBgImage}
        blendMode={blendMode}
        blendOpacity={blendOpacity}
        isCensored={isCensored}
        overlayStyle={overlayStyle}
        designVariant={designVariant}
        hasSnowflakes={theme.hasSnowflakes}
        watermarkOpacity="opacity-10"
        featuredBg
        layoutMode={layoutMode}
      />

      {!isMinimal && (
        <>
          <div className={`hidden sm:flex absolute ${isSquare ? 'left-3' : 'left-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.12em] text-white/90 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              LIMA NORTE · UBICACIÓN RESERVADA
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>

          <div className={`hidden sm:flex absolute ${isSquare ? 'right-3' : 'right-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-down font-sans font-black uppercase tracking-[0.12em] ${theme.date1Color} opacity-95 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              PAS AGOTADO · SOLO ACT
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
        </>
      )}

      <div className={`relative z-20 w-full h-full flex flex-col justify-between items-center text-center ${pad}`}>
        {/* Top Bar: Pure sharp BEARDLY logo only + Event Title */}
        <div className="w-full flex justify-between items-start gap-6 shrink-0 border-b border-white/15 pb-3">
          <img
            src={LOGO_URL}
            alt="Beardly"
            crossOrigin="anonymous"
            style={{ filter: theme.logoGlowFilter }}
            className={`${logoWidth} relative z-10 object-contain`}
          />

          <div className="flex flex-col items-end text-right leading-[0.88] pt-1 shrink-0">
            <div className="flex items-baseline justify-end">
              <span className={`font-poster font-extrabold mm-title-white tracking-[0.01em] ${isStory ? 'text-[72px]' : isSquare ? 'text-[50px]' : 'text-[62px]'}`}>
                GANG
              </span>
              <span className={`font-poster font-extrabold ${theme.heroAccentClass} ${isStory ? 'text-[72px]' : isSquare ? 'text-[50px]' : 'text-[62px]'}`}>
                x2
              </span>
            </div>
            <span className={`font-sans font-black uppercase tracking-[0.025em] text-white poster-stroke-sm ${isStory ? 'text-[27px]' : isSquare ? 'text-[19px]' : 'text-[23px]'} mt-1.5`}>
              ENCUENTRO PRIVADO <span className={theme.subtitleAccent}>+18</span>
            </span>
          </div>
        </div>

        {/* Center Architectural Poster Block */}
        <div className={`w-full flex flex-col items-center my-auto ${isStory ? 'gap-5' : isSquare ? 'gap-3' : 'gap-4'}`}>
          {/* Sold-Out Pasivos Stamp */}
          <div className="w-full max-w-[98%] flex flex-col items-center gap-2.5">
            <div className={`${theme.bandRight} px-6 py-2.5 rounded-xl shadow-2xl inline-flex items-center justify-center`}>
              <span className={`font-sans font-black uppercase tracking-[0.03em] leading-none ${isStory ? 'text-[32px]' : isSquare ? 'text-[22px]' : 'text-[27px]'}`}>
                {soldOutLabel}
              </span>
            </div>
            <span className={`font-sans font-black uppercase tracking-[0.05em] text-zinc-100 poster-stroke-sm ${isStory ? 'text-[28px]' : isSquare ? 'text-[20px]' : 'text-[24px]'}`}>
              {passiveSubLabel}
            </span>
          </div>

          {/* Enormous Asymmetric Vertical CUARTO PRIVADO + Horizontal Headline */}
          <div className="w-full flex items-center justify-center gap-4 max-w-[98%]">
            <span
              className={`poster-vertical-up font-sans font-black uppercase tracking-[0.1em] ${theme.preventaColor} poster-stroke border-l-2 border-white/30 pl-2.5 leading-none shrink-0 ${
                isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'
              }`}
            >
              CUARTO PRIVADO
            </span>

            <div className="flex flex-col items-center leading-[0.88] gap-1 min-w-0">
              <h1 className={`font-poster font-extrabold uppercase tracking-[0.01em] mm-title-white poster-stroke-lg ${isTipo ? (isStory ? 'text-[124px]' : isSquare ? 'text-[76px]' : 'text-[102px]') : (isStory ? 'text-[108px]' : isSquare ? 'text-[68px]' : 'text-[92px]')}`}>
                {headlineTop}
              </h1>
              <div className={`font-poster font-extrabold uppercase tracking-[0.01em] poster-stroke-lg ${theme.date1Color} ${isTipo ? (isStory ? 'text-[92px]' : isSquare ? 'text-[56px]' : 'text-[76px]') : (isStory ? 'text-[82px]' : isSquare ? 'text-[50px]' : 'text-[68px]')}`}>
                {headlineBottom}
              </div>
            </div>
          </div>

          {/* Activos Disponibles Block */}
          <div className={`w-full max-w-[96%] ${theme.surfaceFrameClass} rounded-2xl ${isStory ? 'px-8 py-5 gap-2.5' : isSquare ? 'px-5 py-3.5 gap-2' : 'px-7 py-4 gap-2'} flex flex-col items-center`}>
            <div className={`font-sans font-black uppercase tracking-[0.04em] ${theme.date1Color} ${isStory ? 'text-[31px]' : isSquare ? 'text-[21px]' : 'text-[26px]'} leading-none`}>
              {scarcityBadge}
            </div>
            <div className={`font-sans font-black uppercase tracking-[0.01em] text-white poster-stroke-sm leading-[1.08] ${isStory ? 'text-[38px]' : isSquare ? 'text-[26px]' : 'text-[33px]'}`}>
              {challengeLine}
            </div>
          </div>

          {/* Wide Crisp Dates Strip */}
          <div className={`font-sans font-black uppercase tracking-[0.01em] poster-stroke ${theme.date1Color} ${isStory ? 'text-[40px]' : isSquare ? 'text-[28px]' : 'text-[35px]'} leading-none`}>
            SÁB 19 DIC · 11 PM &nbsp;|&nbsp; DOM 20 DIC · 4 PM
          </div>
        </div>

        {/* Bottom Public Notice + CTA + @BEARDLYREU Handle */}
        <div className={`w-full flex flex-col items-center shrink-0 pb-1 max-w-[96%] ${isStory ? 'gap-3' : 'gap-2'}`}>
          <div className={`bg-black/90 border border-white/25 rounded-xl px-6 ${isStory ? 'py-3' : 'py-2.5'} max-w-[98%] shadow-2xl`}>
            <span className={`font-sans font-black uppercase tracking-[0.03em] ${theme.preventaColor} ${isStory ? 'text-[27px]' : isSquare ? 'text-[19px]' : 'text-[23px]'} leading-tight block`}>
              {publicBottomBanner}
            </span>
          </div>

          <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-2xl ${isStory ? 'px-7 py-3.5 gap-5' : isSquare ? 'px-5 py-2.5 gap-3.5' : 'px-6 py-3 gap-4'} inline-flex items-center justify-center flex-wrap`}>
            <span className={`font-sans font-black uppercase tracking-[0.04em] ${theme.dmColor} leading-none ${isStory ? 'text-[32px]' : isSquare ? 'text-[23px]' : 'text-[28px]'}`}>
              RESERVA POR DM ⬇️
            </span>
            <SocialHandleRow size={isStory ? 'md' : 'sm'} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlyerActivosFinal;
