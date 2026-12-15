import React from 'react';
import BackgroundLayer from './BackgroundLayer';
import SocialHandleRow from './SocialHandleRow';
import { getPosterTheme, DesignVariantId, LayoutVariantId, OverlayStyleId } from './themePalette';
import { getFlyerStatusLine, getPeruCampaignState, PeruCampaignState } from '../src/campaignData';
import guestDaimahotImg from '../src/assets/images/guest_daimahot.png';
import guestDaimahotAltImg from '../src/assets/images/guest_daimahot_alt.png';
import guestOsoActivoImg from '../src/assets/images/guest_oso_activo.png';
import LOGO_URL from '../src/assets/images/logo_beardly.png';

export type FlyerDesignVariant = DesignVariantId;
export type GuestPhotoVariant = 'CLASSIC' | 'ALT' | 'OSO_ACTIVO' | 'DUAL';

interface Props {
  bgImage: string;
  secondaryBgImage?: string;
  blendMode?: 'screen' | 'color-dodge' | 'overlay' | 'soft-light' | 'difference' | 'multiply' | 'luminosity';
  blendOpacity?: number;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'TWEET' | 'SQUARE';
  overlayStyle?: OverlayStyleId;
  contactChannel?: 'WSP' | 'TELEGRAM';
  variantStyle?: FlyerDesignVariant;
  designVariant?: FlyerDesignVariant;
  layoutMode?: LayoutVariantId;
  roleTarget?: 'ACTIVOS' | 'PASIVOS';
  peruState?: PeruCampaignState;
  guestVariant?: GuestPhotoVariant;
}

/* Smooth 4-edge gradient feathering so @Oso__Activo blends seamlessly into the scene with zero rectangular edge */
const OSO_LEFT_BLEED_MASK: React.CSSProperties = {
  maskImage:
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.42) 10%, #000 24%, #000 72%, rgba(0,0,0,0.52) 89%, transparent 100%), linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 10%, #000 24%, #000 72%, rgba(0,0,0,0.48) 88%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.42) 10%, #000 24%, #000 72%, rgba(0,0,0,0.52) 89%, transparent 100%), linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 10%, #000 24%, #000 72%, rgba(0,0,0,0.48) 88%, transparent 100%)',
  maskComposite: 'intersect',
  WebkitMaskComposite: 'source-in',
  filter: 'brightness(0.88) contrast(1.08) saturate(0.98) drop-shadow(0 18px 34px rgba(0,0,0,0.9))',
};

const DAIMA_FEATHER_MASK: React.CSSProperties = {
  maskImage:
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 9%, #000 20%, #000 76%, rgba(0,0,0,0.55) 91%, transparent 100%), linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 10%, #000 22%, #000 84%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 9%, #000 20%, #000 76%, rgba(0,0,0,0.55) 91%, transparent 100%), linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 10%, #000 22%, #000 84%, transparent 100%)',
  maskComposite: 'intersect',
  WebkitMaskComposite: 'source-in',
  filter: 'brightness(0.90) contrast(1.06) saturate(0.95) drop-shadow(0 16px 32px rgba(0,0,0,0.88))',
};

const FlyerPrincipal: React.FC<Props> = ({
  bgImage,
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored = false,
  layoutSize = 'FEED',
  overlayStyle = "DARK",
  variantStyle,
  designVariant,
  layoutMode = 'EDITORIAL',
  roleTarget = 'ACTIVOS',
  peruState,
  guestVariant = 'DUAL',
}) => {
  const activeVariant: DesignVariantId = variantStyle ?? designVariant ?? 1;
  const theme = getPosterTheme(activeVariant, overlayStyle);
  const state = peruState ?? getPeruCampaignState();
  const statusLine = getFlyerStatusLine(roleTarget, state, false);
  const isMinimal = layoutMode === 'MINIMALISTA';
  const isTipo = layoutMode === 'TIPO';

  const isStory = layoutSize === 'STORY';
  const isSquare = layoutSize === 'SQUARE';
  const isTweet = layoutSize === 'TWEET';
  const isAltGuest = guestVariant === 'ALT';
  const isOsoActivo = guestVariant === 'OSO_ACTIVO';
  const isDualGuest = guestVariant === 'DUAL';
  const showGuestPhoto = !isCensored;
  const activeGuestImg = isOsoActivo
    ? guestOsoActivoImg
    : isAltGuest
      ? guestDaimahotAltImg
      : guestDaimahotImg;
  const activeGuestKicker = isOsoActivo ? 'ACT DOTADO APELERO' : 'INVITADO';
  const activeGuestHandle = isOsoActivo ? '@Oso__Activo' : '@daimahot';

  const containerPadding = isStory
    ? 'py-14 px-20'
    : isTweet
      ? 'py-7 px-16'
      : isSquare
        ? 'py-10 px-14'
        : 'py-12 px-20';

  const logoWidth = isStory ? 'w-[220px]' : isTweet ? 'w-[165px]' : isSquare ? 'w-[165px]' : 'w-[195px]';
  const heroWordmarkSize = isTipo
    ? isStory ? 'text-[168px]' : isSquare ? 'text-[106px]' : 'text-[134px]'
    : isStory ? 'text-[148px]' : isSquare ? 'text-[92px]' : 'text-[118px]';

  /* Reduced @Oso__Activo scale so he integrates organically into the composition */
  const guestCutoutHeight = isOsoActivo
    ? isStory ? 'h-[820px]' : isSquare ? 'h-[490px]' : 'h-[620px]'
    : isAltGuest
      ? isStory ? 'h-[1120px]' : isSquare ? 'h-[650px]' : 'h-[820px]'
      : isStory ? 'h-[980px]' : isSquare ? 'h-[560px]' : 'h-[720px]';

  const guestPositionClass = isAltGuest
    ? isStory ? '-right-6 bottom-6' : isSquare ? '-right-4 bottom-4' : '-right-5 bottom-6'
    : isOsoActivo
      ? isStory ? '-left-[65px] bottom-2' : isSquare ? '-left-[40px] bottom-0' : '-left-[55px] bottom-1'
      : isStory ? 'right-0 bottom-8' : isSquare ? 'right-0 bottom-6' : 'right-0 bottom-8';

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
          designVariant={activeVariant}
          hasSnowflakes={theme.hasSnowflakes}
          watermarkOpacity="opacity-10"
          featuredBg={showGuestPhoto}
          layoutMode={layoutMode}
        />

        {/* Specific Non-Duplicated Vertical Edge Data */}
        <div className="absolute left-3.5 inset-y-4 z-[46] flex items-center pointer-events-none">
          <span className="poster-vertical-up font-sans font-black text-[22px] tracking-[0.14em] uppercase text-white/85 poster-stroke-sm">
            LIMA NORTE · UBICACIÓN RESERVADA
          </span>
        </div>
        <div className="absolute right-3.5 inset-y-4 z-[46] flex items-center pointer-events-none">
          <span className={`poster-vertical-down font-sans font-black text-[22px] tracking-[0.14em] uppercase ${theme.date1Color} opacity-95 poster-stroke-sm`}>
            ENCUENTRO PRIVADO +18
          </span>
        </div>

        {showGuestPhoto && isDualGuest && (
          <>
            <div className="absolute -left-[40px] bottom-0 z-[15] pointer-events-none flex items-end justify-start opacity-[0.86]">
              <img
                src={guestOsoActivoImg}
                alt="Invitado Act dotado apelero @Oso__Activo"
                style={OSO_LEFT_BLEED_MASK}
                className="h-[395px] w-auto object-contain object-bottom"
              />
            </div>
            <div className="absolute -right-[45px] bottom-0 z-[14] pointer-events-none flex items-end justify-end opacity-[0.84]">
              <img
                src={guestDaimahotAltImg}
                alt="Invitado Especial @daimahot"
                style={DAIMA_FEATHER_MASK}
                className="h-[465px] w-auto object-contain object-bottom"
              />
            </div>
          </>
        )}

        {showGuestPhoto && !isDualGuest && (
          <div
            className={`absolute ${
              isOsoActivo ? '-left-[40px] bottom-0' : isAltGuest ? 'right-[370px] bottom-0' : 'right-[420px] bottom-0'
            } z-[15] pointer-events-none flex items-end justify-center opacity-[0.86]`}
          >
            <img
              src={activeGuestImg}
              alt={`${activeGuestKicker} ${activeGuestHandle}`}
              style={isOsoActivo ? OSO_LEFT_BLEED_MASK : DAIMA_FEATHER_MASK}
              className={`${isAltGuest ? 'h-[470px]' : isOsoActivo ? 'h-[395px]' : 'h-[450px]'} w-auto object-contain object-bottom`}
            />
          </div>
        )}

        {showGuestPhoto && isDualGuest && (
          <>
            <div className="absolute left-4 top-[72px] z-[48] pointer-events-none">
              <div className={`${theme.surfaceFrameClass} bg-black/92 px-4 py-2 rounded-xl inline-flex flex-col items-start text-left gap-0.5 shadow-[0_10px_28px_rgba(0,0,0,0.98)]`}>
                <span className="font-sans font-extrabold text-[17px] uppercase tracking-[0.06em] text-zinc-200 leading-none">
                  ACT DOTADO
                </span>
                <span className={`font-sans font-black tracking-[0.02em] leading-tight ${theme.date1Color} text-[23px]`}>
                  @Oso__Activo
                </span>
              </div>
            </div>

            <div className="absolute right-6 top-[185px] z-[48] pointer-events-none">
              <div className={`${theme.surfaceFrameClass} bg-black/92 px-4 py-2 rounded-xl inline-flex flex-col items-center text-center gap-0.5 shadow-[0_10px_28px_rgba(0,0,0,0.98)]`}>
                <span className="font-sans font-extrabold text-[17px] uppercase tracking-[0.06em] text-zinc-200 leading-none">
                  INVITADO
                </span>
                <span className={`font-sans font-black tracking-[0.02em] leading-tight ${theme.date1Color} text-[23px]`}>
                  @daimahot
                </span>
              </div>
            </div>
          </>
        )}

        <div
          className={`relative z-[45] w-full h-full flex items-center justify-between ${
            showGuestPhoto && isDualGuest
              ? 'py-7 pl-[200px] pr-[235px]'
              : showGuestPhoto && isOsoActivo
                ? 'py-7 pl-[185px] pr-[210px]'
                : containerPadding
          } gap-8`}
        >
          <div className="flex flex-col justify-between h-full items-start text-left max-w-[580px]">
            <img
              src={LOGO_URL}
              alt="Beardly"
              style={{ filter: theme.logoGlowFilter }}
              className={`${logoWidth} relative z-10 object-contain`}
            />

            <div className="my-auto flex flex-col items-start gap-2">
              <div className="flex items-center gap-3">
                <span className={`poster-vertical-up font-sans font-black text-[22px] leading-none tracking-[0.1em] uppercase ${theme.preventaColor} border-l-2 border-white/30 pl-2`}>
                  +18
                </span>
                <div className="flex items-baseline gap-1.5 leading-[0.86]">
                  <span className="font-poster font-extrabold mm-title-white text-[98px] tracking-[0.01em]">
                    GANG
                  </span>
                  <span className={`font-poster font-extrabold ${theme.heroAccentClass} text-[98px]`}>
                    x2
                  </span>
                </div>
              </div>
              <h2 className="font-sans font-black text-white text-[28px] tracking-[0.02em] uppercase leading-tight poster-stroke">
                ENCUENTRO PRIVADO +18
              </h2>
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="bg-zinc-900/95 border border-red-500/60 text-red-300 font-sans font-black text-[18px] uppercase tracking-[0.05em] px-3 py-1 rounded-lg">
                  PAS AGOTADO
                </span>
                <span className="bg-emerald-500 text-slate-950 font-sans font-black text-[18px] uppercase tracking-[0.05em] px-3 py-1 rounded-lg">
                  ACT DISPONIBLE
                </span>
              </div>
              {(!showGuestPhoto || !isDualGuest) && (
                <div className={`${theme.surfaceFrameClass} bg-black/88 px-4 py-2 rounded-xl inline-flex items-center gap-2.5 mt-1 max-w-full`}>
                  <span className="font-sans font-extrabold text-[18px] uppercase tracking-[0.05em] text-zinc-200">
                    {activeGuestKicker}
                  </span>
                  <span className={`font-sans font-black text-[23px] tracking-[0.02em] ${theme.date1Color}`}>
                    {activeGuestHandle}
                  </span>
                </div>
              )}
            </div>

            <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-xl px-4 py-2 inline-flex items-center gap-4 flex-wrap`}>
              <span className={`font-sans font-black uppercase tracking-[0.04em] ${theme.dmColor} text-[24px] leading-none`}>
                DM ⬇️
              </span>
              <SocialHandleRow size="sm" />
            </div>
          </div>

          <div className="flex flex-col items-end justify-between h-full text-right shrink-0">
            <span className="font-sans font-black text-[20px] uppercase tracking-[0.06em] text-zinc-200 poster-stroke-sm">
              LIMA NORTE · UBICACIÓN RESERVADA
            </span>

            <div className="flex flex-col items-end leading-[0.98] my-auto gap-2">
              <div className={`font-sans font-black uppercase tracking-[0.01em] poster-stroke-lg ${theme.date1Color} text-[48px] whitespace-nowrap`}>
                SÁB 19 DIC · 11 PM
              </div>
              <div className="font-sans font-black uppercase tracking-[0.01em] mm-title-white text-[39px] whitespace-nowrap">
                DOM 20 DIC · 4 PM
              </div>
            </div>

            {statusLine && (
              <span className={`font-sans font-black text-[21px] uppercase tracking-[0.04em] poster-stroke-sm ${theme.preventaColor}`}>
                {statusLine}
              </span>
            )}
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
        designVariant={activeVariant}
        hasSnowflakes={theme.hasSnowflakes}
        watermarkOpacity="opacity-10"
        featuredBg={showGuestPhoto}
        layoutMode={layoutMode}
      />

      {!isMinimal && (
        <>
          <div className={`hidden sm:flex absolute ${isSquare ? 'left-3' : 'left-4'} top-14 ${showGuestPhoto && isDualGuest ? (isStory ? 'h-[690px]' : 'h-[390px]') : 'inset-y-14'} z-[44] flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.12em] text-white/90 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              LIMA NORTE · UBICACIÓN RESERVADA
            </span>
            <div className="w-px flex-1 bg-white/25 my-3" />
          </div>

          <div className={`hidden sm:flex absolute ${isSquare ? 'right-3' : 'right-4'} top-14 ${showGuestPhoto && isDualGuest ? (isStory ? 'h-[690px]' : 'h-[390px]') : 'inset-y-14'} z-[44] flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-down font-sans font-black uppercase tracking-[0.12em] ${theme.date1Color} opacity-95 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
              ENCUENTRO PRIVADO +18
            </span>
            <div className="w-px flex-1 bg-white/25 my-3" />
          </div>
        </>
      )}

      {/* DUAL GUESTS (X/WSP +18) — Integrated size + 4-edge blend */}
      {showGuestPhoto && isDualGuest && (
        <>
          <div
            className={`absolute ${
              isStory ? '-left-[18px] -bottom-2' : isSquare ? 'left-1 -bottom-1' : '-left-[6px] -bottom-2'
            } z-[15] pointer-events-none flex items-end justify-start opacity-[0.90]`}
          >
            <img
              src={guestOsoActivoImg}
              alt="Invitado Act dotado apelero @Oso__Activo"
              style={OSO_LEFT_BLEED_MASK}
              className={`${isStory ? 'h-[780px]' : isSquare ? 'h-[530px]' : 'h-[700px]'} w-auto object-contain object-bottom`}
            />
          </div>
          <div
            className={`absolute ${
              isStory ? 'right-[65px] -bottom-3' : isSquare ? 'right-[245px] -bottom-2' : 'right-[150px] -bottom-3'
            } z-[16] pointer-events-none flex items-end justify-end opacity-[0.9]`}
          >
            <img
              src={guestDaimahotAltImg}
              alt="Invitado Especial @daimahot"
              style={DAIMA_FEATHER_MASK}
              className={`${isStory ? 'h-[1040px]' : isSquare ? 'h-[700px]' : 'h-[890px]'} w-auto object-contain object-bottom`}
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[145px] z-20 bg-gradient-to-t from-black/95 via-black/52 to-transparent pointer-events-none" />
        </>
      )}

      {/* Single guest cutout */}
      {showGuestPhoto && !isDualGuest && (
        <>
          <div className={`absolute ${guestPositionClass} z-[15] pointer-events-none flex items-end justify-end opacity-[0.9]`}>
            <img
              src={activeGuestImg}
              alt={`${activeGuestKicker} ${activeGuestHandle}`}
              style={isOsoActivo ? OSO_LEFT_BLEED_MASK : DAIMA_FEATHER_MASK}
              className={`${guestCutoutHeight} w-auto object-contain object-bottom`}
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[145px] z-20 bg-gradient-to-t from-black/95 via-black/52 to-transparent pointer-events-none" />
        </>
      )}

      {/* GUEST BADGES */}
      {showGuestPhoto && isDualGuest && (
        <>
          <div
            className={`absolute z-[45] pointer-events-none ${
              isStory
                ? 'left-8 top-[1135px]'
                : isSquare
                  ? 'left-6 top-[560px]'
                  : 'left-6 top-[665px]'
            }`}
          >
            <div
              className={`${theme.surfaceFrameClass} bg-black/92 ${
                isStory ? 'px-5 py-3' : isSquare ? 'px-4 py-2' : 'px-5 py-2.5'
              } rounded-xl inline-flex flex-col items-start text-left gap-0.5 shadow-[0_14px_38px_rgba(0,0,0,0.98)]`}
            >
              <span className={`font-sans font-black uppercase tracking-[0.05em] text-zinc-200 leading-none ${isStory ? 'text-[21px]' : isSquare ? 'text-[16px]' : 'text-[19px]'}`}>
                ACT DOTADO APELERO
              </span>
              <span className={`font-sans font-black tracking-[0.02em] leading-tight ${theme.date1Color} ${isStory ? 'text-[29px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
                @Oso__Activo
              </span>
            </div>
          </div>

          <div
            className={`absolute z-[45] pointer-events-none ${
              isStory
                ? 'right-[290px] top-[1295px]'
                : isSquare
                  ? 'right-[355px] top-[640px]'
                  : 'right-[330px] top-[790px]'
            }`}
          >
            <div
              className={`${theme.surfaceFrameClass} bg-black/92 ${
                isStory ? 'px-5 py-3' : isSquare ? 'px-4 py-2' : 'px-5 py-2.5'
              } rounded-xl inline-flex flex-col items-center text-center gap-0.5 shadow-[0_14px_38px_rgba(0,0,0,0.98)]`}
            >
              <span className={`font-sans font-black uppercase tracking-[0.05em] text-zinc-200 leading-none ${isStory ? 'text-[21px]' : isSquare ? 'text-[16px]' : 'text-[19px]'}`}>
                INVITADO
              </span>
              <span className={`font-sans font-black tracking-[0.02em] leading-tight ${theme.date1Color} ${isStory ? 'text-[29px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
                @daimahot
              </span>
            </div>
          </div>
        </>
      )}

      {showGuestPhoto && !isDualGuest && (
        <div
          className={`absolute z-[45] pointer-events-none ${
            isOsoActivo
              ? isStory ? 'left-10 top-[965px]' : isSquare ? 'left-8 top-[510px]' : 'left-10 top-[635px]'
              : isAltGuest
                ? isStory ? 'left-14 bottom-[205px]' : isSquare ? 'left-11 bottom-[145px]' : 'left-14 bottom-[165px]'
                : isStory ? 'left-14 bottom-[175px]' : isSquare ? 'left-11 bottom-[130px]' : 'left-14 bottom-[150px]'
          }`}
        >
          <div
            className={`${theme.surfaceFrameClass} bg-black/92 ${
              isStory ? 'px-7 py-3.5' : isSquare ? 'px-5 py-2.5' : 'px-6 py-3'
            } rounded-xl inline-flex flex-col items-start text-left gap-1 shadow-[0_14px_38px_rgba(0,0,0,0.98)]`}
          >
            <span className={`font-sans font-black uppercase tracking-[0.05em] text-zinc-200 leading-none ${isStory ? 'text-[23px]' : isSquare ? 'text-[17px]' : 'text-[20px]'}`}>
              {activeGuestKicker} ➜
            </span>
            <span className={`font-sans font-black tracking-[0.02em] leading-tight ${theme.date1Color} ${isStory ? 'text-[35px]' : isSquare ? 'text-[25px]' : 'text-[30px]'}`}>
              {activeGuestHandle}
            </span>
          </div>
        </div>
      )}

      <div className={`relative z-30 w-full h-full flex flex-col justify-between items-center text-center ${containerPadding}`}>

        {/* 1. TOP BAR: Pure sharp BEARDLY logo only */}
        <div className="w-full flex flex-row items-start justify-between z-30 shrink-0 gap-6">
          <img
            src={LOGO_URL}
            alt="Beardly"
            style={{ filter: theme.logoGlowFilter }}
            className={`${logoWidth} relative z-10 object-contain`}
          />

          <div className="flex flex-col items-end text-right leading-none pt-2 shrink-0">
            <span className={`font-sans font-black uppercase tracking-[0.05em] poster-stroke-sm ${theme.dmColor} ${isStory ? 'text-[34px]' : isSquare ? 'text-[24px]' : 'text-[29px]'}`}>
              19 & 20 DIC · +18
            </span>
          </div>
        </div>

        {/* 2. HERO BLOCK: Mixed Vertical & Horizontal Syne Display Lockup */}
        <div
          className={`w-full z-30 flex flex-col ${
            showGuestPhoto
              ? isDualGuest
                ? isStory
                  ? 'mt-5 mb-auto items-center text-center gap-3.5 max-w-[92%]'
                  : isSquare
                    ? 'mt-1 mb-auto items-center text-center gap-2 max-w-[90%]'
                    : 'mt-2 mb-auto items-center text-center gap-2.5 max-w-[92%]'
                : isOsoActivo
                  ? isStory
                    ? 'mt-6 mb-auto items-end text-right gap-3.5 max-w-[76%] self-end'
                    : isSquare
                      ? 'mt-2 mb-auto items-end text-right gap-2 max-w-[70%] self-end'
                      : 'mt-3 mb-auto items-end text-right gap-2.5 max-w-[74%] self-end'
                  : isStory
                    ? 'mt-8 mb-auto items-start text-left gap-3.5 max-w-[72%] self-start'
                    : isSquare
                      ? 'mt-2 mb-auto items-start text-left gap-2 max-w-[66%] self-start'
                      : 'mt-3 mb-auto items-start text-left gap-2.5 max-w-[68%] self-start'
              : `my-auto items-center text-center ${isStory ? 'gap-6' : isSquare ? 'gap-4' : 'gap-5'}`
          }`}
        >
          {/* Wide Crisp Horizontal Dates */}
          <div
            className={`w-full flex flex-col ${
              !showGuestPhoto || isDualGuest
                ? 'items-center'
                : isOsoActivo
                  ? 'items-end'
                  : 'items-start'
            } leading-[0.98] gap-1.5`}
          >
            <div className={`font-sans font-black uppercase tracking-[0.01em] poster-stroke-lg ${theme.date1Color} ${isStory ? 'text-[58px]' : isSquare ? 'text-[41px]' : 'text-[50px]'}`}>
              SÁB 19 DIC · 11 PM
            </div>
            <div className={`font-sans font-black uppercase tracking-[0.01em] mm-title-white ${isStory ? 'text-[45px]' : isSquare ? 'text-[33px]' : 'text-[39px]'}`}>
              DOM 20 DIC · 4 PM
            </div>
          </div>

          {/* Giant Interlocked Vertical +18 + Horizontal GANGx2 */}
          <div
            className={`flex items-center gap-4 ${
              !showGuestPhoto || isDualGuest
                ? 'justify-center'
                : isOsoActivo
                  ? 'justify-end'
                  : 'justify-start'
            } my-0.5`}
          >
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.08em] ${theme.preventaColor} poster-stroke border-l-2 border-white/30 pl-2 leading-none ${isStory ? 'text-[28px]' : isSquare ? 'text-[20px]' : 'text-[24px]'}`}>
              EDICIÓN +18
            </span>
            <div className="flex items-baseline leading-[0.86]">
              <span className={`font-poster font-extrabold mm-title-white ${heroWordmarkSize} tracking-[0.01em]`}>
                GANG
              </span>
              <span className={`font-poster font-extrabold ${theme.heroAccentClass} ${heroWordmarkSize} tracking-[0.01em]`}>
                x2
              </span>
            </div>
            {(!showGuestPhoto || isDualGuest) && (
              <span className={`poster-vertical-down font-sans font-black uppercase tracking-[0.08em] text-white/95 poster-stroke border-l-2 border-white/30 pl-2 leading-none ${isStory ? 'text-[26px]' : isSquare ? 'text-[19px]' : 'text-[23px]'}`}>
                CUARTO PRIVADO
              </span>
            )}
          </div>

          <h2 className={`font-sans font-black uppercase tracking-[0.025em] mm-title-white ${isStory ? 'text-[38px]' : isSquare ? 'text-[26px]' : 'text-[32px]'} leading-tight max-w-full poster-stroke`}>
            ENCUENTRO PRIVADO +18
          </h2>

          <div className={`flex items-center flex-wrap gap-3 ${
            !showGuestPhoto || isDualGuest
              ? 'justify-center'
              : isOsoActivo
                ? 'justify-end'
                : 'justify-start'
          }`}>
            <span className={`bg-zinc-950/92 border border-red-500/70 text-red-300 font-sans font-black uppercase tracking-[0.05em] rounded-xl px-4 py-1.5 shadow-lg ${isStory ? 'text-[26px]' : isSquare ? 'text-[18px]' : 'text-[22px]'}`}>
              PAS AGOTADO
            </span>
            <span className={`bg-emerald-500 text-slate-950 font-sans font-black uppercase tracking-[0.05em] rounded-xl px-4 py-1.5 shadow-lg ${isStory ? 'text-[26px]' : isSquare ? 'text-[18px]' : 'text-[22px]'}`}>
              ACT DISPONIBLE
            </span>
          </div>

          <div className={`font-sans font-black uppercase tracking-[0.04em] text-zinc-100 poster-stroke ${isStory ? 'text-[26px]' : isSquare ? 'text-[18px]' : 'text-[22px]'} leading-none`}>
            LIMA NORTE · UBICACIÓN RESERVADA
          </div>

          {/* In IG mode (no cutout), keep guest mention centered cleanly with hero */}
          {!showGuestPhoto && (
            <div className="w-full flex flex-wrap justify-center gap-4 pt-2">
              {isDualGuest ? (
                <>
                  <div className={`${theme.surfaceFrameClass} ${isStory ? 'px-7 py-3.5' : 'px-5 py-2.5'} rounded-xl inline-flex flex-col items-center text-center gap-1`}>
                    <span className={`font-sans font-black uppercase tracking-[0.05em] text-zinc-200 leading-none ${isStory ? 'text-[22px]' : isSquare ? 'text-[17px]' : 'text-[20px]'}`}>
                      ACT DOTADO APELERO
                    </span>
                    <span className={`font-sans font-black tracking-[0.02em] leading-tight ${theme.date1Color} ${isStory ? 'text-[34px]' : isSquare ? 'text-[24px]' : 'text-[29px]'}`}>
                      @Oso__Activo
                    </span>
                  </div>
                  <div className={`${theme.surfaceFrameClass} ${isStory ? 'px-7 py-3.5' : 'px-5 py-2.5'} rounded-xl inline-flex flex-col items-center text-center gap-1`}>
                    <span className={`font-sans font-black uppercase tracking-[0.05em] text-zinc-200 leading-none ${isStory ? 'text-[22px]' : isSquare ? 'text-[17px]' : 'text-[20px]'}`}>
                      INVITADO
                    </span>
                    <span className={`font-sans font-black tracking-[0.02em] leading-tight ${theme.date1Color} ${isStory ? 'text-[34px]' : isSquare ? 'text-[24px]' : 'text-[29px]'}`}>
                      @daimahot
                    </span>
                  </div>
                </>
              ) : (
                <div className={`${theme.surfaceFrameClass} ${isStory ? 'px-8 py-4' : 'px-6 py-3'} rounded-xl inline-flex flex-col items-center text-center gap-1 max-w-[90%]`}>
                  <span className={`font-sans font-black uppercase tracking-[0.05em] text-zinc-200 leading-none ${isStory ? 'text-[24px]' : isSquare ? 'text-[18px]' : 'text-[21px]'}`}>
                    {activeGuestKicker}
                  </span>
                  <span className={`font-sans font-black tracking-[0.02em] leading-tight ${theme.date1Color} ${isStory ? 'text-[38px]' : isSquare ? 'text-[26px]' : 'text-[32px]'}`}>
                    {activeGuestHandle}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 3. BOTTOM BAR: Status + Direct DM CTA paired with @BEARDLYREU */}
        <div className={`w-full z-[45] flex flex-col items-center justify-end shrink-0 pb-1 ${isStory ? 'gap-3' : 'gap-2'}`}>
          {statusLine && (
            <div className={`font-sans font-black uppercase tracking-[0.04em] poster-stroke ${isStory ? 'text-[32px]' : isSquare ? 'text-[22px]' : 'text-[27px]'} ${theme.preventaColor} text-center leading-tight max-w-[96%]`}>
              {statusLine}
            </div>
          )}

          <div className={`${theme.surfaceFrameClass} bg-black/90 rounded-2xl ${isStory ? 'px-8 py-4 gap-5' : isSquare ? 'px-5 py-2.5 gap-3.5' : 'px-7 py-3 gap-4'} inline-flex items-center justify-center flex-wrap max-w-[96%]`}>
            <span className={`font-sans font-black uppercase tracking-[0.04em] ${theme.dmColor} leading-none ${isStory ? 'text-[34px]' : isSquare ? 'text-[24px]' : 'text-[29px]'}`}>
              INFO Y ACCESO POR DM ⬇️
            </span>
            <SocialHandleRow size={isStory ? 'md' : 'sm'} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default FlyerPrincipal;
