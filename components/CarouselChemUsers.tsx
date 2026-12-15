import React from 'react';
import EditorialCarouselFrame, { CreativeEditorialSlide } from './EditorialCarouselFrame';
import { CAROUSEL_AFTER_SESIONES } from '../src/editorialContent';
import { LayoutVariantId, OverlayStyleId } from './themePalette';
import { PeruCampaignState } from '../src/campaignData';

interface Props {
  slideIndex: number;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE' | 'TWEET';
  overlayStyle?: OverlayStyleId;
  customBgImage?: string;
  designVariant?: number;
  layoutMode?: LayoutVariantId;
  fontScale?: number;
  showSafeZones?: boolean;
  isCensored?: boolean;
  slidesOverride?: CreativeEditorialSlide[];
  roleTarget?: 'ACTIVOS' | 'PASIVOS';
  peruState?: PeruCampaignState;
  onSelectSlide?: (index: number) => void;
}

export const CarouselChemUsers: React.FC<Props> = ({
  slideIndex = 0,
  layoutSize = 'FEED',
  overlayStyle = 'DARK',
  customBgImage,
  designVariant = 1,
  layoutMode = 'EDITORIAL',
  fontScale = 1,
  showSafeZones = false,
  isCensored = false,
  slidesOverride,
  onSelectSlide,
}) => {
  return (
    <EditorialCarouselFrame
      seriesTitle={CAROUSEL_AFTER_SESIONES.seriesLabel}
      slides={slidesOverride && slidesOverride.length > 0 ? slidesOverride : CAROUSEL_AFTER_SESIONES.slides}
      slideIndex={slideIndex}
      layoutSize={layoutSize}
      overlayStyle={overlayStyle}
      customBgImage={customBgImage}
      designVariant={designVariant}
      layoutMode={layoutMode}
      fontScale={fontScale}
      showSafeZones={showSafeZones}
      isCensored={isCensored}
      onSelectSlide={onSelectSlide}
    />
  );
};

export default CarouselChemUsers;
