import fs from 'fs';

const files = [
  'AvatarFlyer.tsx',
  'CountdownFlyer.tsx',
  'CoverFlyer.tsx',
  'LocationFlyer.tsx',
  'MenuDulcesFlyer.tsx',
  'MenuPassesFlyer.tsx',
  'MenuFlyer.tsx'
];

files.forEach(f => {
  const p = `./components/${f}`;
  if (!fs.existsSync(p)) return;
  
  let data = fs.readFileSync(p, 'utf8');
  
  const badStr = 'className="opacity-100 ${isSquare ? "w-[180px] h-[70px]" : isStory ? "w-[280px] h-[100px]" : "w-[240px] h-[85px]"} overflow-hidden relative"';
  const goodStr = 'className={`opacity-100 ${isSquare ? "w-[180px] h-[70px]" : isStory ? "w-[280px] h-[100px]" : "w-[240px] h-[85px]"} overflow-hidden relative`}';
  
  data = data.replace(badStr, goodStr);
  
  fs.writeFileSync(p, data);
});
console.log('done');
