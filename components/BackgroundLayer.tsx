import React, { useState } from 'react';
import {
  CannabisLeafWatermark,
  CocaCrystalWatermark,
  TusiPillWatermark,
  LsdTrippyWatermark,
  SnowflakesOverlay,
  FestiveHolidayOverlay,
} from './SubstanceWatermarks';
import { LayoutVariantId } from './themePalette';
import fallbackDarkBg from '../src/assets/images/raw_moreno_bear_latex_1796771152093.jpg';

interface BackgroundLayerProps {
  bgImage: string;
  secondaryBgImage?: string;
  blendMode?: 'screen' | 'color-dodge' | 'overlay' | 'soft-light' | 'difference' | 'multiply' | 'luminosity';
  blendOpacity?: number;
  isCensored?: boolean;
  overlayStyle?: 'RED' | 'DARK' | 'CYAN' | 'PINK' | 'GOLD' | 'NONE';
  designVariant?: 1 | 2 | 3 | 4;
  hasSnowflakes?: boolean;
  watermarkOpacity?: string;
  hideSubstanceWatermark?: boolean;
  grayTone?: 'LIGHT_GRAPHITE' | 'SILVER_PLATINUM' | 'CLASSIC_DARK';
  showCornerHosts?: boolean;
  featuredBg?: boolean;
  layoutMode?: LayoutVariantId;
}

export const BackgroundLayer: React.FC<BackgroundLayerProps> = ({
  bgImage,
  secondaryBgImage,
  blendMode = 'screen',
  blendOpacity = 0.25,
  isCensored = false,
  overlayStyle = 'DARK',
  designVariant = 1,
  hasSnowflakes = false,
  hideSubstanceWatermark = false,
  featuredBg = false,
  layoutMode = 'EDITORIAL',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const safeBg = imgFailed ? fallbackDarkBg : bgImage;

  const isMinimal = layoutMode === 'MINIMALISTA';
  const isPhotoFirst = layoutMode === 'FOTO';
  const isTypeFirst = layoutMode === 'TIPO';

  const renderOverlayWash = () => {
    switch (overlayStyle) {
      case 'RED':
        return <div className="absolute inset-0 bg-red-950/30 mix-blend-multiply" />;
      case 'CYAN':
        return <div className="absolute inset-0 bg-cyan-950/32 mix-blend-multiply" />;
      case 'PINK':
        return <div className="absolute inset-0 bg-fuchsia-950/30 mix-blend-multiply" />;
      case 'GOLD':
        return <div className="absolute inset-0 bg-amber-950/28 mix-blend-multiply" />;
      case 'DARK':
        return <div className={`absolute inset-0 ${isPhotoFirst ? 'bg-black/14' : featuredBg ? 'bg-black/22' : 'bg-black/36'}`} />;
      case 'NONE':
      default:
        return null;
    }
  };

  const getSubstanceAura = () => {
    switch (designVariant) {
      case 2:
        return 'bg-[radial-gradient(ellipse_at_top_right,_rgba(125,211,252,0.22),transparent_48%),radial-gradient(ellipse_at_bottom_left,_rgba(255,255,255,0.12),transparent_44%),radial-gradient(ellipse_at_bottom_right,_rgba(255,79,216,0.10),transparent_42%)]';
      case 3:
        return 'bg-[radial-gradient(ellipse_at_top_right,_rgba(255,79,216,0.24),transparent_48%),radial-gradient(ellipse_at_bottom_left,_rgba(125,211,252,0.12),transparent_44%),radial-gradient(ellipse_at_bottom_right,_rgba(191,255,0,0.08),transparent_42%)]';
      case 4:
        return 'bg-[radial-gradient(ellipse_at_top_right,_rgba(255,92,92,0.22),transparent_48%),radial-gradient(ellipse_at_bottom_left,_rgba(255,79,216,0.12),transparent_44%),radial-gradient(ellipse_at_bottom_right,_rgba(191,255,0,0.08),transparent_42%)]';
      case 1:
      default:
        return 'bg-[radial-gradient(ellipse_at_top_right,_rgba(191,255,0,0.22),transparent_48%),radial-gradient(ellipse_at_bottom_left,_rgba(16,185,129,0.16),transparent_44%),radial-gradient(ellipse_at_bottom_right,_rgba(255,79,216,0.10),transparent_40%)]';
    }
  };

  const getFestiveColors = () => {
    switch (designVariant) {
      case 2:
        return { primary: '#7DD3FC', secondary: '#FF4FD8' };
      case 3:
        return { primary: '#FF4FD8', secondary: '#7DD3FC' };
      case 4:
        return { primary: '#FF5C5C', secondary: '#FF4FD8' };
      case 1:
      default:
        return { primary: '#BFFF00', secondary: '#FF4FD8' };
    }
  };

  const festive = getFestiveColors();
  const showAdultAtmosphericMotifs = !isCensored && !hideSubstanceWatermark && !isMinimal && !isPhotoFirst;

  return (
    <div className="absolute inset-0 z-0 bg-[#050507] overflow-hidden pointer-events-none">
      {/* 1. SHARP FULL-BLEED PHOTOGRAPH */}
      <img
        src={safeBg}
        alt="Background"
        referrerPolicy="no-referrer"
        crossOrigin={/^https?:\/\//i.test(safeBg) ? 'anonymous' : undefined}
        onError={() => {
          if (!imgFailed) setImgFailed(true);
        }}
        className={`w-full h-full object-cover object-center transition-all duration-300 filter contrast-[1.08] ${
          isPhotoFirst
            ? 'brightness-[0.94]'
            : isTypeFirst
              ? 'brightness-[0.50]'
              : featuredBg
                ? 'brightness-[0.84]'
                : 'brightness-[0.66]'
        }`}
      />

      {secondaryBgImage && (
        <img
          src={secondaryBgImage}
          alt=""
          referrerPolicy="no-referrer"
          style={{ mixBlendMode: blendMode, opacity: blendOpacity }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      )}

      {/* 2. CONTROLLED OVERLAY TINT */}
      {renderOverlayWash()}

      {/* 3. HIGH-CONTRAST EDITORIAL SCRIM */}
      <div
        className={`absolute inset-0 ${
          isPhotoFirst
            ? 'bg-gradient-to-t from-black/88 via-black/18 to-black/68'
            : isTypeFirst
              ? 'bg-gradient-to-t from-black/98 via-black/74 to-black/92'
              : featuredBg
                ? 'bg-gradient-to-t from-black/94 via-black/34 to-black/82'
                : 'bg-gradient-to-t from-black/96 via-black/62 to-black/88'
        }`}
      />

      {/* 4. CRISP DARK POCKET BEHIND TOP-LEFT BEARDLY LOGO */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(0,0,0,0.82)_0%,transparent_42%)]" />

      {/* 5. CHROMATIC AMBIENT GLOW (clean color gradients, safe for all channels) */}
      {overlayStyle !== 'NONE' && !isMinimal && <div className={`absolute inset-0 ${getSubstanceAura()}`} />}

      {/* 6. +18 ATMOSPHERIC WATERMARKS (strictly omitted in Modo IG / NO XXX) */}
      {showAdultAtmosphericMotifs && (
        <>
          <div className="absolute -right-16 top-[16%] opacity-[0.26] pointer-events-none">
            {designVariant === 2 ? (
              <CocaCrystalWatermark className="w-[340px] h-[340px] text-[#7DD3FC] rotate-[12deg]" />
            ) : designVariant === 3 ? (
              <TusiPillWatermark className="w-[340px] h-[340px] text-[#FF4FD8] rotate-[10deg]" />
            ) : designVariant === 4 ? (
              <LsdTrippyWatermark className="w-[340px] h-[340px] text-[#FF5C5C] rotate-[10deg]" />
            ) : (
              <CannabisLeafWatermark className="w-[360px] h-[360px] text-[#BFFF00] rotate-[14deg]" />
            )}
          </div>
          <div className="absolute -left-20 bottom-[14%] opacity-[0.18] pointer-events-none">
            {designVariant === 1 ? (
              <CocaCrystalWatermark className="w-[280px] h-[280px] text-[#7DD3FC] rotate-[-14deg]" />
            ) : designVariant === 2 ? (
              <TusiPillWatermark className="w-[280px] h-[280px] text-[#FF4FD8] rotate-[-12deg]" />
            ) : (
              <CannabisLeafWatermark className="w-[280px] h-[280px] text-[#BFFF00] rotate-[-16deg]" />
            )}
          </div>
        </>
      )}

      {/* 7. FROST & SPARKLE LAYERS (only in +18 mode when enabled) */}
      {!isCensored && hasSnowflakes && !isMinimal && <SnowflakesOverlay className="text-white opacity-45" />}
      {!isCensored && overlayStyle !== 'NONE' && !isMinimal && (
        <FestiveHolidayOverlay primaryColor={festive.primary} secondaryColor={festive.secondary} />
      )}

      {/* 8. EDITORIAL EDGE VIGNETTE */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_52%,_rgba(4,4,7,0.72)_100%)]" />
    </div>
  );
};

export default BackgroundLayer;
