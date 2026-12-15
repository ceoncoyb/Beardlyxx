import React from 'react';
import BackgroundLayer from './BackgroundLayer';
import SocialHandleRow from './SocialHandleRow';
import { getPosterTheme, DesignVariantId, LayoutVariantId, OverlayStyleId } from './themePalette';
import LOGO_URL from '../src/assets/images/logo_beardly.png';

export interface PovTemplateItem {
  id: number;
  tag: string;
  stageLabel: 'ATRAER' | 'INTERACTUAR' | 'SEGMENTAR' | 'CONVERTIR';
  kicker: string;
  headline: string;
  accentLine: string;
  body: string;
  pollA?: string;
  pollB?: string;
  checklist?: string[];
  indirectCta: string;
}

export const POV_SUITE_TEMPLATES: PovTemplateItem[] = [
  {
    id: 0,
    tag: 'REEL POV · 8S',
    stageLabel: 'ATRAER',
    kicker: '11:00 PM · LIMA NORTE',
    headline: 'A PUERTA CERRADA',
    accentLine: 'SIN CELULARES',
    body: 'La actitud se nota antes de hablar: luz tenue, látex negro y calma masculina antes de tus fiestas.',
    indirectCta: 'Claves reales solo por privado ⬇️',
  },
  {
    id: 1,
    tag: 'STORY INTERACTIVA',
    stageLabel: 'INTERACTUAR',
    kicker: 'ESTÉTICA DEL CUARTO',
    headline: '¿CÓMO ENTRAS',
    accentLine: 'ESTA NOCHE?',
    body: 'Vota tu código de vestimenta. Sin poses ni pantallas.',
    pollA: '🖤 LÁTEX NEGRO + ARNÉS',
    pollB: '🔥 SOLO PIEL Y BARBA',
    indirectCta: 'Edición 19 & 20 Dic · DM ⬇️',
  },
  {
    id: 2,
    tag: 'STORY SEGMENTAR',
    stageLabel: 'SEGMENTAR',
    kicker: 'PREVIA NAVIDAD & AÑO NUEVO',
    headline: 'NO TODOS LOS OSOS',
    accentLine: 'BUSCAN LO MISMO',
    body: 'Bear clásico, muscle, moreno latino, wolf o chaser. ¿Qué fecha encaja mejor contigo?',
    pollA: '🌙 SÁB 19 DIC · 11 PM',
    pollB: '☀️ DOM 20 DIC · 4 PM',
    indirectCta: 'Filtra tu acceso al DM ⬇️',
  },
  {
    id: 3,
    tag: 'STORY CONVERTIR',
    stageLabel: 'CONVERTIR',
    kicker: 'CUARTO PRIVADO · LIMA NORTE',
    headline: 'MENOS RUIDO.',
    accentLine: 'MÁS PRESENCIA.',
    body: 'Aforo medido antes de Navidad y Año Nuevo.',
    checklist: ['01 · Bañador o trusa látex negro', '02 · Cero teléfonos al cruzar la puerta', '03 · Punto exacto solo tras confirmar'],
    indirectCta: 'Escríbenos "GANGx2" al DM ⬇️',
  },
];

interface Props {
  bgImage: string;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE' | 'TWEET';
  overlayStyle?: OverlayStyleId;
  designVariant?: DesignVariantId;
  layoutMode?: LayoutVariantId;
  templateIndex?: number;
  customHeadline?: string;
  customSubtitle?: string;
}

const PovSuiteCard: React.FC<Props> = ({
  bgImage,
  isCensored = false,
  layoutSize = 'STORY',
  overlayStyle = 'DARK',
  designVariant = 1,
  layoutMode = 'EDITORIAL',
  templateIndex = 0,
  customHeadline,
  customSubtitle,
}) => {
  const theme = getPosterTheme(designVariant, overlayStyle);
  const tpl = POV_SUITE_TEMPLATES[templateIndex % POV_SUITE_TEMPLATES.length];
  const isStory = layoutSize === 'STORY';
  const isSquare = layoutSize === 'SQUARE';
  const isTweet = layoutSize === 'TWEET';
  const isMinimal = layoutMode === 'MINIMALISTA';
  const isTipo = layoutMode === 'TIPO';

  return (
    <div className="w-full h-full relative bg-zinc-950 font-sans flex items-center justify-center overflow-hidden select-none">
      <BackgroundLayer
        bgImage={bgImage}
        isCensored={isCensored}
        overlayStyle={overlayStyle}
        designVariant={designVariant}
        hasSnowflakes={theme.hasSnowflakes}
        layoutMode={layoutMode}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/48 to-black/70 pointer-events-none z-10" />

      {!isMinimal && (
        <>
          <div className={`hidden sm:flex absolute ${isSquare ? 'left-3' : 'left-4'} inset-y-12 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-up font-sans font-black uppercase tracking-[0.14em] ${theme.date1Color} opacity-95 poster-stroke-sm ${isStory ? 'text-[34px]' : isSquare ? 'text-[22px]' : 'text-[28px]'}`}>
              CUARTO PRIVADO · +18
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
          <div className={`hidden sm:flex absolute ${isSquare ? 'right-3' : 'right-4'} inset-y-12 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-down font-sans font-black uppercase tracking-[0.14em] text-white/85 poster-stroke-sm ${isStory ? 'text-[34px]' : isSquare ? 'text-[22px]' : 'text-[28px]'}`}>
              19 · 20 DIC
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
        </>
      )}

      <div
        className={`relative z-20 w-full h-full flex flex-col justify-between ${
          isStory ? 'py-16 px-20' : isTweet ? 'py-7 px-16' : isSquare ? 'py-10 px-14' : 'py-14 px-20'
        }`}
      >
        <div className="w-full flex items-center justify-between gap-6">
          <img
            src={LOGO_URL}
            alt="Beardly"
            style={{ filter: theme.logoGlowFilter }}
            className={`${isStory ? 'w-[200px]' : isTweet ? 'w-[155px]' : isSquare ? 'w-[150px]' : 'w-[180px]'} object-contain`}
          />
          <span className={`font-sans font-black uppercase tracking-[0.04em] ${theme.date1Color} ${isStory ? 'text-[30px]' : isTweet ? 'text-[23px]' : isSquare ? 'text-[22px]' : 'text-[26px]'}`}>
            {tpl.tag}
          </span>
        </div>

        <div className={`my-auto flex flex-col items-start text-left ${isTweet ? 'gap-2.5 max-w-[92%]' : isStory ? 'gap-5' : 'gap-4'}`}>
          <span className={`font-sans font-black uppercase tracking-[0.08em] text-zinc-200 ${isStory ? 'text-[29px]' : isTweet ? 'text-[22px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
            {tpl.kicker}
          </span>

          <h1
            className={`font-poster font-extrabold uppercase tracking-[0.01em] leading-[0.94] poster-stroke-lg ${
              isTipo
                ? isStory ? 'text-[90px]' : isTweet ? 'text-[56px]' : isSquare ? 'text-[60px]' : 'text-[74px]'
                : isStory ? 'text-[78px]' : isTweet ? 'text-[48px]' : isSquare ? 'text-[52px]' : 'text-[64px]'
            } text-white`}
          >
            {customHeadline ? (
              <span className={theme.date1Color}>{customHeadline}</span>
            ) : (
              <>
                {tpl.headline} <span className={theme.date1Color}>{tpl.accentLine}</span>
              </>
            )}
          </h1>

          <p className={`font-sans text-zinc-100 font-bold leading-snug max-w-[94%] ${isStory ? 'text-[34px]' : isTweet ? 'text-[24px]' : isSquare ? 'text-[25px]' : 'text-[29px]'}`}>
            {customSubtitle || tpl.body}
          </p>

          {tpl.pollA && tpl.pollB && (
            <div className={`w-full grid ${isTweet ? 'grid-cols-2' : 'grid-cols-1'} gap-3 mt-1 max-w-[96%]`}>
              <div className={`${isMinimal ? 'bg-black/75 border border-white/25' : theme.surfaceFrameClass} px-6 py-4 rounded-xl font-sans font-black uppercase tracking-wide text-white ${isStory ? 'text-[29px]' : isTweet ? 'text-[22px]' : isSquare ? 'text-[22px]' : 'text-[26px]'}`}>
                {tpl.pollA}
              </div>
              <div className={`${isMinimal ? 'bg-black/75 border border-white/25' : theme.surfaceFrameClass} px-6 py-4 rounded-xl font-sans font-black uppercase tracking-wide ${theme.date1Color} ${isStory ? 'text-[29px]' : isTweet ? 'text-[22px]' : isSquare ? 'text-[22px]' : 'text-[26px]'}`}>
                {tpl.pollB}
              </div>
            </div>
          )}

          {tpl.checklist && !isTweet && (
            <div className="w-full border-t border-white/20 pt-4 mt-1 flex flex-col gap-2.5 max-w-[96%]">
              {tpl.checklist.map((line, i) => (
                <div key={i} className={`font-sans font-black uppercase text-zinc-100 tracking-wide leading-tight ${isStory ? 'text-[30px]' : isSquare ? 'text-[22px]' : 'text-[26px]'}`}>
                  {line}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="w-full flex items-center justify-between gap-4 border-t border-white/20 pt-4 flex-wrap">
          <span className={`font-sans font-black uppercase tracking-[0.04em] ${theme.dmColor} ${isStory ? 'text-[31px]' : isTweet ? 'text-[24px]' : isSquare ? 'text-[23px]' : 'text-[27px]'}`}>
            {tpl.indirectCta}
          </span>
          <SocialHandleRow size={isSquare || isTweet ? 'sm' : 'md'} />
        </div>
      </div>
    </div>
  );
};

export default PovSuiteCard;
