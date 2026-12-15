import fs from 'fs';

const fixLayout2 = (filePath) => {
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix Titles
  // Find Middle Content Group to Prices
  content = content.replace(
      /<h1 className=\{\`font-light text-white\/40 leading-\[0\.8\] scale-x-50 origin-\[0_0\] \$\{isSquare \? 'text-\[60px\]' : isStory \? 'text-\[100px\]' : 'text-\[80px\]'\} w-max\`\}>HOTEL<\/h1>/,
      '<h1 className={`font-black uppercase tracking-widest text-white/60 leading-none ${isSquare ? \'text-[30px]\' : isStory ? \'text-[50px]\' : \'text-[40px]\'} mb-1`}>Hotel</h1>'
  );

  content = content.replace(
      /<h1 className=\{\`font-black text-red-600 leading-\[0\.8\] tracking-tighter origin-\[0_0\] drop-shadow-2xl scale-x-\[0\.55\] \$\{isSquare \? 'text-\[70px\]' : isStory \? 'text-\[120px\]' : 'text-\[90px\]'\} w-max -ml-1\`\}>\n\s*ENCERRONA\n\s*<\/h1>/,
      '<h1 className={`font-black text-red-600 uppercase leading-[0.85] tracking-tighter drop-shadow-2xl ${isSquare ? \'text-[75px]\' : isStory ? \'text-[110px]\' : \'text-[90px]\'} mb-2`}>\n                  ENCERRONA\n               </h1>'
  );

  // Fix absolute positioning of middle content to avoid overlapping the image on smaller screens
  content = content.replace(
      /<div className=\{\`absolute z-30 flex flex-col \$\{isSquare \? 'top-\[22%\] left-10 right-10' : isStory \? 'top-\[24%\] left-14 right-14' : 'top-\[22%\] left-12 right-12'\}\`\}>/,
      '<div className={`absolute z-30 flex flex-col ${isSquare ? \'top-[25%] left-10 w-[55%]\' : isStory ? \'top-[24%] left-14 w-[55%]\' : \'top-[24%] left-12 w-[55%]\'}`}>'
  );

  // Change "mt-10 gap-4 max-w-[45%]" -> remove max-w since we limit parent
  content = content.replace(
      /className=\{\`flex flex-col \$\{isSquare \? 'mt-10 gap-4 max-w-\[45%\]' : 'mt-12 gap-8 max-w-\[55%\]'\}\`\}/,
      'className={`flex flex-col ${isSquare ? \'mt-8 gap-4 w-full\' : isStory ? \'mt-12 gap-6 w-full\' : \'mt-10 gap-5 w-full\'}`}'
  );

  // Bring button down
  content = content.replace(
      /className="w-full flex justify-center mt-auto z-50 relative pointer-events-auto pt-6"/,
      'className="w-full flex justify-center absolute bottom-0 left-0 right-0 z-50 pointer-events-auto p-10"'
  );

  // Fix padding logic of the parent so absolute bottom works properly
  content = content.replace(
      /<div className=\{\`relative z-20 w-full h-full flex flex-col justify-between \$\{isSquare \? 'p-10' : isStory \? 'py-20 px-14' : 'py-16 px-12'\}\`\}>/,
      '<div className={`relative z-20 w-full h-full flex flex-col justify-between p-10`}>'
  );

  // Fix button sizes
  content = content.replace(
      /className=\{\`inline-flex items-center justify-center bg-red-600 hover:bg-red-500 text-white font-black tracking-\[0\.2em\] uppercase transition-all shadow-\[0_15px_50px_rgba\(220,38,38,0\.5\)\] rounded-2xl border-t-\[4px\] border-white\/20 backdrop-blur-lg \$\{isSquare \? 'text-\[24px\] py-6 px-10 w-full' : isStory \? 'text-\[42px\] py-10 px-16 w-\[95%\]' : 'text-\[32px\] py-8 px-14 w-\[90%\]'\}\`\}/,
      'className={`inline-flex items-center justify-center bg-red-600 hover:bg-red-500 text-white font-black tracking-[0.2em] uppercase transition-all shadow-[0_15px_50px_rgba(220,38,38,0.5)] rounded-2xl border-t-[4px] border-white/20 backdrop-blur-lg ${isSquare ? \'text-[20px] py-5 px-8 w-full max-w-xl\' : isStory ? \'text-[32px] py-8 px-10 w-[90%] max-w-2xl\' : \'text-[28px] py-6 px-10 w-full max-w-2xl\'}`}'
  );

  // Adjust Right Guest Size to make room for text
  content = content.replace(
      /<div className=\{\`relative mt-8 group \$\{isSquare \? 'w-\[220px\]' : isStory \? 'w-\[380px\]' : 'w-\[300px\]'\}\`\}>/,
      '<div className={`relative mt-6 group ${isSquare ? \'w-[180px]\' : isStory ? \'w-[320px]\' : \'w-[240px]\'}`}'
  );

  // Fix Price values sizes so they fit better in their container
  content = content.replace(
      /text-\[55px\]/g,
      'text-[45px]'
  );
  content = content.replace(
      /text-\[100px\]/g,
      'text-[80px]'
  );
  content = content.replace(
      /text-\[85px\]/g,
      'text-[65px]'
  );

  fs.writeFileSync(filePath, content);
};

fixLayout2('components/FlyerPrincipal.tsx');
fixLayout2('components/StoryFlyer.tsx');
console.log('Layout fixed');
