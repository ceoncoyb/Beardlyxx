import fs from 'fs';

const fixFlyerLayouts = (filePath) => {
    let content = fs.readFileSync(filePath, 'utf8');

    // Add motion import
    if (!content.includes("import { motion } from 'motion/react'")) {
        content = "import { motion } from 'motion/react';\n" + content;
    }

    // Fix Guest Section Overlap - Reduce height/scale for Story
    content = content.replace(
        /className=\{\`relative mt-6 group \$\{isSquare \? 'w-\[180px\]' : isStory \? 'w-\[320px\]' : 'w-\[240px\]'\}\`\}/,
        'className={`relative mt-4 group ${isSquare ? \'w-[160px]\' : isStory ? \'w-[280px]\' : \'w-[220px]\'}`}'
    );

    // Dynamic Top Positioning to avoid face/guest section
    content = content.replace(
        /className=\{\`absolute z-30 flex flex-col \$\{isSquare \? 'top-\[48%\] left-10 w-\[60%\]' : isStory \? 'top-\[48%\] left-14 w-\[60%\]' : 'top-\[48%\] left-12 w-\[60%\]'\}\`\}/,
        'className={`absolute z-30 flex flex-col ${isSquare ? \'top-[45%] left-10 w-[60%]\' : isStory ? \'top-[52%] left-10 right-10 w-auto items-center text-center\' : \'top-[50%] left-12 w-[60%]\'}`}'
    );

    // If Story, adjust alignment of titles
    content = content.replace(
        /className="flex flex-col leading-none tracking-tighter"/,
        'className={`flex flex-col leading-none tracking-tighter ${isStory ? \'items-center\' : \'\'}`}'
    );
    
    // Fix price block alignment for Story
    content = content.replace(
        /className=\{\`flex flex-col \$\{isSquare \? 'mt-8 gap-4 w-full' : isStory \? 'mt-12 gap-6 w-full' : 'mt-10 gap-5 w-full'\}\`\}/,
        'className={`flex flex-col ${isSquare ? \'mt-8 gap-4 w-full\' : isStory ? \'mt-8 gap-4 w-full max-w-md\' : \'mt-10 gap-5 w-full\'}`}'
    );

    // Add motion to Titles for "Pregnancia"
    content = content.replace(
        /<h1 className=\{\`font-black text-red-600 uppercase leading-\[0\.75\] tracking-tighter drop-shadow-2xl scale-y-125 origin-top \$\{isSquare \? 'text-\[100px\]' : isStory \? 'text-\[160px\]' : 'text-\[130px\]'\} mb-6\`\}>/,
        '<motion.h1 initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: "easeOut" }} className={`font-black text-red-600 uppercase leading-[0.75] tracking-tighter drop-shadow-2xl scale-y-125 origin-top ${isSquare ? \'text-[100px]\' : isStory ? \'text-[130px]\' : \'text-[130px]\'} mb-6`}>'
    );
    content = content.replace('</h1>', '</motion.h1>');

    // Add "VIBRATION" / Breathing to price blocks
    content = content.replace(
        /className="flex items-center gap-4 bg-white\/5 backdrop-blur-xl p-4 px-6 rounded-2xl border border-white\/10 relative overflow-hidden"/g,
        'className="flex items-center gap-4 bg-white/10 backdrop-blur-2xl p-4 px-6 rounded-3xl border border-white/20 relative overflow-hidden shadow-2xl"'
    );

    // Wrap price blocks in motion (simplified search)
    // Actually just add a motion pulse to the price text
    content = content.replace(
        /className=\{\`text-white font-display font-black \$\{isSquare \? 'text-\[45px\]' : isStory \? 'text-\[80px\]' : 'text-\[65px\]'\} tracking-tighter\`\}>/g,
        'className={`text-white font-display font-black min-w-max ${isSquare ? \'text-[45px]\' : isStory ? \'text-[70px]\' : \'text-[65px]\'} tracking-tighter`}>'
    );

    fs.writeFileSync(filePath, content);
};

fixFlyerLayouts('components/FlyerPrincipal.tsx');
fixFlyerLayouts('components/StoryFlyer.tsx');
console.log('Layouts optimized for Story and impact.');
