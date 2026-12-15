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
  
  // 1. Remove clipPath
  data = data.replace(/clipPath:\s*'inset\(0\s+0\s+35%\s+0\)',?/g, '');
  
  // 2. Adjust Logo size
  data = data.replace(/w-\[120px\] md:w-\[150px\] h-\[40px\] md:h-\[50px\] opacity-90/g, 'opacity-100 ${isSquare ? "w-[180px] h-[70px]" : isStory ? "w-[280px] h-[100px]" : "w-[240px] h-[85px]"}');
  
  // 3. Update CTA Styles
  data = data.replace(
      /bg-red-600\/95 hover:bg-red-700 text-white font-black tracking-\[0\.15em\] uppercase transition-colors shadow-\[0_-15px_40px_-5px_rgba\(220,38,38,0\.4\)\] \$\{isSquare \? 'text-\[26px\] py-6' : isStory \? 'text-\[45px\] py-10' : 'text-\[36px\] py-8'\}/g,
      "bg-red-600 hover:bg-red-500 text-white font-black tracking-[0.2em] uppercase transition-all shadow-[0_0_60px_10px_rgba(220,38,38,0.6)] border-t-8 border-red-500 ${isSquare ? 'text-[28px] py-6' : isStory ? 'text-[50px] py-12' : 'text-[40px] py-8'}"
  );
  
  // 4. Update CTA Text to have fires
  data = data.replace(
      />\s*(RESERVA AL DM|INFO \/ RESERVA|RESERVA AHORA)(.*?)\s*<\/a>/g,
      ">🔥 INFO/RESERVA$2 🔥</a>"
  );
  
  fs.writeFileSync(p, data);
});
console.log('done');
