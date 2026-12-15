import React from 'react';
import BackgroundLayer from './BackgroundLayer';
import SocialHandleRow from './SocialHandleRow';
import { getPosterTheme, DesignVariantId, LayoutVariantId, OverlayStyleId } from './themePalette';
import { getFlyerStatusLine, getPeruCampaignState, PeruCampaignState } from '../src/campaignData';
import xbannerDarkBg from '../src/assets/images/xbanner_dark_bg_1795693573179.jpg';

import LOGO_URL from '../src/assets/images/logo_beardly.png';

interface Props {
  bgImage?: string;
  secondaryBgImage?: string;
  blendMode?: 'screen' | 'color-dodge' | 'overlay' | 'soft-light' | 'difference' | 'multiply' | 'luminosity';
  blendOpacity?: number;
  isCensored?: boolean;
  overlayStyle?: OverlayStyleId;
  contactChannel?: 'WSP' | 'TELEGRAM';
  designVariant?: DesignVariantId;
  layoutMode?: LayoutVariantId;
  roleTarget?: 'ACTIVOS' | 'PASIVOS';
  peruState?: PeruCampaignState;
}

const XBannerFlyer: React.FC<Props> = ({
  bgImage = xbannerDarkBg,
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored = false,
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

  return (
    <div className="w-full h-full relative bg-[#050507] font-sans flex items-center justify-between px-16 py-7 overflow-hidden select-none gap-10">
      <BackgroundLayer
        bgImage={bgImage}
        secondaryBgImage={secondaryBgImage}
        blendMode={blendMode}
        blendOpacity={blendOpacity}
        isCensored={isCensored}
        overlayStyle={overlayStyle}
        designVariant={designVariant}
        hasSnowflakes={theme.hasSnowflakes}
        watermarkOpacity="opacity-5"
        layoutMode={layoutMode}
      />

      <div className="absolute inset-0 z-[5] bg-gradient-to-r from-black/82 via-black/52 to-black/84 pointer-events-none" />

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

      {/* Left Enormous Interlocking Hero */}
      <div className="relative z-20 flex flex-col justify-between h-full items-start text-left min-w-0 flex-1">
        <img
          src={LOGO_URL}
          alt="Beardly"
          style={{ filter: theme.logoGlowFilter }}
          className="w-[155px] relative z-10 object-contain"
          crossOrigin="anonymous"
        />

        <div className="my-auto flex flex-col items-start gap-2.5">
          <div className="flex items-center gap-4">
            <span className={`poster-vertical-up font-sans font-black text-[24px] leading-none tracking-[0.1em] uppercase ${theme.preventaColor} poster-stroke border-l-2 border-white/30 pl-2`}>
              EDICIÓN +18
            </span>
            <div className="flex items-baseline leading-[0.86]">
              <span className="font-poster font-extrabold mm-title-white text-[102px] tracking-[0.01em]">
                GANG
              </span>
              <span className={`font-poster font-extrabold ${theme.heroAccentClass} text-[102px]`}>
                x2
              </span>
            </div>
          </div>
          <div className="font-sans font-black mm-title-white text-[27px] tracking-[0.02em] uppercase leading-tight">
            {isCensored ? 'REU PRIVADA · PREVIA FIESTAS' : 'REU DULCERA · PREVIA FIESTAS · ⚪🟢🟣 RESERVA ANTES'}
          </div>
        </div>

        <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-xl px-4 py-2 inline-flex items-center gap-4 flex-wrap`}>
          <span className={`font-sans font-black text-[24px] tracking-[0.04em] uppercase ${theme.dmColor} leading-none`}>
            SEPARA AL DM ⬇️
          </span>
          <SocialHandleRow size="sm" />
        </div>
      </div>

      {/* Right Giant High-Contrast Dates & Urgency */}
      <div className="relative z-20 flex flex-col items-end justify-between h-full text-right shrink-0">
        <div />

        <div className="flex flex-col items-end leading-[0.98] my-auto gap-2">
          <div className={`font-sans font-black uppercase tracking-[0.01em] poster-stroke-lg ${theme.date1Color} text-[54px] whitespace-nowrap`}>
            SÁB 19 DIC · 11 PM
          </div>
          <div className="font-sans font-black uppercase tracking-[0.01em] mm-title-white text-[42px] whitespace-nowrap">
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
  );
};

export default XBannerFlyer;
