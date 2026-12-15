import React from 'react';
import BackgroundLayer from './BackgroundLayer';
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

const TELEGRAM_GROUP_NAME = 'BEARDLY | GANGx2 +18';
const TELEGRAM_GROUP_SHORT = 't.me/beardlyreugr';
const TELEGRAM_USER_HANDLE = CAMPAIGN_INFO.telegramHandle; // '@beardlyxxx'

const FlyerInvitacionTelegram: React.FC<Props> = ({
  bgImage,
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored = false,
  layoutSize = 'STORY',
  overlayStyle = 'DARK',
  designVariant = 2,
  layoutMode = 'EDITORIAL',
  peruState,
}) => {
  const theme = getPosterTheme(designVariant, overlayStyle);
  const _state = peruState ?? getPeruCampaignState();
  void _state;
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
  const groupTitleSize = isTipo
    ? isStory ? 'text-[86px]' : isSquare ? 'text-[58px]' : 'text-[72px]'
    : isStory ? 'text-[78px]' : isSquare ? 'text-[54px]' : 'text-[66px]';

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
          <span className="poster-vertical-up font-sans font-black text-[22px] tracking-[0.12em] uppercase text-sky-300 poster-stroke-sm">
            CANAL TELEGRAM +18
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
              className={`${logoWidth} object-contain`}
              crossOrigin="anonymous"
            />

            <div className="my-auto flex flex-col items-start gap-2">
              <span className="bg-sky-500 text-slate-950 font-sans font-black text-[18px] uppercase tracking-[0.06em] px-3.5 py-1 rounded-lg">
                GRUPO OFICIAL TELEGRAM
              </span>
              <h1 className="font-poster font-extrabold uppercase tracking-[0.01em] mm-title-white text-[54px] leading-[0.92]">
                {TELEGRAM_GROUP_NAME}
              </h1>
              <div className="flex items-center gap-2.5 flex-wrap mt-1">
                <span className="bg-red-950/90 border border-red-400/70 text-red-200 font-sans font-black text-[17px] uppercase px-3 py-1 rounded-lg">
                  PAS AGOTADO
                </span>
                <span className="bg-emerald-500 text-slate-950 font-sans font-black text-[17px] uppercase px-3 py-1 rounded-lg">
                  QUEDAN CUPOS ACT
                </span>
              </div>
            </div>

            <div className="font-sans font-black text-[19px] uppercase tracking-[0.04em] text-zinc-200 poster-stroke-sm">
              19–20 DIC · LIMA NORTE · +18 · RESPETO · DISCRECIÓN
            </div>
          </div>

          <div className="flex flex-col gap-3 w-[560px] shrink-0">
            <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-2xl px-6 py-4 text-left border-l-4 border-l-sky-400`}>
              <span className="font-mono font-bold text-[15px] uppercase tracking-[0.08em] text-sky-300 block">
                01 · ENLACE DEL GRUPO TELEGRAM
              </span>
              <span className="font-mono font-black text-[34px] text-white tracking-[0.02em] block mt-1">
                {TELEGRAM_GROUP_SHORT}
              </span>
            </div>

            <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-2xl px-6 py-4 text-left border-l-4 border-l-amber-400`}>
              <span className="font-mono font-bold text-[15px] uppercase tracking-[0.08em] text-amber-300 block">
                02 · USUARIO TELEGRAM (INFO DIRECTA)
              </span>
              <span className="font-mono font-black text-[34px] text-amber-300 tracking-[0.02em] block mt-1">
                {TELEGRAM_USER_HANDLE}
              </span>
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
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.12em] text-sky-300 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              CANAL TELEGRAM +18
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
        {/* Top Header */}
        <div className="flex justify-between items-start w-full gap-6 shrink-0">
          <img
            src={LOGO_URL}
            alt="Beardly"
            style={{ filter: theme.logoGlowFilter }}
            className={`${logoWidth} relative z-10 object-contain`}
            crossOrigin="anonymous"
          />

          <div className="flex flex-col items-end text-right leading-none pt-2 shrink-0 gap-1">
            <span className={`font-sans font-black uppercase tracking-[0.06em] poster-stroke-sm text-sky-300 ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              TELEGRAM +18
            </span>
            <span className={`font-sans font-black uppercase tracking-[0.04em] text-white/90 poster-stroke-sm ${isStory ? 'text-[24px]' : isSquare ? 'text-[17px]' : 'text-[20px]'}`}>
              19–20 DIC · LIMA NORTE
            </span>
          </div>
        </div>

        {/* Center Telegram Invitation Block */}
        <div className={`my-auto flex flex-col items-center w-full ${isStory ? 'gap-5' : isSquare ? 'gap-3' : 'gap-4'}`}>
          <div className="flex flex-col items-center gap-1.5">
            <span className={`bg-sky-500 text-slate-950 font-sans font-black uppercase tracking-[0.06em] rounded-lg px-4 py-1 ${isStory ? 'text-[22px]' : isSquare ? 'text-[16px]' : 'text-[19px]'}`}>
              GRUPO OFICIAL TELEGRAM
            </span>
            <h1 className={`font-poster font-extrabold uppercase tracking-[0.01em] mm-title-white ${groupTitleSize} leading-[0.94] max-w-[96%]`}>
              {TELEGRAM_GROUP_NAME}
            </h1>
          </div>

          <div className="flex items-center justify-center flex-wrap gap-3">
            <span className={`bg-red-950/90 border border-red-400/70 text-red-200 font-sans font-black uppercase tracking-[0.05em] rounded-xl px-4 py-1.5 ${isStory ? 'text-[24px]' : isSquare ? 'text-[17px]' : 'text-[20px]'}`}>
              PAS AGOTADO
            </span>
            <span className={`bg-emerald-500 text-slate-950 font-sans font-black uppercase tracking-[0.05em] rounded-xl px-4 py-1.5 ${isStory ? 'text-[24px]' : isSquare ? 'text-[17px]' : 'text-[20px]'}`}>
              QUEDAN CUPOS ACT
            </span>
          </div>

          {/* Differentiated Card 1: Telegram Group Link */}
          <div className={`w-full max-w-[94%] ${theme.surfaceFrameClass} bg-black/90 rounded-2xl border-l-[6px] border-l-sky-400 ${isStory ? 'px-8 py-5' : isSquare ? 'px-5 py-3' : 'px-7 py-4'} flex flex-col items-center gap-1.5 shadow-2xl`}>
            <span className={`font-mono font-bold uppercase tracking-[0.08em] text-sky-300 ${isStory ? 'text-[21px]' : isSquare ? 'text-[15px]' : 'text-[18px]'}`}>
              ENLACE DEL GRUPO TELEGRAM
            </span>
            <span className={`font-mono font-black tracking-[0.02em] text-white leading-none ${isStory ? 'text-[46px]' : isSquare ? 'text-[31px]' : 'text-[38px]'}`}>
              {TELEGRAM_GROUP_SHORT}
            </span>
            <span className={`font-sans font-bold text-zinc-300 ${isStory ? 'text-[20px]' : isSquare ? 'text-[14px]' : 'text-[17px]'}`}>
              Únete al canal y entérate de avisos GANGx2
            </span>
          </div>

          {/* Differentiated Card 2: Direct Telegram User */}
          <div className={`w-full max-w-[94%] ${theme.surfaceFrameClass} bg-black/90 rounded-2xl border-l-[6px] border-l-amber-400 ${isStory ? 'px-8 py-5' : isSquare ? 'px-5 py-3' : 'px-7 py-4'} flex flex-col items-center gap-1.5 shadow-2xl`}>
            <span className={`font-mono font-bold uppercase tracking-[0.08em] text-amber-300 ${isStory ? 'text-[21px]' : isSquare ? 'text-[15px]' : 'text-[18px]'}`}>
              USUARIO TELEGRAM (INFO Y ACCESO DIRECTO)
            </span>
            <span className={`font-mono font-black tracking-[0.02em] text-amber-300 leading-none ${isStory ? 'text-[48px]' : isSquare ? 'text-[33px]' : 'text-[40px]'}`}>
              {TELEGRAM_USER_HANDLE}
            </span>
            <span className={`font-sans font-bold text-zinc-300 ${isStory ? 'text-[20px]' : isSquare ? 'text-[14px]' : 'text-[17px]'}`}>
              Escribe directo al usuario para informes y cupos ACT
            </span>
          </div>
        </div>

        {/* Bottom Essential Info */}
        <div className={`w-full flex flex-col items-center shrink-0 pb-1 text-center ${isStory ? 'gap-2' : 'gap-1.5'}`}>
          <div className={`font-sans font-black uppercase tracking-[0.03em] ${theme.date1Color} poster-stroke-sm ${isStory ? 'text-[32px]' : isSquare ? 'text-[22px]' : 'text-[27px]'}`}>
            SÁB 19 DIC · 11 PM &nbsp;|&nbsp; DOM 20 DIC · 4 PM
          </div>
          <div className={`font-sans font-black uppercase tracking-[0.06em] text-zinc-100 poster-stroke-sm leading-snug max-w-[96%] ${isStory ? 'text-[23px]' : isSquare ? 'text-[16px]' : 'text-[19px]'}`}>
            +18 · RESPETO · DISCRECIÓN · LIMA NORTE
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlyerInvitacionTelegram;
