import React from 'react';

import LOGO_URL from '../src/assets/images/logo_beardly.png';

interface Props {
  bgImage: string;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE' | 'TWEET';
  overlayStyle?: 'NONE' | 'RED' | 'DARK';
}

const CoverFlyer: React.FC<Props> = ({ bgImage, layoutSize = 'FEED' }) => {
  const isSquare = layoutSize === 'SQUARE';
  const isStory = layoutSize === 'STORY';
  const isTweet = layoutSize === 'TWEET';

  const titleSize = isTweet ? 'text-[120px]' : isStory ? 'text-[140px]' : 'text-[100px]';

  return (
    <div className="w-full h-full relative overflow-hidden bg-zinc-950 text-white font-sans flex items-center justify-center">
      
      {/* Heavy Texture */}
      <div className="absolute inset-0 z-50 pointer-events-none mix-blend-overlay opacity-20 noise" />

      {/* Background Image Setup */}
      <div className="absolute inset-0 bg-black">
        <img crossOrigin="anonymous" 
          src={bgImage} 
          alt="Cover" 
          className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125 brightness-[0.6]" 
        />
      </div>

      <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/40`} />
      
      {/* Content */}
      <div className={`relative z-10 w-full h-full flex flex-col justify-center items-center text-center ${isSquare ? 'px-16 py-16' : isStory ? 'px-16 py-20' : 'px-16 py-16'}`}>
         
         {/* Logo */}
         <div className={`${isSquare ? 'w-[150px]' : isStory ? 'w-[200px]' : isTweet ? 'w-[220px]' : 'w-[200px]'} opacity-80 mb-8 filter brightness-0 invert sepia-[0.2] hue-rotate-[80deg]`}>
            <img crossOrigin="anonymous" src={LOGO_URL} alt="Logo" className="w-full h-auto object-contain" />
         </div>

         <div className={`flex ${isTweet ? 'flex-row gap-6 items-baseline' : 'flex-col items-center'} leading-[0.8] tracking-tighter`}>
            <h1 className={`${titleSize} font-black italic text-white`}>MACHO</h1>
            <h1 className={`${titleSize} font-black italic text-red-700 drop-shadow-lg`}>
               HOTEL
            </h1>
         </div>

         <div className={`text-white font-black tracking-[0.3em] uppercase ${isSquare ? 'text-base mt-8' : isStory ? 'text-[24px] mt-12' : isTweet ? 'text-[22px] mt-6' : 'text-[18px] mt-10'}`}>
            15/08 • 7PM–7AM
         </div>
      </div>
    </div>
  );
};

export default CoverFlyer;
