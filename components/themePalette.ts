export type DesignVariantId = 1 | 2 | 3 | 4;
export type OverlayStyleId = 'NONE' | 'RED' | 'DARK' | 'CYAN' | 'PINK' | 'GOLD';
export type LayoutVariantId = 'EDITORIAL' | 'MINIMALISTA' | 'FOTO' | 'TIPO';

export const LAYOUT_VARIANT_META: Record<
  LayoutVariantId,
  { id: LayoutVariantId; label: string; shortLabel: string; description: string }
> = {
  EDITORIAL: {
    id: 'EDITORIAL',
    label: 'A · Editorial',
    shortLabel: 'A: Editorial',
    description: 'Equilibrio clásico de póster nocturno con marcos de alto contraste y pilares verticales.',
  },
  MINIMALISTA: {
    id: 'MINIMALISTA',
    label: 'B · Minimalista',
    shortLabel: 'B: Minimalista',
    description: 'Campo oscuro limpio, aire tipográfico, sin adornos extra ni cajas recargadas.',
  },
  FOTO: {
    id: 'FOTO',
    label: 'C · Foto Protagonista',
    shortLabel: 'C: Foto',
    description: 'Escena luminosa y abierta: reduce el velo oscuro para lucir piel, barba y látex.',
  },
  TIPO: {
    id: 'TIPO',
    label: 'D · Tipografía Protagonista',
    shortLabel: 'D: Tipografía',
    description: 'Titulares monumentales en Syne + contraste máximo sobre fondo ultra sobrio.',
  },
};

export interface PosterTheme {
  atmosphereName: string;
  hasSnowflakes: boolean;
  hasFestiveSparkle: boolean;
  logoGlowFilter: string;
  locationColor: string;
  date1Color: string;
  date2Color: string;
  bandLeft: string;
  bandRight: string;
  subtitleAccent: string;
  preventaColor: string;
  dmColor: string;
  handleColor: string;
  yapeLabelColor: string;
  borderColor: string;
  ringColor: string;
  heroWordmarkClass: string;
  heroAccentClass: string;
  surfaceFrameClass: string;
  neonFrameClass: string;
  sideBadgeClass: string;
  accentBarClass: string;
  neonAccentColor: string;
}

// Sharp dark separation + subtle outer color rim (never blurs strokes of BEARDLY)
const logoFilter = (rimRgba: string) =>
  `drop-shadow(0 2px 3px rgba(0,0,0,0.98)) drop-shadow(0 6px 14px rgba(0,0,0,0.95)) drop-shadow(0 0 10px ${rimRgba})`;

export function getPosterTheme(
  designVariant: number = 1,
  overlayStyle: string = 'DARK'
): PosterTheme {
  let base: PosterTheme;

  switch (designVariant) {
    case 2: // ⚪ Ice C-C Cyan
      base = {
        atmosphereName: '⚪ Ice C-C Cyan',
        hasSnowflakes: true,
        hasFestiveSparkle: true,
        logoGlowFilter: logoFilter('rgba(186,230,253,0.48)'),
        locationColor: 'text-[#BAE6FD]',
        date1Color: 'text-[#BAE6FD]',
        date2Color: 'text-white',
        bandLeft: 'bg-zinc-950/95 text-white border border-white/30',
        bandRight: 'bg-[#BAE6FD] text-zinc-950 border border-[#BAE6FD]',
        subtitleAccent: 'text-[#BAE6FD]',
        preventaColor: 'text-[#BAE6FD]',
        dmColor: 'text-[#BAE6FD]',
        handleColor: 'text-white',
        yapeLabelColor: 'text-[#BAE6FD]',
        borderColor: 'border-[#BAE6FD]/70',
        ringColor: 'ring-[#BAE6FD]/35',
        heroWordmarkClass: 'mm-title-white',
        heroAccentClass: 'mm-accent-ice',
        surfaceFrameClass: 'mm-surface-ice',
        neonFrameClass: 'mm-surface-ice',
        sideBadgeClass: 'bg-[#BAE6FD] text-zinc-950',
        accentBarClass: 'bg-[#BAE6FD]',
        neonAccentColor: '#BAE6FD',
      };
      break;

    case 3: // 🟣 Pink Tus1 Fucsia
      base = {
        atmosphereName: '🟣 Pink Tus1 Fucsia',
        hasSnowflakes: false,
        hasFestiveSparkle: true,
        logoGlowFilter: logoFilter('rgba(244,114,182,0.52)'),
        locationColor: 'text-[#FBCFE8]',
        date1Color: 'text-[#FBCFE8]',
        date2Color: 'text-white',
        bandLeft: 'bg-zinc-950/95 text-white border border-white/30',
        bandRight: 'bg-[#FBCFE8] text-zinc-950 border border-[#FBCFE8]',
        subtitleAccent: 'text-[#FBCFE8]',
        preventaColor: 'text-[#FBCFE8]',
        dmColor: 'text-[#FBCFE8]',
        handleColor: 'text-white',
        yapeLabelColor: 'text-[#FBCFE8]',
        borderColor: 'border-[#F472B6]/70',
        ringColor: 'ring-[#F472B6]/35',
        heroWordmarkClass: 'mm-title-white',
        heroAccentClass: 'mm-accent-tusi',
        surfaceFrameClass: 'mm-surface-tusi',
        neonFrameClass: 'mm-surface-tusi',
        sideBadgeClass: 'bg-[#FBCFE8] text-zinc-950',
        accentBarClass: 'bg-[#F472B6]',
        neonAccentColor: '#FBCFE8',
      };
      break;

    case 4: // 🔥 Free Pass Rojo/Ámbar
      base = {
        atmosphereName: '🔥 Free Pass Rojo/Ámbar',
        hasSnowflakes: false,
        hasFestiveSparkle: true,
        logoGlowFilter: logoFilter('rgba(252,165,165,0.48)'),
        locationColor: 'text-[#FECACA]',
        date1Color: 'text-[#FECACA]',
        date2Color: 'text-white',
        bandLeft: 'bg-zinc-950/95 text-white border border-white/30',
        bandRight: 'bg-[#FECACA] text-zinc-950 border border-[#FECACA]',
        subtitleAccent: 'text-[#FECACA]',
        preventaColor: 'text-[#FECACA]',
        dmColor: 'text-[#FECACA]',
        handleColor: 'text-white',
        yapeLabelColor: 'text-[#FECACA]',
        borderColor: 'border-[#FCA5A5]/70',
        ringColor: 'ring-[#FCA5A5]/35',
        heroWordmarkClass: 'mm-title-white',
        heroAccentClass: 'mm-accent-crimson',
        surfaceFrameClass: 'mm-surface-crimson',
        neonFrameClass: 'mm-surface-crimson',
        sideBadgeClass: 'bg-[#FECACA] text-zinc-950',
        accentBarClass: 'bg-[#FCA5A5]',
        neonAccentColor: '#FECACA',
      };
      break;

    case 1: // 🟢 W33D Verde
    default:
      base = {
        atmosphereName: '🟢 W33D Verde',
        hasSnowflakes: false,
        hasFestiveSparkle: true,
        logoGlowFilter: logoFilter('rgba(190,242,100,0.48)'),
        locationColor: 'text-[#D9F99D]',
        date1Color: 'text-[#D9F99D]',
        date2Color: 'text-white',
        bandLeft: 'bg-zinc-950/95 text-white border border-white/30',
        bandRight: 'bg-[#D9F99D] text-zinc-950 border border-[#D9F99D]',
        subtitleAccent: 'text-[#D9F99D]',
        preventaColor: 'text-[#D9F99D]',
        dmColor: 'text-[#D9F99D]',
        handleColor: 'text-white',
        yapeLabelColor: 'text-[#D9F99D]',
        borderColor: 'border-[#BEF264]/70',
        ringColor: 'ring-[#BEF264]/35',
        heroWordmarkClass: 'mm-title-white',
        heroAccentClass: 'mm-accent-weed',
        surfaceFrameClass: 'mm-surface-weed',
        neonFrameClass: 'mm-surface-weed',
        sideBadgeClass: 'bg-[#D9F99D] text-zinc-950',
        accentBarClass: 'bg-[#BEF264]',
        neonAccentColor: '#D9F99D',
      };
      break;
  }

  if (overlayStyle === 'CYAN') {
    return {
      ...base,
      hasSnowflakes: true,
    };
  }

  return base;
}
