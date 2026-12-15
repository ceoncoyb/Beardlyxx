import React from 'react';
import BackgroundLayer from './BackgroundLayer';
import SocialHandleRow from './SocialHandleRow';
import { getPosterTheme, DesignVariantId, LayoutVariantId, OverlayStyleId } from './themePalette';
import { getFlyerStatusLine, getPeruCampaignState, PeruCampaignState } from '../src/campaignData';
import LOGO_URL from '../src/assets/images/logo_beardly.png';
import defaultCountdownBg from '../src/assets/images/ibb/01_photo1.jpg';

export type CountdownVariant = '4D' | '3D' | '2D' | '1D' | '8H' | '4H' | '1H' | 'CLOSED' | 'REPROGRAMADO';
export type CountdownDesignVariant = DesignVariantId;

interface Props {
  variant?: CountdownVariant;
  designVariant?: CountdownDesignVariant;
  layoutMode?: LayoutVariantId;
  bgImage?: string;
  secondaryBgImage?: string;
  blendMode?: 'screen' | 'color-dodge' | 'overlay' | 'soft-light' | 'difference' | 'multiply' | 'luminosity';
  blendOpacity?: number;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE' | 'TWEET';
  overlayStyle?: OverlayStyleId;
  customData?: { prefix: string; num: string; unit: string; subUnitLabel?: string };
  roleTarget?: 'ACTIVOS' | 'PASIVOS';
  peruState?: PeruCampaignState;
}

const CountdownFlyer: React.FC<Props> = ({
  variant = '1D',
  designVariant = 1,
  layoutMode = 'EDITORIAL',
  bgImage = defaultCountdownBg,
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored = false,
  layoutSize = 'FEED',
  overlayStyle = 'DARK',
  customData,
  roleTarget = 'ACTIVOS',
  peruState,
}) => {
  const theme = getPosterTheme(designVariant, overlayStyle);
  const state = peruState ?? getPeruCampaignState();
  const statusLine = getFlyerStatusLine(roleTarget, state, false);

  const isStory = layoutSize === 'STORY';
  const isSquare = layoutSize === 'SQUARE';
  const isTweet = layoutSize === 'TWEET';
  const isMinimal = layoutMode === 'MINIMALISTA';
  const isTipo = layoutMode === 'TIPO';

  const containerPadding = isStory ? 'py-14 px-20' : isTweet ? 'py-7 px-16' : isSquare ? 'py-10 px-14' : 'py-12 px-20';
  const logoWidth = isStory ? 'w-[180px]' : isTweet ? 'w-[140px]' : isSquare ? 'w-[138px]' : 'w-[160px]';

  const numberFontSize = isTipo
    ? isStory ? 'text-[204px]' : isSquare ? 'text-[134px]' : 'text-[170px]'
    : isStory ? 'text-[178px]' : isSquare ? 'text-[116px]' : 'text-[148px]';
  const unitSize = isStory ? 'text-[46px]' : isSquare ? 'text-[31px]' : 'text-[38px]';
  const vertLockupSize = isStory ? 'text-[32px]' : isSquare ? 'text-[23px]' : 'text-[28px]';
  const wordmarkSize = isStory ? 'text-[96px]' : isSquare ? 'text-[66px]' : 'text-[82px]';
  const subtitleSize = isStory ? 'text-[33px]' : isSquare ? 'text-[22px]' : 'text-[27px]';
  const datePrimarySize = isStory ? 'text-[54px]' : isSquare ? 'text-[38px]' : 'text-[46px]';
  const dateSecondarySize = isStory ? 'text-[42px]' : isSquare ? 'text-[30px]' : 'text-[36px]';

  const getCountdownData = () => {
    if (customData) return customData;
    switch (variant) {
      case '4D':
        return { prefix: 'FALTAN', num: '4', unit: 'DÍAS', subUnitLabel: 'PARA GANGx2' };
      case '3D':
        return { prefix: 'FALTAN', num: '3', unit: 'DÍAS', subUnitLabel: 'PARA GANGx2' };
      case '2D':
        return { prefix: 'FALTAN', num: '2', unit: 'DÍAS', subUnitLabel: 'PARA GANGx2' };
      case '1D':
        return { prefix: 'FALTA', num: '1', unit: 'DÍA', subUnitLabel: 'PARA GANGx2' };
      case '8H':
        return { prefix: 'FALTAN', num: '8', unit: 'HORAS', subUnitLabel: 'PARA GANGx2' };
      case '4H':
        return { prefix: 'FALTAN', num: '4', unit: 'HORAS', subUnitLabel: 'PARA GANGx2' };
      case '1H':
        return { prefix: 'FALTA', num: '1', unit: 'HORA', subUnitLabel: 'PARA GANGx2' };
      case 'CLOSED':
        return { prefix: 'HOY', num: 'HOY', unit: '11 PM', subUnitLabel: 'GANGx2 EN VIVO' };
      default:
        return { prefix: 'FALTAN', num: '2', unit: 'DÍAS', subUnitLabel: 'PARA GANGx2' };
    }
  };

  const cd = getCountdownData();
  const unitDisplay = cd.subUnitLabel ? `${cd.unit} · ${cd.subUnitLabel}` : cd.unit;

  if (isTweet) {
    return (
      <div className="w-full h-full relative overflow-hidden bg-zinc-950 font-sans flex items-center justify-between select-none">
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
                LIMA NORTE · SECRETO
              </span>
            </div>
            <div className="absolute right-3.5 inset-y-4 z-20 flex items-center pointer-events-none">
              <span className={`poster-vertical-down font-sans font-black text-[22px] tracking-[0.12em] uppercase ${theme.date1Color} opacity-95 poster-stroke-sm`}>
                PREVIA FIESTAS
              </span>
            </div>
          </>
        )}

        <div className={`relative z-20 w-full h-full flex items-center justify-between ${containerPadding} gap-10`}>
          <div className="flex flex-col justify-between h-full items-start text-left min-w-0 flex-1">
            <img
              src={LOGO_URL}
              alt="Beardly"
              style={{ filter: theme.logoGlowFilter }}
              className={`${logoWidth} relative z-10 object-contain`}
              crossOrigin="anonymous"
            />

            <div className="my-auto flex items-center gap-4">
              <span className="poster-vertical-up font-sans font-black text-[28px] tracking-[0.1em] uppercase text-zinc-100 poster-stroke-sm border-l-2 border-white/30 pl-2">
                {cd.prefix}
              </span>
              <span className={`font-poster font-extrabold tabular-nums ${theme.heroAccentClass} text-[142px] leading-[0.8]`}>
                {cd.num}
              </span>
              <span className="font-sans font-black mm-title-white text-[42px] tracking-[0.02em] uppercase leading-none">
                {unitDisplay}
              </span>
            </div>

            <div className={`${isMinimal ? 'bg-black/80 border border-white/25' : `${theme.surfaceFrameClass} bg-black/90`} rounded-xl px-4 py-2 inline-flex items-center gap-4 flex-wrap`}>
              <span className={`font-sans font-black text-[24px] uppercase tracking-[0.04em] ${theme.dmColor} leading-none`}>
                SEPARA AL DM ⬇️
              </span>
              <SocialHandleRow size="sm" />
            </div>
          </div>

          <div className="flex flex-col items-end justify-between h-full text-right shrink-0">
            <div />

            <div className="flex flex-col items-end leading-[0.98] my-auto gap-2">
              <div className="font-poster font-extrabold mm-title-white text-[58px] leading-none">
                GANG<span className={theme.heroAccentClass}>x2</span>
              </div>
              <div className={`font-sans font-black uppercase tracking-[0.01em] poster-stroke-lg ${theme.date1Color} text-[46px] whitespace-nowrap mt-1`}>
                SÁB 19 DIC · 11 PM
              </div>
              <div className="font-sans font-black uppercase tracking-[0.01em] mm-title-white text-[37px] whitespace-nowrap">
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
    <div className="w-full h-full relative overflow-hidden bg-zinc-950 font-sans flex items-center justify-center text-center select-none">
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
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.12em] text-white/90 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              LIMA NORTE · SECRETO
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
          <div className={`hidden sm:flex absolute ${isSquare ? 'right-3' : 'right-4'} inset-y-14 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-down font-sans font-black uppercase tracking-[0.12em] ${theme.date1Color} opacity-95 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              PREVIA NAVIDAD & AÑO NUEVO
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
        </>
      )}

      <div className={`relative z-20 w-full h-full flex flex-col justify-between items-center text-center ${containerPadding}`}>
        <div className="w-full flex flex-row items-start justify-between z-30 shrink-0 gap-6">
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

        <div className={`flex flex-col items-center my-auto w-full z-30 shrink-0 ${isStory ? 'gap-4' : isSquare ? 'gap-2.5' : 'gap-3'}`}>
          <div className="flex items-center justify-center gap-4">
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.1em] text-zinc-100 poster-stroke border-l-2 border-white/30 pl-2 leading-none ${vertLockupSize}`}>
              {cd.prefix}
            </span>
            <div className={`font-poster font-extrabold tabular-nums leading-[0.78] tracking-tight ${theme.heroAccentClass} ${numberFontSize}`}>
              {cd.num}
            </div>
          </div>

          <div className={`font-sans font-black mm-title-white tracking-[0.02em] uppercase ${unitSize} leading-none max-w-[96%]`}>
            {unitDisplay}
          </div>

          <div className="flex items-center justify-center gap-4 mt-1">
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.1em] ${theme.preventaColor} poster-stroke border-l-2 border-white/30 pl-2 leading-none ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              EDICIÓN +18
            </span>
            <div className="flex items-baseline justify-center leading-[0.82]">
              <span className={`font-poster font-extrabold mm-title-white ${wordmarkSize} tracking-[0.01em]`}>
                GANG
              </span>
              <span className={`font-poster font-extrabold ${theme.heroAccentClass} ${wordmarkSize} tracking-[0.01em]`}>
                x2
              </span>
            </div>
          </div>

          <div className={`font-sans font-black mm-title-white uppercase tracking-[0.025em] ${subtitleSize} leading-tight max-w-[95%]`}>
            {isCensored ? 'REU PRIVADA · PREVIA FIESTAS' : 'REU DULCERA · PREVIA FIESTAS'}
          </div>

          {!isCensored && (
            <div className={`font-sans font-black uppercase tracking-[0.03em] text-zinc-100 poster-stroke-sm ${isStory ? 'text-[28px]' : isSquare ? 'text-[20px]' : 'text-[23px]'} leading-none`}>
              ⚪ 🟢 🟣 DULCES · RESERVA ANTES
            </div>
          )}

          <div className="w-full flex flex-col items-center leading-[0.98] mt-1 gap-1.5">
            <div className={`font-sans font-black uppercase tracking-[0.01em] poster-stroke-lg ${theme.date1Color} ${datePrimarySize}`}>
              SÁB 19 DIC · 11 PM
            </div>
            <div className={`font-sans font-black uppercase tracking-[0.01em] mm-title-white ${dateSecondarySize}`}>
              DOM 20 DIC · 4 PM
            </div>
          </div>
        </div>

        <div className={`w-full z-30 flex flex-col items-center justify-end shrink-0 pb-1 ${isStory ? 'gap-3' : 'gap-2'}`}>
          {statusLine && (
            <div className={`font-sans font-black uppercase tracking-[0.04em] ${isStory ? 'text-[33px]' : isSquare ? 'text-[23px]' : 'text-[28px]'} poster-stroke ${theme.preventaColor} leading-tight max-w-[96%]`}>
              {statusLine}
            </div>
          )}

          <div className={`${isMinimal ? 'bg-black/80 border border-white/25' : `${theme.surfaceFrameClass} bg-black/90`} rounded-2xl ${isStory ? 'px-7 py-3.5 gap-5' : isSquare ? 'px-5 py-2.5 gap-3.5' : 'px-6 py-3 gap-4'} inline-flex items-center justify-center flex-wrap`}>
            <span className={`font-sans font-black uppercase tracking-[0.04em] ${theme.dmColor} leading-none ${isStory ? 'text-[32px]' : isSquare ? 'text-[23px]' : 'text-[28px]'}`}>
              SEPARA TU CUPO AL DM ⬇️
            </span>
            <SocialHandleRow size={isStory ? 'md' : 'sm'} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountdownFlyer;
