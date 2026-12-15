import React from 'react';
import BackgroundLayer from './BackgroundLayer';
import SocialHandleRow from './SocialHandleRow';
import { getPosterTheme, DesignVariantId, LayoutVariantId, OverlayStyleId } from './themePalette';
import { WHATSAPP_GROUPS_DEFAULT, WhatsAppGroupVariantId } from '../src/whatsappKitData';
import LOGO_URL from '../src/assets/images/logo_beardly.png';

interface Props {
  bgImage?: string;
  secondaryBgImage?: string;
  blendMode?: 'screen' | 'color-dodge' | 'overlay' | 'soft-light' | 'difference' | 'multiply' | 'luminosity';
  blendOpacity?: number;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE' | 'TWEET';
  overlayStyle?: OverlayStyleId;
  showAssets?: boolean;
  contactChannel?: 'WSP' | 'TELEGRAM';
  designVariant?: DesignVariantId;
  layoutMode?: LayoutVariantId;
  roleTarget?: 'ACTIVOS' | 'PASIVOS';
  groupVariant?: WhatsAppGroupVariantId;
  groupTitleOverride?: string;
  showCircularSafeGuide?: boolean;
}

const GroupWspFlyer: React.FC<Props> = ({
  bgImage,
  secondaryBgImage,
  blendMode,
  blendOpacity,
  isCensored = false,
  overlayStyle = 'DARK',
  designVariant = 1,
  layoutMode = 'EDITORIAL',
  groupVariant = 'BEARDLY_GENERAL',
  groupTitleOverride,
  showCircularSafeGuide = false,
}) => {
  const theme = getPosterTheme(designVariant, overlayStyle);
  const groupDefaults = WHATSAPP_GROUPS_DEFAULT[groupVariant];
  const activeBg = bgImage || groupDefaults.defaultBg;

  const isMachoHotel = groupVariant === 'MACHO_HOTEL';
  const rawDisplayTitle = (groupTitleOverride || groupDefaults.name).trim();

  // Keep layout balanced even if user edits the title slightly
  const renderGeneralContent = () => {
    const isDefaultGeneralTitle = rawDisplayTitle === WHATSAPP_GROUPS_DEFAULT.BEARDLY_GENERAL.name;
    return (
      <div className="relative z-10 w-[82%] h-[82%] rounded-full flex flex-col items-center justify-center text-center px-10 py-10 gap-5">
        <div className="flex flex-col items-center gap-2">
          <img
            src={LOGO_URL}
            alt="Beardly"
            style={{ filter: theme.logoGlowFilter }}
            className="w-[240px] max-w-full relative z-10 object-contain"
            crossOrigin="anonymous"
          />
          <span
            className={`font-sans font-black text-[22px] tracking-[0.26em] uppercase ${theme.preventaColor} poster-stroke-sm`}
          >
            COMUNIDAD OFICIAL
          </span>
        </div>

        <div className="w-28 h-[3px] rounded-full bg-white/35" />

        {isDefaultGeneralTitle ? (
          <div className="flex flex-col items-center leading-[0.9] gap-2">
            <span className="font-poster font-extrabold mm-title-white text-[92px] tracking-[0.02em] uppercase">
              NUEVO BEARDLY
            </span>
            <span className={`font-poster font-black ${theme.heroAccentClass} text-[74px] tracking-[0.04em]`}>
              +18 💦
            </span>
          </div>
        ) : (
          <div className="font-poster font-extrabold mm-title-white text-[72px] leading-[0.94] tracking-[0.02em] uppercase break-words max-w-full">
            {rawDisplayTitle}
          </div>
        )}

        <SocialHandleRow size="lg" />
      </div>
    );
  };

  const renderMachoHotelContent = () => {
    const isDefaultHotelTitle = rawDisplayTitle === WHATSAPP_GROUPS_DEFAULT.MACHO_HOTEL.name;
    return (
      <div className="relative z-10 w-[82%] h-[82%] rounded-full flex flex-col items-center justify-center text-center px-10 py-10 gap-5">
        <img
          src={LOGO_URL}
          alt="Beardly"
          style={{ filter: theme.logoGlowFilter }}
          className="w-[178px] max-w-full relative z-10 object-contain"
          crossOrigin="anonymous"
        />

        {isDefaultHotelTitle ? (
          <div className="flex flex-col items-center leading-[0.88] gap-2">
            <span className="font-poster font-extrabold mm-title-white text-[104px] tracking-[0.02em] uppercase">
              MACHO
            </span>
            <span className={`font-poster font-extrabold ${theme.heroAccentClass} text-[104px] tracking-[0.02em] uppercase`}>
              HOTEL
            </span>
            <div className={`mt-2 px-6 py-2 rounded-lg border-2 ${theme.borderColor} bg-black/85 shadow-2xl`}>
              <span className={`font-sans font-black text-[34px] tracking-[0.14em] uppercase ${theme.preventaColor} whitespace-nowrap`}>
                INTERESADOS +18
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 max-w-full">
            <div className="font-poster font-extrabold mm-title-white text-[70px] leading-[0.94] tracking-[0.02em] uppercase break-words max-w-full">
              {rawDisplayTitle}
            </div>
          </div>
        )}

        <SocialHandleRow size="lg" />
      </div>
    );
  };

  return (
    <div className="w-full h-full relative bg-[#050507] font-sans flex items-center justify-center overflow-hidden select-none">
      <BackgroundLayer
        bgImage={activeBg}
        secondaryBgImage={secondaryBgImage}
        blendMode={blendMode}
        blendOpacity={blendOpacity}
        isCensored={isCensored}
        overlayStyle={overlayStyle}
        designVariant={designVariant}
        hasSnowflakes={false}
        hideSubstanceWatermark={true}
        featuredBg={isMachoHotel}
        layoutMode={layoutMode}
      />

      {/* High-contrast radial scrim tuned so both full square and 48px circular WhatsApp crop read cleanly */}
      <div
        className={`absolute inset-0 z-[5] pointer-events-none ${
          isMachoHotel
            ? 'bg-[radial-gradient(circle_at_center,rgba(6,6,10,0.46)_0%,rgba(5,5,8,0.82)_66%,rgba(3,3,5,0.96)_100%)]'
            : 'bg-[radial-gradient(circle_at_center,rgba(6,6,10,0.58)_0%,rgba(4,4,7,0.90)_72%,rgba(2,2,4,0.98)_100%)]'
        }`}
      />

      {/* Inscribed circular ring frame inside the 1080x1080 square so circular WhatsApp crop frames the badge cleanly */}
      <div
        className={`relative z-10 aspect-square w-[90%] max-h-[90%] rounded-full border-[5px] ${theme.borderColor} ${
          isMachoHotel ? 'bg-black/45' : 'bg-black/68'
        } shadow-[0_0_95px_rgba(0,0,0,0.96)] flex items-center justify-center ring-2 ${theme.ringColor}`}
      >
        {isMachoHotel ? renderMachoHotelContent() : renderGeneralContent()}
      </div>

      {/* Preview-only WhatsApp 100% inscribed circular crop reference (hidden during PNG export) */}
      {showCircularSafeGuide && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-30 pointer-events-none rounded-full border-2 border-dashed border-amber-400/70"
        />
      )}
    </div>
  );
};

export default GroupWspFlyer;
