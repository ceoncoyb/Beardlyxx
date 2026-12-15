import fs from 'fs';

const finalPolish = () => {
  // 1. UPDATE FLYERPRINCIPAL & STORYFLYER FOR VISIBILITY & MOTION
  const flyers = ['components/FlyerPrincipal.tsx', 'components/StoryFlyer.tsx'];
  flyers.forEach(fp => {
    let content = fs.readFileSync(fp, 'utf8');
    
    // Add explicitly visible pricing note in a higher z-index block
    const pricingNote = `
               <motion.div 
                 initial={{ x: -20, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 transition={{ delay: 1, duration: 0.5 }}
                 className="mt-6 flex flex-col gap-1 border-l-4 border-red-600 pl-4 py-2 bg-red-600/5 backdrop-blur-sm"
               >
                  <span className="text-red-500 font-black text-[14px] md:text-[20px] tracking-[0.10em] uppercase leading-none">
                     SÓLO DULCES (OPCIONALES) • PREVENTA
                  </span>
                  <span className="text-white font-bold text-[10px] md:text-[14px] tracking-[0.15em] uppercase opacity-60">
                     S/40 INDIVIDUAL (0.5G) • S/35 DÚO (1G) • HASTA 30/04
                  </span>
               </motion.div>`;
    
    if (!content.includes('SÓLO DULCES')) {
        // Use the comment as anchor
        content = content.replace('            </div>\n\n\n         </div>', pricingNote + '\n            </div>\n\n\n         </div>');
    }

    // Enhance RED overlay style to be more "Aggressive"
    content = content.replace('bg-red-900/60', 'bg-red-600/70');
    
    fs.writeFileSync(fp, content);
  });

  // 2. UPDATE COUNTDOWNFLYER WITH STATES
  let countdown = fs.readFileSync('components/CountdownFlyer.tsx', 'utf8');
  if (!countdown.includes('motion')) {
      countdown = "import { motion } from 'motion/react';\n" + countdown;
  }
  
  // Replace the rendering of the timer with something more aggressive
  countdown = countdown.replace(
      /<span className=\{\`font-display font-black text-white leading-none \$\{isSquare \? 'text-\[180px\]' : isStory \? 'text-\[350px\]' : 'text-\[250px\]'\}\`\}>\s*\{timeValue\}\s*<\/span>/,
      `<motion.span 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className={\`font-display font-black text-white leading-none \${isSquare ? 'text-[180px]' : isStory ? 'text-[350px]' : 'text-[250px]'} drop-shadow-[0_0_50px_rgba(220,38,38,0.5)]\`}
        >
          {timeValue}
        </motion.span>`
  );

  fs.writeFileSync('components/CountdownFlyer.tsx', countdown);

  console.log('Final polish and visibility fixes applied.');
};

finalPolish();
