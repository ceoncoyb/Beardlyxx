import fs from 'fs';
import path from 'path';

let content = fs.readFileSync('components/MenuPassesFlyer.tsx', 'utf-8');

// (HASTA 08/05)
content = content.replace(/<span className=\{`text-white font-black uppercase[\s\S]*?\(HASTA 08\/05\)<\/span>/g, '<span className="text-[#FFCF00] font-black uppercase text-xl md:text-3xl tracking-[0.2em] mb-6 shadow-black drop-shadow-md text-center">(HASTA 08/05)</span>');

// c/u
content = content.replace(/<span className=\{`\$\{isStory \? 'text-4xl' : 'text-xl md:text-2xl'\} font-black mt-auto text-white ml-2`\}>c\/u<\/span>/g, '<span className="text-4xl md:text-6xl font-black mt-auto text-white ml-2 drop-shadow-md">c/u</span>');

fs.writeFileSync('components/MenuPassesFlyer.tsx', content, 'utf-8');

// For StoryFlyer, check if it's fine.
let storyContent = fs.readFileSync('components/StoryFlyer.tsx', 'utf-8');
storyContent = storyContent.replace(/text-xl md:text-2xl lg:text-3xl/g, 'text-xl md:text-3xl');
storyContent = storyContent.replace(/text-2xl md:text-3xl lg:text-4xl/g, 'text-2xl md:text-3xl');
fs.writeFileSync('components/StoryFlyer.tsx', storyContent, 'utf-8');

console.log('Fixed MenuPassesFlyer and StoryFlyer styles applied manually');
