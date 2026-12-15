import fs from 'fs';

const fixLayout3 = (filePath) => {
  let content = fs.readFileSync(filePath, 'utf8');

  // Move Middle Block downwards to avoid face
  content = content.replace(
      /className=\{\`absolute z-30 flex flex-col \$\{isSquare \? 'top-\[25%\] left-10 w-\[55%\]' : isStory \? 'top-\[24%\] left-14 w-\[55%\]' : 'top-\[24%\] left-12 w-\[55%\]'\}\`\}/,
      'className={`absolute z-30 flex flex-col ${isSquare ? \'top-[38%] left-10 w-[60%]\' : isStory ? \'top-[38%] left-14 w-[60%]\' : \'top-[38%] left-12 w-[60%]\'}`}'
  );

  // Increase "Hotel" and "ENCERRONA" sizes
  content = content.replace(
      /className=\{\`font-black uppercase tracking-widest text-white\/60 leading-none \$\{isSquare \? 'text-\[30px\]' : isStory \? 'text-\[50px\]' : 'text-\[40px\]'\} mb-1\`\}>Hotel<\/h1>/,
      'className={`font-black uppercase tracking-widest text-white/50 leading-none ${isSquare ? \'text-[38px]\' : isStory ? \'text-[60px]\' : \'text-[48px]\'} mb-1`}>HOTEL</h1>'
  );
  content = content.replace(
      /className=\{\`font-black text-red-600 uppercase leading-\[0\.85\] tracking-tighter drop-shadow-2xl \$\{isSquare \? 'text-\[75px\]' : isStory \? 'text-\[110px\]' : 'text-\[90px\]'\} mb-2\`\}>/,
      'className={`font-black text-red-600 uppercase leading-[0.80] tracking-tighter drop-shadow-2xl scale-y-110 origin-top ${isSquare ? \'text-[90px]\' : isStory ? \'text-[140px]\' : \'text-[115px]\'} mb-4`}>'
  );

  // Add filter to Miguel's photo
  content = content.replace(
      /<div className="absolute inset-x-0 bottom-0 h-1\/2 bg-gradient-to-t from-red-600\/30 to-transparent mix-blend-overlay"><\/div>/,
      '<div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-red-600/60 to-transparent mix-blend-overlay z-10"></div>\n                       <div className="absolute inset-0 bg-red-600/40 mix-blend-color pointer-events-none z-10"></div>\n                       <div className="absolute inset-0 bg-black/10 pointer-events-none z-10"></div>'
  );
  
  content = content.replace(
      /className="relative w-full h-full object-contain object-bottom scale-\[1\.3\] scale-x-\[1\.35\] translate-y-\[3%\] group-hover:scale-\[1\.35\] group-hover:scale-x-\[1\.4\] transition-transform duration-1000 saturate-\[1\.2\] contrast-\[1\.05\] drop-shadow-\[0_20px_25px_rgba\(0,0,0,0\.95\)\]"/g,
      'className="relative w-full h-full object-contain object-bottom scale-[1.3] scale-x-[1.35] translate-y-[3%] group-hover:scale-[1.35] group-hover:scale-x-[1.4] transition-transform duration-1000 grayscale contrast-125 saturate-200 drop-shadow-[0_20px_25px_rgba(0,0,0,0.95)]"'
  );


  fs.writeFileSync(filePath, content);
};

fixLayout3('components/FlyerPrincipal.tsx');
fixLayout3('components/StoryFlyer.tsx');
console.log('Layout 3 fixed');
