import React from 'react';

import LOGO_URL from '../src/assets/images/logo_beardly.png';

interface Props {
  bgImage: string;
  isCensored?: boolean;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE';
  overlayStyle?: 'NONE' | 'RED' | 'DARK';
}

const AvatarFlyer: React.FC<Props> = ({ bgImage, isCensored, layoutSize = 'SQUARE', overlayStyle = 'RED' }) => {
  const isRed = overlayStyle === 'RED';

  return (
    <div className="w-full h-full relative overflow-hidden bg-black text-white flex items-center justify-center rounded-full border border-white/10 shadow-2xl">
      {/* Background Image Setup */}
      <div className="absolute inset-0 rounded-full overflow-hidden bg-black">
        <img crossOrigin="anonymous" src={bgImage} alt="Avatar" className={`w-full h-full object-cover object-center ${isRed ? 'opacity-70' : 'opacity-60 grayscale'}`} />
      </div>

      {!isCensored && <div className="absolute inset-0 bg-black/40 rounded-full" />}
      {isRed  && !isCensored && <div className="absolute inset-0 bg-red-900/30 rounded-full pointer-events-none" />}
      <div className="absolute inset-0 rounded-full pointer-events-none border border-white/5" />
      
      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-8">
         <div className="w-[60%] flex items-center justify-center overflow-hidden">
             <img crossOrigin="anonymous" src={LOGO_URL} alt="Logo" className="w-full h-auto object-contain" />
         </div>
      </div>
    </div>
  );
};

export default AvatarFlyer;
