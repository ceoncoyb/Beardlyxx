import React from 'react';
import BackgroundLayer from './BackgroundLayer';
import SocialHandleRow from './SocialHandleRow';
import { getPosterTheme, DesignVariantId, LayoutVariantId, OverlayStyleId } from './themePalette';
import { CAMPAIGN_INFO, getPeruCampaignState, PeruCampaignState } from '../src/campaignData';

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

const OFFICIAL_WEB_SHORT = 'WEB.BEARDLY.WORKERS.DEV';

const FlyerInvitacionWsp: React.FC<Props> = ({
  bgImage,
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored = false,
  layoutSize = 'STORY',
  overlayStyle = 'DARK',
  designVariant = 1,
  layoutMode = 'EDITORIAL',
  peruState,
}) => {
  const theme = getPosterTheme(designVariant, overlayStyle);
  useStateOrFallback(peruState);
  const isMinimal = layoutMode === 'MINIMALISTA';
  const isTipo = layoutMode === 'TIPO';

  const isStory = layoutSize === 'STORY';
  const isSquare = layoutSize === 'SQUARE';
  const isTweet = layoutSize === 'TWEET';

  const safeAreaPadding = isStory
    ? 'py-14 px-20'
    : isTweet
      ? 'py-7 px-16'
      : isSquare
        ? 'py-10 px-14'
        : 'py-12 px-20';

  const logoWidth = isStory ? 'w-[180px]' : isTweet ? 'w-[140px]' : isSquare ? 'w-[138px]' : 'w-[160px]';
  const heroWordmarkSize = isTipo
    ? isStory ? 'text-[106px]' : isSquare ? 'text-[72px]' : 'text-[90px]'
    : isStory ? 'text-[96px]' : isSquare ? 'text-[66px]' : 'text-[82px]';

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
          hideSubstanceWatermark={true}
          watermarkOpacity="opacity-10"
          layoutMode={layoutMode}
        />

        <div className="absolute left-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
          <span className="poster-vertical-up font-sans font-black text-[22px] tracking-[0.12em] uppercase text-emerald-300 poster-stroke-sm">
            GRUPOS WHATSAPP +18
          </span>
        </div>
        <div className="absolute right-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
          <span className={`poster-vertical-down font-sans font-black text-[22px] tracking-[0.12em] uppercase ${theme.date1Color} opacity-95 poster-stroke-sm`}>
            LIMA NORTE · DISCRECIÓN
          </span>
        </div>

        <div className={`relative z-20 w-full h-full flex items-center justify-between ${safeAreaPadding} gap-8`}>
          <div className="flex flex-col justify-between h-full items-start text-left min-w-0 flex-1">
            <img
              src={LOGO_URL}
              alt="Beardly"
              style={{ filter: theme.logoGlowFilter }}
              className={`${logoWidth} relative z-10 object-contain`}
              crossOrigin="anonymous"
            />

            <div className="my-auto flex flex-col items-start gap-2">
              <span className="bg-emerald-500 text-slate-950 font-sans font-black text-[18px] uppercase tracking-[0.06em] px-3.5 py-1 rounded-lg">
                WHATSAPP OFICIAL · 2 GRUPOS
              </span>
              <div className="flex items-baseline gap-2 leading-[0.88]">
                <span className="font-poster font-extrabold mm-title-white text-[66px] tracking-[0.01em]">
                  ÚNETE A
                </span>
                <span className={`font-poster font-extrabold ${theme.heroAccentClass} text-[66px]`}>
                  WHATSAPP
                </span>
              </div>
              <div className="font-sans font-black text-amber-300 text-[22px] uppercase tracking-[0.04em] poster-stroke-sm">
                ELIGE TU GRUPO EN {OFFICIAL_WEB_SHORT}
              </div>
            </div>

            <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-xl px-4 py-2 inline-flex items-center gap-4 flex-wrap`}>
              <span className={`font-sans font-black text-[21px] uppercase tracking-[0.04em] ${theme.dmColor} leading-none`}>
                DM ⬇️
              </span>
              <SocialHandleRow size="sm" />
            </div>
          </div>

          <div className="flex flex-col gap-3 w-[610px] shrink-0">
            <div className={`${theme.surfaceFrameClass} bg-black/88 rounded-2xl px-6 py-4 text-left border-l-4 border-l-emerald-400`}>
              <div className="text-[15px] font-mono font-bold uppercase tracking-[0.08em] text-emerald-300">
                01 · COMUNIDAD GENERAL
              </div>
              <div className="font-sans font-black text-[26px] text-white uppercase leading-tight mt-0.5">
                {CAMPAIGN_INFO.whatsappGeneralName}
              </div>
              <div className="font-sans font-bold text-[16px] text-zinc-200 mt-1">
                Comunidad masculina +18 en Lima · Reus BBK, avisos y respeto.
              </div>
            </div>

            <div className={`${theme.surfaceFrameClass} bg-black/88 rounded-2xl px-6 py-4 text-left border-l-4 border-l-amber-400`}>
              <div className="text-[15px] font-mono font-bold uppercase tracking-[0.08em] text-amber-300">
                02 · EDICIÓN VIGENTE · 19–20 DIC
              </div>
              <div className="font-sans font-black text-[26px] text-white uppercase leading-tight mt-0.5">
                {CAMPAIGN_INFO.whatsappGangx2Name}
              </div>
              <div className="font-sans font-bold text-[16px] text-zinc-200 mt-1">
                Lima Norte · PAS agotado, quedan cupos ACT · Tarifas por DM.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative bg-zinc-950 font-sans flex items-center justify-center overflow-hidden select-none">
      <BackgroundLayer
        bgImage={bgImage}
        secondaryBgImage={secondaryBgImage}
        blendMode={blendMode}
        blendOpacity={blendOpacity}
        isCensored={isCensored}
        overlayStyle={overlayStyle}
        designVariant={designVariant}
        hasSnowflakes={theme.hasSnowflakes}
        hideSubstanceWatermark={true}
        watermarkOpacity="opacity-10"
        layoutMode={layoutMode}
      />

      {!isMinimal && (
        <>
          <div className={`hidden sm:flex absolute ${isSquare ? 'left-3' : 'left-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.12em] text-emerald-300 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              GRUPOS WHATSAPP +18
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>

          <div className={`hidden sm:flex absolute ${isSquare ? 'right-3' : 'right-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-down font-sans font-black uppercase tracking-[0.12em] text-white/90 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              LIMA NORTE · DISCRECIÓN
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
        </>
      )}

      <div className={`relative z-20 w-full h-full flex flex-col justify-between items-center text-center ${safeAreaPadding}`}>
        {/* 1. TOP BAR */}
        <div className="w-full flex flex-row items-start justify-between z-30 shrink-0 gap-6">
          <img
            src={LOGO_URL}
            alt="Beardly"
            style={{ filter: theme.logoGlowFilter }}
            className={`${logoWidth} relative z-10 object-contain`}
            crossOrigin="anonymous"
          />

          <div className="flex flex-col items-end text-right leading-none pt-2 shrink-0 gap-1">
            <span className={`font-sans font-black uppercase tracking-[0.05em] poster-stroke-sm text-emerald-300 ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              2 GRUPOS WHATSAPP
            </span>
            <span className={`font-sans font-black uppercase tracking-[0.04em] text-white/90 poster-stroke-sm ${isStory ? 'text-[24px]' : isSquare ? 'text-[17px]' : 'text-[20px]'}`}>
              +18 · RESPETO · DISCRECIÓN
            </span>
          </div>
        </div>

        {/* 2. CENTER: TWO WHATSAPP GROUPS + OFFICIAL WEB CTA */}
        <div className={`w-full z-30 my-auto flex flex-col items-center justify-center ${isStory ? 'gap-5' : isSquare ? 'gap-3' : 'gap-4'}`}>
          <div className="flex flex-col items-center leading-[0.88] gap-1">
            <span className={`font-sans font-black uppercase tracking-[0.08em] text-emerald-300 poster-stroke-sm ${isStory ? 'text-[28px]' : isSquare ? 'text-[19px]' : 'text-[23px]'}`}>
              CANALES OFICIALES WHATSAPP
            </span>
            <h1 className={`font-poster font-extrabold uppercase tracking-[0.01em] mm-title-white ${heroWordmarkSize}`}>
              ÚNETE <span className={theme.heroAccentClass}>AQUÍ</span>
            </h1>
          </div>

          {/* Group 1: General */}
          <div className={`w-full max-w-[96%] ${theme.surfaceFrameClass} bg-black/88 rounded-2xl border-l-[6px] border-l-emerald-400 ${isStory ? 'px-8 py-5' : isSquare ? 'px-5 py-3' : 'px-7 py-4'} text-left flex flex-col gap-1.5 shadow-2xl`}>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className={`font-mono font-bold uppercase tracking-[0.08em] text-emerald-300 ${isStory ? 'text-[20px]' : isSquare ? 'text-[14px]' : 'text-[17px]'}`}>
                GRUPO 01 · COMUNIDAD GENERAL
              </span>
              <span className={`bg-emerald-500 text-slate-950 font-sans font-black uppercase rounded-md px-2.5 py-0.5 ${isStory ? 'text-[17px]' : isSquare ? 'text-[13px]' : 'text-[15px]'}`}>
                REUS BBK &amp; AVISOS
              </span>
            </div>
            <div className={`font-sans font-black uppercase text-white leading-tight ${isStory ? 'text-[38px]' : isSquare ? 'text-[25px]' : 'text-[31px]'}`}>
              {CAMPAIGN_INFO.whatsappGeneralName}
            </div>
            <p className={`font-sans font-bold text-zinc-200 leading-snug ${isStory ? 'text-[23px]' : isSquare ? 'text-[16px]' : 'text-[19px]'}`}>
              Comunidad masculina +18 en Lima. Barba, vello, actitud y estilos diversos. Respeto, consentimiento y discreción.
            </p>
          </div>

          {/* Group 2: GANGx2 Informes */}
          <div className={`w-full max-w-[96%] ${theme.surfaceFrameClass} bg-black/88 rounded-2xl border-l-[6px] border-l-amber-400 ${isStory ? 'px-8 py-5' : isSquare ? 'px-5 py-3' : 'px-7 py-4'} text-left flex flex-col gap-1.5 shadow-2xl`}>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className={`font-mono font-bold uppercase tracking-[0.08em] text-amber-300 ${isStory ? 'text-[20px]' : isSquare ? 'text-[14px]' : 'text-[17px]'}`}>
                GRUPO 02 · EDICIÓN 19–20 DIC
              </span>
              <span className={`bg-red-950/90 border border-red-400/70 text-red-200 font-sans font-black uppercase rounded-md px-2.5 py-0.5 ${isStory ? 'text-[17px]' : isSquare ? 'text-[13px]' : 'text-[15px]'}`}>
                PAS AGOTADO · CUPOS ACT
              </span>
            </div>
            <div className={`font-sans font-black uppercase text-white leading-tight ${isStory ? 'text-[38px]' : isSquare ? 'text-[25px]' : 'text-[31px]'}`}>
              {CAMPAIGN_INFO.whatsappGangx2Name}
            </div>
            <p className={`font-sans font-bold text-zinc-200 leading-snug ${isStory ? 'text-[23px]' : isSquare ? 'text-[16px]' : 'text-[19px]'}`}>
              GANGx2 · Sáb 19 (11 PM) &amp; Dom 20 (4 PM) · Lima Norte. Quedan cupos ACT · Tarifas y acceso por DM.
            </p>
          </div>

          {/* Official Web Destination CTA */}
          <div className={`w-full max-w-[96%] bg-emerald-500 text-slate-950 rounded-2xl ${isStory ? 'px-7 py-4' : isSquare ? 'px-5 py-2.5' : 'px-6 py-3'} shadow-2xl flex flex-col items-center gap-0.5`}>
            <span className={`font-sans font-black uppercase tracking-[0.06em] leading-none ${isStory ? 'text-[22px]' : isSquare ? 'text-[15px]' : 'text-[18px]'}`}>
              ELIGE TU GRUPO E INGRESA EN LA WEB OFICIAL
            </span>
            <span className={`font-mono font-black tracking-[0.03em] leading-tight ${isStory ? 'text-[34px]' : isSquare ? 'text-[23px]' : 'text-[28px]'}`}>
              {OFFICIAL_WEB_SHORT}
            </span>
          </div>
        </div>

        {/* 3. BOTTOM BAR */}
        <div className={`w-full z-30 flex flex-col items-center justify-end shrink-0 pb-1 text-center ${isStory ? 'gap-2.5' : 'gap-2'}`}>
          <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-2xl ${isStory ? 'px-7 py-3.5 gap-5' : isSquare ? 'px-5 py-2.5 gap-3.5' : 'px-6 py-3 gap-4'} inline-flex items-center justify-center flex-wrap`}>
            <span className={`font-sans font-black uppercase tracking-[0.04em] ${theme.dmColor} leading-none ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              TARIFAS Y ACCESO POR DM ⬇️
            </span>
            <SocialHandleRow size={isStory ? 'md' : 'sm'} />
          </div>
        </div>
      </div>
    </div>
  );
};

function useStateOrFallback(peruState?: PeruCampaignState) {
  return peruState ?? getPeruCampaignState();
}

export default FlyerInvitacionWsp;
