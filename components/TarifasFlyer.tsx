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

const TarifasFlyer: React.FC<Props> = ({
  bgImage,
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored = false,
  layoutSize = 'FEED',
  overlayStyle = 'DARK',
  designVariant = 1,
  layoutMode = 'EDITORIAL',
  peruState,
}) => {
  const theme = getPosterTheme(designVariant, overlayStyle);
  const state = peruState ?? getPeruCampaignState();
  const isMinimal = layoutMode === 'MINIMALISTA';

  const isStory = layoutSize === 'STORY';
  const isSquare = layoutSize === 'SQUARE';
  const isTweet = layoutSize === 'TWEET';

  const pad = isStory ? 'py-14 px-20' : isTweet ? 'py-7 px-16' : isSquare ? 'py-10 px-14' : 'py-12 px-20';
  const logoWidth = isStory ? 'w-[180px]' : isTweet ? 'w-[140px]' : isSquare ? 'w-[138px]' : 'w-[160px]';
  const bandSize = isStory ? 'text-[74px]' : isSquare ? 'text-[48px]' : 'text-[60px]';
  const sectionLabelSize = isStory ? 'text-[28px]' : isSquare ? 'text-[20px]' : 'text-[24px]';
  const priceSize = isStory ? 'text-[80px]' : isSquare ? 'text-[52px]' : 'text-[64px]';
  const rowTitleSize = isStory ? 'text-[39px]' : isSquare ? 'text-[27px]' : 'text-[33px]';
  const noteSize = isStory ? 'text-[26px]' : isSquare ? 'text-[19px]' : 'text-[23px]';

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
          layoutMode={layoutMode}
        />

        <div className="absolute left-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
          <span className="poster-vertical-up font-sans font-black text-[22px] tracking-[0.12em] uppercase text-white/90 poster-stroke-sm">
            PIEZA PRIVADA · SOLO DM
          </span>
        </div>
        <div className="absolute right-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
          <span className={`poster-vertical-down font-sans font-black text-[22px] tracking-[0.12em] uppercase ${theme.date1Color} opacity-95 poster-stroke-sm`}>
            LIMA NORTE · RESERVADA
          </span>
        </div>

        <div className={`relative z-20 w-full h-full flex items-center justify-between ${pad} gap-8`}>
          <div className="flex flex-col justify-between h-full items-start text-left min-w-0 flex-1">
            <img src={LOGO_URL} alt="Beardly" style={{ filter: theme.logoGlowFilter }} className={`${logoWidth} object-contain`} crossOrigin="anonymous" />

            <div>
              <div className="inline-flex items-stretch shadow-2xl rounded-lg overflow-hidden">
                <span className={`${theme.bandLeft} font-poster font-extrabold text-[44px] leading-none px-5 py-3`}>TARIFAS ACT</span>
                <span className={`${theme.bandRight} font-poster font-extrabold text-[44px] leading-none px-5 py-3`}>GANGx2</span>
              </div>
              <div className="font-sans font-black text-white text-[22px] uppercase poster-stroke mt-2.5 leading-none">
                SÁB 19 (11 PM) · DOM 20 (4 PM) · PIEZA PRIVADA +18
              </div>
              <div className="mt-2 font-sans font-black text-[20px] text-amber-300 uppercase">
                YAPE / PLIN: 904 265 831
              </div>
            </div>

            <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-xl px-4 py-2 inline-flex items-center gap-4 flex-wrap`}>
              <span className={`font-sans font-black text-[22px] uppercase tracking-[0.04em] ${theme.dmColor} leading-none`}>
                DM ⬇️
              </span>
              <SocialHandleRow size="sm" />
            </div>
          </div>

          <div className={`${theme.surfaceFrameClass} rounded-2xl px-7 py-5 text-left w-[650px] shrink-0 flex flex-col gap-2.5`}>
            <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-2">
              <span className="font-sans font-black text-[21px] uppercase tracking-[0.04em] text-red-400">
                PAS: AGOTADO
              </span>
              <span className={`font-sans font-black text-[19px] uppercase tracking-[0.04em] ${theme.preventaColor}`}>
                {state.isPresaleActive ? 'PREVENTA ACT ≤ 18/12' : 'TARIFA VIGENTE ≥ 19/12'}
              </span>
            </div>

            <div className="flex justify-between items-center gap-4 border-b border-white/15 pb-2">
              <div className="min-w-0">
                <span className="font-sans font-black text-[28px] text-white block leading-none">ACT · AMBAS FECHAS</span>
                <span className="font-sans font-extrabold text-[19px] text-zinc-200 uppercase mt-1 block">
                  HASTA 18/12: S/50 · DESDE 19/12: S/60
                </span>
              </div>
              <span className={`font-mono tabular-nums font-black text-[50px] shrink-0 ${theme.date1Color}`}>S/{state.actBothPrice}</span>
            </div>

            <div className="flex justify-between items-center gap-4 border-b border-white/15 pb-2">
              <div className="min-w-0">
                <span className="font-sans font-black text-[28px] text-white block leading-none">ACT · UNA FECHA</span>
                <span className="font-sans font-extrabold text-[19px] text-zinc-200 uppercase mt-1 block">
                  HASTA 18/12: S/27 · DESDE 19/12: S/35
                </span>
              </div>
              <span className="font-mono tabular-nums font-black text-[50px] shrink-0 text-white">S/{state.actSinglePrice}</span>
            </div>

            <div className="font-sans font-bold text-[17px] text-zinc-200 leading-snug pt-0.5">
              Confirma importe y cupo por DM. El abono se verifica manualmente antes de confirmar el acceso.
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
        layoutMode={layoutMode}
      />

      {!isMinimal && (
        <>
          <div className={`hidden sm:flex absolute ${isSquare ? 'left-3' : 'left-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.12em] text-white/90 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              PIEZA PRIVADA · SOLO DM
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>

          <div className={`hidden sm:flex absolute ${isSquare ? 'right-3' : 'right-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-down font-sans font-black uppercase tracking-[0.12em] ${theme.date1Color} opacity-95 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              LIMA NORTE · RESERVADA
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
        </>
      )}

      <div className={`relative z-20 w-full h-full flex flex-col justify-between items-center text-center ${pad}`}>
        {/* Top Header: Crisp BEARDLY logo top-left + Dates top-right */}
        <div className="w-full flex justify-between items-start gap-6 shrink-0">
          <img
            src={LOGO_URL}
            alt="Beardly"
            crossOrigin="anonymous"
            style={{ filter: theme.logoGlowFilter }}
            className={`${logoWidth} relative z-10 object-contain`}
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

        {/* Center Private Tariff Matrix */}
        <div className={`w-full flex flex-col items-center my-auto ${isStory ? 'gap-5' : isSquare ? 'gap-3' : 'gap-4'}`}>
          <div className="inline-flex items-stretch shadow-2xl rounded-xl overflow-hidden max-w-[96%]">
            <span className={`${theme.bandLeft} font-poster font-extrabold ${bandSize} leading-none tracking-[0.01em] px-6 py-3.5`}>
              TARIFAS
            </span>
            <span className={`${theme.bandRight} font-poster font-extrabold ${bandSize} leading-none tracking-[0.01em] px-6 py-3.5`}>
              GANGx2
            </span>
          </div>

          <div className="flex items-center justify-center flex-wrap gap-3">
            <span className={`bg-zinc-950/90 border border-amber-400/60 text-amber-300 font-sans font-black uppercase tracking-[0.05em] rounded-xl px-4 py-1.5 ${isStory ? 'text-[24px]' : isSquare ? 'text-[17px]' : 'text-[20px]'}`}>
              PIEZA PRIVADA · SOLO DM
            </span>
            <span className={`bg-red-950/90 border border-red-500/70 text-red-200 font-sans font-black uppercase tracking-[0.05em] rounded-xl px-4 py-1.5 ${isStory ? 'text-[24px]' : isSquare ? 'text-[17px]' : 'text-[20px]'}`}>
              PAS: AGOTADO
            </span>
          </div>

          {/* Block 1: Solo Cupos ACT */}
          <div className={`w-full max-w-[96%] ${theme.surfaceFrameClass} rounded-2xl ${isSquare ? 'px-6 py-4 gap-3' : 'px-8 py-6 gap-4'} flex flex-col`}>
            <div className={`font-sans font-black uppercase tracking-[0.04em] ${sectionLabelSize} ${theme.preventaColor} border-b border-white/15 pb-2.5 leading-none`}>
              {state.isPresaleActive
                ? 'SOLO CUPOS ACT · PREVENTA HASTA 18/12'
                : 'SOLO CUPOS ACT · TARIFA DESDE 19/12'}
            </div>

            <div className="flex items-center justify-between gap-6 border-b border-white/15 pb-3.5">
              <div className="text-left min-w-0 flex-1">
                <div className={`font-sans font-black uppercase ${rowTitleSize} text-white leading-none`}>ACT · AMBAS FECHAS</div>
                <div className={`font-sans font-black uppercase tracking-wide text-zinc-200 ${noteSize} mt-2 leading-tight`}>
                  HASTA 18/12: S/50 · DESDE 19/12: S/60
                </div>
              </div>
              <span className={`font-mono tabular-nums font-black ${priceSize} ${theme.date1Color} leading-none shrink-0`}>
                S/{state.actBothPrice}
              </span>
            </div>

            <div className="flex items-center justify-between gap-6 pt-0.5">
              <div className="text-left min-w-0 flex-1">
                <div className={`font-sans font-black uppercase ${rowTitleSize} text-white leading-none`}>ACT · UNA FECHA</div>
                <div className={`font-sans font-black uppercase tracking-wide text-zinc-200 ${noteSize} mt-2 leading-tight`}>
                  HASTA 18/12: S/27 · DESDE 19/12: S/35
                </div>
              </div>
              <span className={`font-mono tabular-nums font-black ${priceSize} text-white leading-none shrink-0`}>
                S/{state.actSinglePrice}
              </span>
            </div>
          </div>

          {/* Block 2: Yape / Plin + Manual Verification Rule */}
          <div className={`w-full max-w-[96%] bg-[#09090b]/92 border border-white/25 rounded-2xl ${isSquare ? 'px-6 py-4 gap-2' : 'px-8 py-5 gap-2.5'} flex flex-col shadow-2xl`}>
            <div className={`font-mono tabular-nums font-black uppercase tracking-[0.04em] text-amber-300 ${isStory ? 'text-[36px]' : isSquare ? 'text-[25px]' : 'text-[30px]'} leading-none`}>
              YAPE / PLIN: 904 265 831
            </div>
            <p className={`font-sans font-bold text-zinc-100 leading-snug ${isStory ? 'text-[25px]' : isSquare ? 'text-[18px]' : 'text-[21px]'}`}>
              Confirma importe y cupo por DM. El abono se verifica manualmente antes de confirmar el acceso.
            </p>
          </div>
        </div>

        {/* Bottom Direct Closing CTA + @BEARDLYREU Handle */}
        <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-2xl ${isStory ? 'px-7 py-3.5 gap-5' : isSquare ? 'px-5 py-2.5 gap-3.5' : 'px-6 py-3 gap-4'} inline-flex items-center justify-center flex-wrap mb-1`}>
          <span className={`font-sans font-black uppercase tracking-[0.04em] ${theme.dmColor} leading-none ${isStory ? 'text-[32px]' : isSquare ? 'text-[23px]' : 'text-[28px]'}`}>
            CONFIRMA POR DM ⬇️
          </span>
          <SocialHandleRow size={isStory ? 'md' : 'sm'} />
        </div>
      </div>
    </div>
  );
};

export default TarifasFlyer;
