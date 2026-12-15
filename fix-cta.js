import fs from 'fs';

let content = fs.readFileSync('components/MenuPassesFlyer.tsx', 'utf-8');
content = content.replace(
  /className="bg-black\/30 group-hover:bg-black\/10 px-6 py-1 rounded-full font-black tracking-\[0\.2em\] text-sm md:text-base "/g, 
  'className="bg-black/30 group-hover:bg-black/10 px-6 py-1.5 rounded-full font-black tracking-[0.2em] text-[1.2em] drop-shadow-lg text-white"'
);
content = content.replace(/bg-red-700/g, 'bg-[#990000]');

fs.writeFileSync('components/MenuPassesFlyer.tsx', content, 'utf-8');
console.log('Fixed MenuPassesFlyer CTA');
