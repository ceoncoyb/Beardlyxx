import fs from 'fs';

const fixAllFlyers = () => {
  const filePaths = ['components/FlyerPrincipal.tsx', 'components/StoryFlyer.tsx'];
  
  filePaths.forEach(filePath => {
    let content = fs.readFileSync(filePath, 'utf8');

    // 1. Lower Middle Content Group significantly to avoid face
    content = content.replace(
        /className=\{\`absolute z-30 flex flex-col \$\{isSquare \? 'top-\[38%\] left-10 w-\[60%\]' : isStory \? 'top-\[38%\] left-14 w-\[60%\]' : 'top-\[38%\] left-12 w-\[60%\]'\}\`\}/,
        'className={`absolute z-30 flex flex-col ${isSquare ? \'top-[48%] left-10 w-[60%]\' : isStory ? \'top-[48%] left-14 w-[60%]\' : \'top-[48%] left-12 w-[60%]\'}`}'
    );

    // 2. Titles Refinement
    content = content.replace(
        /className=\{\`font-black uppercase tracking-widest text-white\/50 leading-none \$\{isSquare \? 'text-\[38px\]' : isStory \? 'text-\[60px\]' : 'text-\[48px\]'\} mb-1\`\}>HOTEL<\/h1>/,
        'className={`font-black uppercase tracking-widest text-white/40 leading-none ${isSquare ? \'text-[42px]\' : isStory ? \'text-[70px]\' : \'text-[56px]\'} mb-1`}>HOTEL</h1>'
    );
    content = content.replace(
        /className=\{\`font-black text-red-600 uppercase leading-\[0\.80\] tracking-tighter drop-shadow-2xl scale-y-110 origin-top \$\{isSquare \? 'text-\[90px\]' : isStory \? 'text-\[140px\]' : 'text-\[115px\]'\} mb-4\`\}>/,
        'className={`font-black text-red-600 uppercase leading-[0.75] tracking-tighter drop-shadow-2xl scale-y-125 origin-top ${isSquare ? \'text-[100px]\' : isStory ? \'text-[160px]\' : \'text-[130px]\'} mb-6`}>'
    );

    // 3. Pricing Updates & Missing Text
    // Individual Block
    content = content.replace(
        /<span className=\{\`text-white font-display font-black \$\{isSquare \? 'text-\[45px\]' : isStory \? 'text-\[80px\]' : 'text-\[65px\]'\} tracking-tighter\`\}>S\/20<\/span>/,
        `<span className={\`text-white font-display font-black \${isSquare ? 'text-[45px]' : isStory ? 'text-[80px]' : 'text-[65px]'} tracking-tighter\`}>S/20</span>
                     <div className="flex flex-col ml-4 border-l border-white/20 pl-4">
                        <span className="text-red-500 font-bold text-xs md:text-sm tracking-widest uppercase">PREVENTA</span>
                        <span className="text-white/40 font-bold text-[10px] md:text-xs tracking-widest uppercase">S/30 LUEGO</span>
                     </div>`
    );
    
    // Remove the old PREVENTA span
    content = content.replace(
        /<div className="flex flex-col">\s*<span className=\{\`text-red-500 font-black tracking-tight uppercase \$\{isSquare \? 'text-\[16px\]' : isStory \? 'text-\[28px\]' : 'text-\[22px\]'\}\`\}>PREVENTA<\/span>\s*<\/div>/,
        ''
    );

    // Dúo Block Text
    content = content.replace(
        /<span className=\{\`text-white\/60 font-black tracking-tight uppercase leading-none \$\{isSquare \? 'text-\[14px\]' : isStory \? 'text-\[30px\]' : 'text-\[24px\]'\}\`\}>\s*\(🍃 O ⚪\)\s*<\/span>/,
        `<div className="flex flex-col">
                           <span className={\`text-white/80 font-black tracking-tight uppercase leading-none \${isSquare ? 'text-[14px]' : isStory ? 'text-[30px]' : 'text-[24px]'}\`}>(🍃 O ⚪)</span>
                           <span className="text-white/40 font-bold text-[10px] md:text-xs tracking-widest uppercase mt-1">REVELA MAPA: 9PM</span>
                        </div>`
    );

    // Add Special Note near the end of Prices Block
    content = content.replace(
        /<\/div>\s*<\/div>\s*<\/div>\s*\{ \/\* Contact/,
        `</div>
               <div className="mt-8 flex flex-col gap-1 border-l-2 border-red-600/50 pl-4 py-1">
                  <span className="text-red-600 font-black text-[12px] md:text-[18px] tracking-[0.2em] uppercase leading-none">
                     SÓLO DULCES (ADICIONALES) O LUEGO DEL 30/04
                  </span>
                  <span className="text-white/30 font-bold text-[10px] md:text-[14px] tracking-widest uppercase">
                     RECUERDA: RECEPCIÓN COBRA S/10 EXTRAS AL INGRESAR
                  </span>
               </div>
            </div>
         </div>
         {/* Contact`
    );

    // 4. Guest Image Filters (Dynamic)
    content = content.replace(
        /src="https:\/\/i\.ibb\.co\/C50g6t23\/1000456761-removebg-preview-1\.png" alt="Guest" className="relative w-full h-full object-contain object-bottom scale-\[1\.3\] scale-x-\[1\.35\] translate-y-\[3%\] group-hover:scale-\[1\.35\] group-hover:scale-x-\[1\.4\] transition-transform duration-1000 grayscale contrast-125 saturate-200 drop-shadow-\[0_20px_25px_rgba\(0,0,0,0\.95\)\]"/,
        'src="https://i.ibb.co/C50g6t23/1000456761-removebg-preview-1.png" alt="Guest" className={`relative w-full h-full object-contain object-bottom scale-[1.3] scale-x-[1.35] translate-y-[3%] group-hover:scale-[1.35] group-hover:scale-x-[1.4] transition-transform duration-1000 drop-shadow-[0_20px_25px_rgba(0,0,0,0.95)] ${overlayStyle === \'DARK\' ? \'grayscale contrast-125 brightness-75\' : overlayStyle === \'RED\' ? \'grayscale contrast-150 saturate-200 brightness-90\' : \'saturate-[1.2] contrast-[1.1]\'}`}'
    );

    // Dynamic color overlays for guest image
    content = content.replace(
        /<div className="absolute inset-x-0 bottom-0 h-1\/2 bg-gradient-to-t from-red-600\/60 to-transparent mix-blend-overlay z-10"><\/div>\s*<div className="absolute inset-0 bg-red-600\/40 mix-blend-color pointer-events-none z-10"><\/div>\s*<div className="absolute inset-0 bg-black\/10 pointer-events-none z-10"><\/div>/,
        `{overlayStyle === 'RED' && (
                          <>
                             <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-red-600/60 to-transparent mix-blend-overlay z-10"></div>
                             <div className="absolute inset-0 bg-red-900/40 mix-blend-color pointer-events-none z-10"></div>
                          </>
                       )}
                       {overlayStyle === 'DARK' && (
                          <>
                             <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent z-10"></div>
                             <div className="absolute inset-0 bg-zinc-900/40 mix-blend-multiply pointer-events-none z-10"></div>
                          </>
                       )}
                       {overlayStyle === 'NONE' && (
                          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                       )}`
    );

    fs.writeFileSync(filePath, content);
  });

  // 5. Update CountdownFlyer
  let countdownContent = fs.readFileSync('components/CountdownFlyer.tsx', 'utf8');
  countdownContent = countdownContent.replace(
      /interface Props \{[\s\S]*?bgImage: string;[\s\S]*?\}/,
      `interface Props {
  bgImage: string;
  isCensored?: boolean;
  timeValue?: string;
  timeUnit?: string;
  layoutSize?: 'FEED' | 'STORY' | 'SQUARE';
  overlayStyle?: 'NONE' | 'RED' | 'DARK';
}`
  );
  countdownContent = countdownContent.replace(
      /const CountdownFlyer: React\.FC<Props> = \(\{ bgImage, isCensored, timeValue = '0', timeUnit = 'DIAS', layoutSize = 'FEED' \}\) => \{/,
      `const CountdownFlyer: React.FC<Props> = ({ bgImage, isCensored, timeValue = '0', timeUnit = 'DIAS', layoutSize = 'FEED', overlayStyle = "RED" }) => {`
  );
  // Add overlay style logic to Countdown
  countdownContent = countdownContent.replace(
      /<div className="absolute inset-0 bg-black">\s*<img src=\{bgImage\} alt="Background" className="absolute inset-0 w-full h-full object-cover object-center" \/>\s*<\/div>/,
      `<div className="absolute inset-0 bg-black">
        <img 
            src={bgImage} 
            alt="Background" 
            className={\`absolute inset-0 w-full h-full object-cover object-center opacity-80 \${overlayStyle === 'DARK' ? 'grayscale' : overlayStyle === 'RED' ? 'mix-blend-luminosity grayscale' : ''}\`} 
        />
        {overlayStyle === 'RED' && (
            <div className="absolute inset-0 bg-red-900/60 mix-blend-color" />
        )}
      </div>`
  );
  fs.writeFileSync('components/CountdownFlyer.tsx', countdownContent);

  // 6. Update MenuPassesFlyer
  let menuPassesContent = fs.readFileSync('components/MenuPassesFlyer.tsx', 'utf8');
  menuPassesContent = menuPassesContent.replace(
      /<span className=\{\`text-red-500 font-black uppercase tracking-widest \$\{isSquare \? 'text-\[16px\]' : isStory \? 'text-\[24px\]' : 'text-\[20px\]'\}\`\}>SÓLO ACCESO • HASTA 30\/4<\/span>/,
      '<span className={`text-red-500 font-black uppercase tracking-widest ${isSquare ? \'text-[16px]\' : isStory ? \'text-[24px]\' : \'text-[20px]\'}`}>S/30 POST-PREVENTA</span>'
  );
  fs.writeFileSync('components/MenuPassesFlyer.tsx', menuPassesContent);

  // 7. Update App.tsx to pass overlayStyle to Countdown
  let appContent = fs.readFileSync('App.tsx', 'utf8');
  appContent = appContent.replace(
    /case 'COUNTDOWN': return <CountdownFlyer bgImage=\{bgImage\} isCensored=\{isCensored\} timeValue=\{countdownValue\.toString\(\)\} timeUnit=\{countdownUnit\.toUpperCase\(\)\} layoutSize=\{currentSize\} \/>;/,
    "case 'COUNTDOWN': return <CountdownFlyer bgImage={bgImage} isCensored={isCensored} timeValue={countdownValue.toString()} timeUnit={countdownUnit.toUpperCase()} layoutSize={currentSize} overlayStyle={overlayStyle} />;"
  );
  fs.writeFileSync('App.tsx', appContent);

  console.log('All flyers fixed with dynamic positioning, filters, and updated pricing.');
};

fixAllFlyers();
