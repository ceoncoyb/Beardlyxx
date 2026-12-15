import React from 'react';
import BackgroundLayer from './BackgroundLayer';
import SocialHandleRow from './SocialHandleRow';
import { getPosterTheme, DesignVariantId, LayoutVariantId, OverlayStyleId } from './themePalette';
import { getFlyerStatusLine, getPeruCampaignState, PeruCampaignState } from '../src/campaignData';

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

const BlowersIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/>
  </svg>
);

const FlyerBlowers: React.FC<Props> = ({
  bgImage,
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored = false,
  layoutSize = 'STORY',
  overlayStyle = 'DARK',
  designVariant = 1,
  layoutMode = 'EDITORIAL',
  roleTarget = 'ACTIVOS',
  peruState,
}) => {
  const theme = getPosterTheme(designVariant, overlayStyle);
  const state = peruState ?? getPeruCampaignState();
  const statusLine = getFlyerStatusLine(roleTarget, state, false);
  const isMinimal = layoutMode === 'MINIMALISTA';

  const isStory = layoutSize === 'STORY';
  const isSquare = layoutSize === 'SQUARE';
  const isTweet = layoutSize === 'TWEET';

  const safeAreaPadding = isStory
    ? 'py-14 px-20'
    : isTweet
      ? 'px-16 py-7'
      : isSquare
        ? 'py-10 px-14'
        : 'py-12 px-20';

  const logoWidth = isStory ? 'w-[180px]' : isTweet ? 'w-[140px]' : isSquare ? 'w-[138px]' : 'w-[160px]';
  const heroSize = isStory ? 'text-[104px]' : isSquare ? 'text-[68px]' : 'text-[86px]';
  const linkSize = isStory ? 'text-[44px]' : isSquare ? 'text-[30px]' : 'text-[36px]';
  const subTitleSize = isStory ? 'text-[34px]' : isSquare ? 'text-[23px]' : 'text-[28px]';
  const dateYellowSize = isStory ? 'text-[56px]' : isSquare ? 'text-[40px]' : 'text-[48px]';
  const dateWhiteSize = isStory ? 'text-[44px]' : isSquare ? 'text-[32px]' : 'text-[38px]';

  if (isTweet) {
    return (
      <div className={`w-full h-full relative bg-zinc-950 font-sans flex items-center justify-between ${safeAreaPadding} overflow-hidden select-none`}>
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
          layoutMode={layoutMode}
        />

        <div className="absolute left-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
          <span className="poster-vertical-up font-sans font-black text-[22px] tracking-[0.12em] uppercase text-white/90 poster-stroke-sm">
            LIMA NORTE · +18
          </span>
        </div>
        <div className="absolute right-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
          <span className={`poster-vertical-down font-sans font-black text-[22px] tracking-[0.12em] uppercase ${theme.date1Color} opacity-95 poster-stroke-sm`}>
            PREVIA FIESTAS
          </span>
        </div>

        <div className="relative z-20 w-full h-full flex items-center justify-between gap-10">
          <div className="flex flex-col justify-between h-full items-start text-left min-w-0 flex-1">
            <img src={LOGO_URL} alt="Beardly" style={{ filter: theme.logoGlowFilter }} className={`${logoWidth} object-contain`} crossOrigin="anonymous" />

            <div className="my-auto flex flex-col items-start gap-3">
              <h1 className="font-poster font-extrabold text-[72px] uppercase tracking-[0.01em] mm-title-white leading-[0.88]">
                THEBLOWERS
              </h1>
              <div className={`${theme.surfaceFrameClass} px-6 py-3 rounded-xl inline-flex items-center gap-3`}>
                <BlowersIcon className={`w-7 h-7 shrink-0 ${theme.dmColor}`} />
                <span className="font-mono font-black text-[34px] tracking-wide text-white leading-none">
                  bit.ly/blowchem
                </span>
              </div>
            </div>

            <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-xl px-4 py-2 inline-flex items-center gap-4 flex-wrap`}>
              <span className={`font-sans font-black text-[24px] uppercase tracking-[0.04em] ${theme.dmColor} leading-none`}>
                + INFO AL DM ⬇️
              </span>
              <SocialHandleRow size="sm" />
            </div>
          </div>

          <div className="flex flex-col items-end justify-between h-full text-right shrink-0">
            <div />

            <div className="flex flex-col items-end leading-[0.98] my-auto gap-2">
              <div className="font-sans font-black mm-title-white uppercase tracking-[0.02em] text-[24px] leading-none mb-1">
                GANG<span className={theme.subtitleAccent}>x2</span> · REU DULCERA · PREVIA FIESTAS
              </div>
              <div className={`font-sans font-black uppercase tracking-[0.01em] poster-stroke-lg ${theme.date1Color} text-[48px] whitespace-nowrap`}>
                SÁB 19 DIC · 11 PM
              </div>
              <div className="font-sans font-black uppercase tracking-[0.01em] mm-title-white text-[38px] whitespace-nowrap">
                DOM 20 DIC · 4 PM
              </div>
            </div>

            {statusLine && (
              <span className={`font-sans font-black text-[24px] uppercase tracking-[0.04em] poster-stroke-sm ${theme.preventaColor}`}>
                {statusLine}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full h-full relative bg-zinc-950 font-sans flex flex-col justify-between ${safeAreaPadding} overflow-hidden select-none`}>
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
        layoutMode={layoutMode}
      />

      {!isMinimal && (
        <>
          <div className={`hidden sm:flex absolute ${isSquare ? 'left-3' : 'left-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.12em] ${theme.date1Color} opacity-95 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              LIMA NORTE · +18
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>

          <div className={`hidden sm:flex absolute ${isSquare ? 'right-3' : 'right-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-down font-sans font-black uppercase tracking-[0.12em] text-white/90 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              PREVIA NAVIDAD & AÑO NUEVO
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
        </>
      )}

      {/* Top Header: Clean BEARDLY logo only */}
      <div className="relative z-20 flex items-start justify-between w-full shrink-0 gap-6">
        <img
          src={LOGO_URL}
          alt="Beardly"
          style={{ filter: theme.logoGlowFilter }}
          className={`${logoWidth} relative z-10 object-contain`}
          crossOrigin="anonymous"
        />
        <div className="flex flex-col items-end text-right leading-none pt-2 shrink-0">
          <span className={`font-sans font-black uppercase tracking-[0.05em] poster-stroke-sm ${theme.dmColor} ${isStory ? 'text-[34px]' : isSquare ? 'text-[24px]' : 'text-[29px]'}`}>
            19 & 20 DIC · +18
          </span>
        </div>
      </div>

      {/* Central High-Contrast Poster Content */}
      <div className={`relative z-20 flex flex-col items-center text-center my-auto w-full ${isStory ? 'gap-6' : isSquare ? 'gap-4' : 'gap-5'}`}>

        <div className="w-full flex flex-col items-center leading-[0.98] gap-1.5">
          <div className={`font-sans font-black uppercase tracking-[0.01em] poster-stroke-lg ${theme.date1Color} ${dateYellowSize}`}>
            SÁB 19 DIC · 11 PM
          </div>
          <div className={`font-sans font-black uppercase tracking-[0.01em] mm-title-white ${dateWhiteSize}`}>
            DOM 20 DIC · 4 PM
          </div>
        </div>

        <h1 className={`font-poster font-extrabold ${heroSize} uppercase tracking-[0.01em] mm-title-white leading-[0.88]`}>
          THEBLOWERS
        </h1>

        <div className={`${theme.surfaceFrameClass} px-8 py-4 rounded-xl inline-flex items-center justify-center gap-4 max-w-[94%]`}>
          <BlowersIcon className={`w-9 h-9 shrink-0 ${theme.dmColor}`} />
          <span className={`font-mono font-black ${linkSize} tracking-wide text-white leading-none`}>
            bit.ly/blowchem
          </span>
        </div>

        <div className={`font-sans font-black mm-title-white uppercase tracking-[0.025em] ${subTitleSize} leading-tight max-w-[95%] text-center`}>
          GANG<span className={theme.subtitleAccent}>x2</span> · REU DULCERA · PREVIA FIESTAS
        </div>

        {!isCensored && (
          <div className={`font-sans font-black uppercase tracking-[0.03em] text-zinc-100 poster-stroke-sm ${isStory ? 'text-[28px]' : isSquare ? 'text-[20px]' : 'text-[23px]'} leading-none`}>
            ⚪ 🟢 🟣 DULCES A LA VENTA · RESERVA ANTES
          </div>
        )}
      </div>

      {/* Bottom Essential Info + @BEARDLYREU Handle */}
      <div className={`relative z-20 flex flex-col items-center text-center shrink-0 pb-1 ${isStory ? 'gap-3' : 'gap-2'}`}>
        {statusLine && (
          <div className={`font-sans font-black uppercase tracking-[0.04em] ${isStory ? 'text-[33px]' : isSquare ? 'text-[23px]' : 'text-[28px]'} poster-stroke ${theme.preventaColor} leading-tight max-w-[95%]`}>
            {statusLine}
          </div>
        )}
        <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-2xl ${isStory ? 'px-7 py-3.5 gap-5' : isSquare ? 'px-5 py-2.5 gap-3.5' : 'px-6 py-3 gap-4'} inline-flex items-center justify-center flex-wrap`}>
          <span className={`font-sans font-black uppercase tracking-[0.04em] ${theme.dmColor} leading-none ${isStory ? 'text-[32px]' : isSquare ? 'text-[23px]' : 'text-[28px]'}`}>
            + INFO AL DM ⬇️
          </span>
          <SocialHandleRow size={isStory ? 'md' : 'sm'} />
        </div>
      </div>

    </div>
  );
};

export default FlyerBlowers;
