import React from 'react';
import BackgroundLayer from './BackgroundLayer';
import SocialHandleRow from './SocialHandleRow';
import { getPosterTheme, DesignVariantId, LayoutVariantId, OverlayStyleId } from './themePalette';
import { X_THREAD_CARDS_REDESIGNED, XThreadCardData } from '../src/editorialContent';
import LOGO_URL from '../src/assets/images/logo_beardly.png';

export type { XThreadCardData };
export const X_THREAD_CARDS = X_THREAD_CARDS_REDESIGNED;

interface Props {
  bgImage: string;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE' | 'TWEET';
  overlayStyle?: OverlayStyleId;
  designVariant?: DesignVariantId;
  layoutMode?: LayoutVariantId;
  cardIndex?: number;
}

const XVisualThreadCard: React.FC<Props> = ({
  bgImage,
  isCensored = false,
  layoutSize = 'FEED',
  overlayStyle = 'DARK',
  designVariant = 1,
  layoutMode = 'EDITORIAL',
  cardIndex = 0,
}) => {
  const theme = getPosterTheme(designVariant, overlayStyle);
  const card = X_THREAD_CARDS[cardIndex % X_THREAD_CARDS.length];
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
      <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/72 to-black/45 pointer-events-none z-10" />

      {!isMinimal && (
        <>
          <div className={`hidden sm:flex absolute ${isSquare ? 'left-3' : 'left-4'} inset-y-12 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-up font-mono tabular-nums font-black uppercase tracking-[0.14em] ${theme.date1Color} opacity-95 poster-stroke-sm ${isStory ? 'text-[34px]' : isSquare ? 'text-[22px]' : 'text-[28px]'}`}>
              {card.step}
            </span>
            <div className="w-px flex-1 bg-white/25 my-4" />
          </div>
          <div className={`hidden sm:flex absolute ${isSquare ? 'right-3' : 'right-4'} inset-y-12 z-20 flex-col justify-between items-center pointer-events-none`}>
            <span className={`poster-vertical-down font-sans font-black uppercase tracking-[0.14em] text-white/85 poster-stroke-sm ${isStory ? 'text-[30px]' : isSquare ? 'text-[20px]' : 'text-[25px]'}`}>
              {card.pillar}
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
          <span className={`font-sans font-black tracking-[0.04em] uppercase ${theme.date1Color} ${isStory ? 'text-[30px]' : isTweet ? 'text-[23px]' : isSquare ? 'text-[22px]' : 'text-[26px]'}`}>
            {card.pillar}
          </span>
        </div>

        <div className={`my-auto flex flex-col items-start text-left ${isTweet ? 'gap-2.5 max-w-[92%]' : 'gap-4 max-w-[96%]'}`}>
          <h1
            className={`font-poster font-extrabold uppercase tracking-[0.01em] leading-[0.94] poster-stroke-lg text-white ${
              isTipo
                ? isStory ? 'text-[88px]' : isTweet ? 'text-[54px]' : isSquare ? 'text-[58px]' : 'text-[72px]'
                : isStory ? 'text-[76px]' : isTweet ? 'text-[46px]' : isSquare ? 'text-[50px]' : 'text-[62px]'
            }`}
          >
            {card.headline} <span className={theme.date1Color}>{card.highlight}</span>
          </h1>

          <blockquote className={`font-sans text-zinc-100 font-bold leading-snug ${isStory ? 'text-[34px]' : isTweet ? 'text-[24px]' : isSquare ? 'text-[25px]' : 'text-[29px]'}`}>
            “{card.quote}”
          </blockquote>

          <div className={`w-full border-t border-white/20 pt-3.5 font-sans font-black uppercase tracking-[0.02em] text-zinc-100 ${isStory ? 'text-[28px]' : isTweet ? 'text-[22px]' : isSquare ? 'text-[21px]' : 'text-[25px]'}`}>
            {card.subline}
          </div>
        </div>

        <div className="w-full flex items-center justify-between gap-4 border-t border-white/20 pt-4 flex-wrap">
          <span className={`font-sans font-black uppercase tracking-[0.04em] ${theme.dmColor} ${isStory ? 'text-[31px]' : isTweet ? 'text-[24px]' : isSquare ? 'text-[23px]' : 'text-[27px]'}`}>
            {card.cta}
          </span>
          <SocialHandleRow size={isSquare || isTweet ? 'sm' : 'md'} />
        </div>
      </div>
    </div>
  );
};

export default XVisualThreadCard;
