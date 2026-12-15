import fs from 'fs';

const files = [
  'AvatarFlyer.tsx',
  'CountdownFlyer.tsx',
  'CoverFlyer.tsx',
  'LocationFlyer.tsx',
  'MenuDulcesFlyer.tsx',
  'MenuPassesFlyer.tsx',
  'MenuFlyer.tsx',
  'StoryFlyer.tsx',
  'FlyerPrincipal.tsx',
  'GuestFlyer.tsx'
];

const NEW_BADGE = `              {/* Editorial Semi-Badge / New Date */}
              <div className="flex flex-col items-end">
                 <div className="flex items-center gap-1.5 md:gap-2">
                    <div className={\`flex flex-col text-white font-bold leading-[0.8] tracking-wider \${isSquare ? 'text-[14px]' : isStory ? 'text-[24px]' : 'text-[18px]'}\`}>
                       <span>S</span>
                       <span>Á</span>
                       <span>B</span>
                    </div>
                    <div className="flex flex-col justify-center items-start leading-[0.8]">
                       <span className={\`text-red-600 font-display font-black \${isSquare ? 'text-[60px]' : isStory ? 'text-[100px]' : 'text-[75px]'}\`}>02</span>
                       <span className={\`text-white font-black tracking-widest lowercase ml-1 \${isSquare ? 'text-[22px] mt-[-5px]' : isStory ? 'text-[38px] mt-[-10px]' : 'text-[30px] mt-[-8px]'}\`}>mayo</span>
                    </div>
                 </div>
                 <div className={\`flex flex-col items-end border-r-[3px] border-red-600/60 pr-3 mt-3 \${isSquare ? 'space-y-1' : 'space-y-1.5'}\`}>
                    <span className={\`text-white font-bold tracking-[0.1em] uppercase \${isSquare ? 'text-[14px]' : isStory ? 'text-[22px]' : 'text-[18px]'}\`}>11PM – 5AM</span>
                    <span className={\`text-white/80 font-medium tracking-[0.1em] uppercase flex items-center gap-1.5 \${isSquare ? 'text-[14px]' : isStory ? 'text-[22px]' : 'text-[18px]'}\`}>
                       <svg className="w-5 h-5 md:w-7 md:h-7 text-red-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                       ZONA MEGAPLAZA
                    </span>
                 </div>
              </div>`;

files.forEach(f => {
  const p = `./components/${f}`;
  if (!fs.existsSync(p)) return;
  
  let data = fs.readFileSync(p, 'utf8');
  
  // Try to replace standard date format
  const oldBadgeRegex = /\{\/\*\s*Editorial Semi-Badge\s*\*\/\}\s*<div className=\{`flex flex-col text-right(.*?)\s*<\/div>/s;
  
  if (data.match(oldBadgeRegex)) {
      data = data.replace(oldBadgeRegex, NEW_BADGE);
      fs.writeFileSync(p, data);
      console.log('Updated', f);
  } else {
      console.log('Badge not found in', f);
  }
});
