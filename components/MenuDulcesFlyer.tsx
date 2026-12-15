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
  showAssets?: boolean;
  designVariant?: DesignVariantId;
  layoutMode?: LayoutVariantId;
  roleTarget?: 'ACTIVOS' | 'PASIVOS';
  peruState?: PeruCampaignState;
}

const MenuDulcesFlyer: React.FC<Props> = ({
  bgImage,
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored = false,
  layoutSize = 'FEED',
  overlayStyle = 'DARK',
  designVariant = 1,
  layoutMode = 'EDITORIAL',
  roleTarget = 'ACTIVOS',
  peruState,
}) => {
  const theme = getPosterTheme(designVariant, overlayStyle);
  const state = peruState ?? getPeruCampaignState();
  const statusLine = getFlyerStatusLine(roleTarget, state, false);

  const isSquare = layoutSize === 'SQUARE';
  const isStory = layoutSize === 'STORY';
  const isTweet = layoutSize === 'TWEET';
  const isMinimal = layoutMode === 'MINIMALISTA';

  const logoWidth = isStory ? 'w-[180px]' : isTweet ? 'w-[140px]' : isSquare ? 'w-[138px]' : 'w-[160px]';
  const heroTitleSize = isStory ? 'text-[74px]' : isSquare ? 'text-[48px]' : 'text-[60px]';
  const rowTitleSize = isStory ? 'text-[40px]' : isSquare ? 'text-[28px]' : 'text-[34px]';
  const rowSubSize = isStory ? 'text-[26px]' : isSquare ? 'text-[19px]' : 'text-[23px]';
  const rowPriceSize = isStory ? 'text-[64px]' : isSquare ? 'text-[44px]' : 'text-[54px]';
  const rowPadding = isStory ? 'py-5' : isSquare ? 'py-3' : 'py-4';

  // Modo IG (NO XXX) Guard: never expose commercial pricing of substances on Instagram
  if (isCensored) {
    return (
      <div className="w-full h-full relative overflow-hidden bg-zinc-950 text-white font-sans select-none flex items-center justify-center">
        <BackgroundLayer
          bgImage={bgImage}
          secondaryBgImage={secondaryBgImage}
          blendMode={blendMode}
          blendOpacity={blendOpacity}
          isCensored
          overlayStyle={overlayStyle}
          designVariant={designVariant}
          layoutMode={layoutMode}
        />
        <div className={`relative z-20 w-full h-full flex flex-col justify-between items-center text-center ${isSquare ? 'py-10 px-14' : isTweet ? 'py-7 px-16' : 'py-14 px-20'}`}>
          <div className="w-full flex items-center justify-between">
            <img src={LOGO_URL} alt="Beardly" crossOrigin="anonymous" style={{ filter: theme.logoGlowFilter }} className={`${logoWidth} object-contain`} />
            <span className={`font-sans font-black uppercase tracking-[0.05em] ${theme.dmColor} ${isSquare ? 'text-[22px]' : 'text-[26px]'}`}>
              SOLO PRIVADO · +18
            </span>
          </div>

          <div className={`${theme.surfaceFrameClass} rounded-2xl p-8 max-w-[92%] flex flex-col items-center gap-4`}>
            <div className={`font-poster font-extrabold uppercase leading-[0.95] text-white ${isSquare ? 'text-[44px]' : isTweet ? 'text-[40px]' : 'text-[56px]'}`}>
              PIEZA RESERVADA <span className={theme.heroAccentClass}>DM / X (+18)</span>
            </div>
            <p className={`font-sans font-bold text-zinc-200 leading-snug max-w-[90%] ${isSquare ? 'text-[22px]' : isTweet ? 'text-[20px]' : 'text-[27px]'}`}>
              Para proteger la cuenta en Instagram, la información comercial reservada no se publica en abierto. Cambia a «X / WSP (+18)» para exportar el menú completo.
            </p>
          </div>

          <div className="w-full flex items-center justify-between gap-4 border-t border-white/20 pt-4">
            <span className={`font-sans font-black uppercase ${theme.dmColor} ${isSquare ? 'text-[22px]' : 'text-[26px]'}`}>
              GANGx2 · LIMA NORTE
            </span>
            <SocialHandleRow size={isSquare || isTweet ? 'sm' : 'md'} />
          </div>
        </div>
      </div>
    );
  }

  if (isTweet) {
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
          layoutMode={layoutMode}
        />
        {!isMinimal && (
          <>
            <div className="absolute left-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
              <span className="poster-vertical-up font-sans font-black text-[22px] tracking-[0.12em] uppercase text-white/90 poster-stroke-sm">
                MÍN. 3G · RESERVA ANTES
              </span>
            </div>
            <div className="absolute right-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
              <span className={`poster-vertical-down font-sans font-black text-[22px] tracking-[0.12em] uppercase ${theme.date1Color} opacity-95 poster-stroke-sm`}>
                LIMA NORTE · SECRETO
              </span>
            </div>
          </>
        )}
        <div className="relative z-20 w-full h-full flex items-center justify-between py-7 px-16 gap-8">
          <div className="flex flex-col justify-between h-full items-start text-left min-w-0 flex-1">
            <img src={LOGO_URL} alt="Beardly" crossOrigin="anonymous" style={{ filter: theme.logoGlowFilter }} className={`${logoWidth} object-contain`} />
            <div>
              <div className="inline-flex items-stretch shadow-2xl rounded-lg overflow-hidden">
                <span className={`${theme.bandLeft} font-poster font-extrabold text-[48px] leading-none px-5 py-3`}>MENÚ</span>
                <span className={`${theme.bandRight} font-poster font-extrabold text-[48px] leading-none px-5 py-3`}>DULCERO</span>
              </div>
              <div className="font-sans font-black text-white text-[25px] uppercase poster-stroke mt-3 leading-none">
                ⚪ 🟢 🟣 RESERVA CON ANTICIPACIÓN
              </div>
            </div>
            <div className={`${isMinimal ? 'bg-black/80 border border-white/25' : `${theme.surfaceFrameClass} bg-black/90`} rounded-xl px-4 py-2 inline-flex items-center gap-4 flex-wrap`}>
              <span className={`font-sans font-black text-[24px] uppercase tracking-[0.04em] ${theme.dmColor} leading-none`}>
                SEPARA AL DM ⬇️
              </span>
              <SocialHandleRow size="sm" />
            </div>
          </div>

          <div className={`${isMinimal ? 'bg-black/85 border border-white/25' : theme.surfaceFrameClass} rounded-2xl px-7 py-4 w-[620px] shrink-0 flex flex-col divide-y divide-white/15`}>
            <div className="flex justify-between items-center py-2.5 gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-11 h-11 rounded-xl bg-white/15 border border-white/50 flex items-center justify-center text-2xl shrink-0">⚪</span>
                <div className="min-w-0">
                  <span className="font-sans font-black text-white text-[30px] uppercase leading-none block">WHITE ICE</span>
                  <span className="font-sans font-black text-zinc-200 text-[20px] uppercase tracking-wide mt-1 block">x 1G</span>
                </div>
              </div>
              <span className="font-mono tabular-nums text-white font-black text-[50px] leading-none shrink-0">S/30</span>
            </div>
            <div className="flex justify-between items-center py-2.5 gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-2xl shrink-0">🟢</span>
                <div className="min-w-0">
                  <span className="font-sans font-black text-[#D9F99D] text-[30px] uppercase leading-none block">GREEN W33D</span>
                  <span className="font-sans font-black text-zinc-200 text-[20px] uppercase tracking-wide mt-1 block">x 1G</span>
                </div>
              </div>
              <span className="font-mono tabular-nums text-[#D9F99D] font-black text-[50px] leading-none shrink-0">S/20</span>
            </div>
            <div className="flex justify-between items-center py-2.5 gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-11 h-11 rounded-xl bg-fuchsia-500/20 border border-fuchsia-400/60 flex items-center justify-center text-2xl shrink-0">🟣</span>
                <div className="min-w-0">
                  <span className="font-sans font-black text-[#FBCFE8] text-[30px] uppercase leading-none block">PINK TUTU</span>
                  <span className="font-sans font-black text-zinc-200 text-[20px] uppercase tracking-wide mt-1 block">x 1G</span>
                </div>
              </div>
              <span className="font-mono tabular-nums text-[#FBCFE8] font-black text-[50px] leading-none shrink-0">S/45</span>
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
        layoutMode={layoutMode}
      />

      {!isMinimal && (
        <>
          <div className={`hidden sm:flex absolute ${isSquare ? 'left-3' : 'left-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.12em] ${theme.date1Color} poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              VENTA x 1G · MÍN. 3G
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
          <div className={`hidden sm:flex absolute ${isSquare ? 'right-3' : 'right-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-down font-sans font-black uppercase tracking-[0.12em] text-white/90 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              LIMA NORTE · SECRETO
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
        </>
      )}

      <div className={`relative z-20 w-full h-full flex flex-col justify-between items-center ${isSquare ? 'py-10 px-14' : isStory ? 'py-16 px-20' : 'py-14 px-20'}`}>
        <div className="w-full flex justify-between items-start gap-6 shrink-0">
          <img
            src={LOGO_URL}
            alt="Beardly"
            crossOrigin="anonymous"
            style={{ filter: theme.logoGlowFilter }}
            className={`${logoWidth} h-auto relative z-10 object-contain`}
          />

          <div className="flex flex-col items-end text-right leading-none pt-1 shrink-0 gap-1.5">
            <span className={`font-sans font-black ${isStory ? 'text-[44px]' : isSquare ? 'text-[32px]' : 'text-[38px]'} uppercase tracking-[0.01em] poster-stroke ${theme.date1Color} whitespace-nowrap`}>
              SÁB 19 DIC · 11 PM
            </span>
            <span className={`font-sans font-black ${isStory ? 'text-[36px]' : isSquare ? 'text-[27px]' : 'text-[32px]'} uppercase tracking-[0.01em] mm-title-white whitespace-nowrap`}>
              DOM 20 DIC · 4 PM
            </span>
          </div>
        </div>

        <div className={`flex flex-col items-center w-full my-auto ${isStory ? 'gap-5' : isSquare ? 'gap-3' : 'gap-4'}`}>
          <div className="inline-flex items-stretch shadow-2xl rounded-xl overflow-hidden max-w-[96%]">
            <span className={`${theme.bandLeft} font-poster font-extrabold ${heroTitleSize} leading-none tracking-[0.01em] px-6 py-3.5`}>
              MENÚ
            </span>
            <span className={`${theme.bandRight} font-poster font-extrabold ${heroTitleSize} leading-none tracking-[0.01em] px-6 py-3.5`}>
              DULCERO
            </span>
          </div>
          <div className={`font-sans font-black uppercase tracking-[0.04em] text-zinc-100 poster-stroke-sm ${isStory ? 'text-[28px]' : isSquare ? 'text-[21px]' : 'text-[24px]'} leading-none`}>
            ⚪ 🟢 🟣 RESERVA CON ANTICIPACIÓN · REU DULCERA
          </div>

          <div className={`w-full max-w-[96%] ${isMinimal ? 'bg-black/85 border border-white/25' : theme.surfaceFrameClass} rounded-2xl flex flex-col divide-y divide-white/15 px-5`}>
            <div className={`flex justify-between items-center ${rowPadding} px-4 gap-5`}>
              <div className="flex items-center gap-4 min-w-0 flex-1">
                <span className={`${isStory ? 'w-14 h-14 text-3xl' : 'w-12 h-12 text-2xl'} rounded-xl bg-white/15 border border-white/50 flex items-center justify-center shrink-0`}>⚪</span>
                <div className="flex flex-col text-left min-w-0">
                  <span className={`font-sans font-black text-white ${rowTitleSize} uppercase tracking-wide leading-none`}>WHITE ICE</span>
                  <span className={`font-sans text-zinc-200 ${rowSubSize} font-black uppercase tracking-wide mt-1.5 leading-none`}>x 1G</span>
                </div>
              </div>
              <span className={`font-mono tabular-nums text-white font-black ${rowPriceSize} leading-none whitespace-nowrap shrink-0`}>S/30</span>
            </div>

            <div className={`flex justify-between items-center ${rowPadding} px-4 gap-5`}>
              <div className="flex items-center gap-4 min-w-0 flex-1">
                <span className={`${isStory ? 'w-14 h-14 text-3xl' : 'w-12 h-12 text-2xl'} rounded-xl bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center shrink-0`}>🟢</span>
                <div className="flex flex-col text-left min-w-0">
                  <span className={`font-sans font-black text-[#D9F99D] ${rowTitleSize} uppercase tracking-wide leading-none`}>GREEN W33D</span>
                  <span className={`font-sans text-zinc-200 ${rowSubSize} font-black uppercase tracking-wide mt-1.5 leading-none`}>x 1G</span>
                </div>
              </div>
              <span className={`font-mono tabular-nums text-[#D9F99D] font-black ${rowPriceSize} leading-none whitespace-nowrap shrink-0`}>S/20</span>
            </div>

            <div className={`flex justify-between items-center ${rowPadding} px-4 gap-5`}>
              <div className="flex items-center gap-4 min-w-0 flex-1">
                <span className={`${isStory ? 'w-14 h-14 text-3xl' : 'w-12 h-12 text-2xl'} rounded-xl bg-fuchsia-500/20 border border-fuchsia-400/60 flex items-center justify-center shrink-0`}>🟣</span>
                <div className="flex flex-col text-left min-w-0">
                  <span className={`font-sans font-black text-[#FBCFE8] ${rowTitleSize} uppercase tracking-wide leading-none`}>PINK TUTU</span>
                  <span className={`font-sans text-zinc-200 ${rowSubSize} font-black uppercase tracking-wide mt-1.5 leading-none`}>x 1G</span>
                </div>
              </div>
              <span className={`font-mono tabular-nums text-[#FBCFE8] font-black ${rowPriceSize} leading-none whitespace-nowrap shrink-0`}>S/45</span>
            </div>
          </div>
        </div>

        <div className={`w-full flex flex-col items-center shrink-0 pb-1 text-center max-w-[96%] ${isStory ? 'gap-3' : 'gap-2'}`}>
          {statusLine && (
            <div className={`font-sans font-black uppercase tracking-[0.04em] ${isStory ? 'text-[33px]' : isSquare ? 'text-[23px]' : 'text-[28px]'} poster-stroke-sm ${theme.preventaColor} leading-tight`}>
              {statusLine}
            </div>
          )}
          <div className={`${isMinimal ? 'bg-black/80 border border-white/25' : `${theme.surfaceFrameClass} bg-black/90`} rounded-2xl ${isStory ? 'px-7 py-3.5 gap-5' : isSquare ? 'px-5 py-2.5 gap-3.5' : 'px-6 py-3 gap-4'} inline-flex items-center justify-center flex-wrap`}>
            <span className={`font-sans font-black uppercase tracking-[0.04em] ${theme.dmColor} leading-none ${isStory ? 'text-[32px]' : isSquare ? 'text-[23px]' : 'text-[28px]'}`}>
              RESERVA AL DM ⬇️
            </span>
            <SocialHandleRow size={isStory ? 'md' : 'sm'} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuDulcesFlyer;
