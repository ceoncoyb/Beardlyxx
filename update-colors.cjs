const fs = require('fs');
const path = require('path');

const dir = path.join(process.cwd(), 'components');
const files = fs.readdirSync(dir);

const replacements = [
  { from: /text-cyan-400/g, to: 'text-zinc-200' },
  { from: /border-cyan-400/g, to: 'border-zinc-500' },
  { from: /bg-cyan-400/g, to: 'bg-zinc-600' },
  { from: /glow-text-blue/g, to: 'drop-shadow-lg' },
  { from: /glow-box-blue/g, to: 'shadow-2xl' },
  
  { from: /text-neon-pink/g, to: 'text-red-700' },
  { from: /border-neon-pink/g, to: 'border-red-900' },
  { from: /bg-neon-pink/g, to: 'bg-red-800' },
  { from: /hover:bg-fuchsia-400/g, to: 'hover:bg-red-700' },
  { from: /glow-text-pink/g, to: 'drop-shadow-lg' },
  { from: /glow-box-pink/g, to: 'shadow-2xl border border-red-900/50' },
  
  { from: /text-electric-purple/g, to: 'text-zinc-400' },
  { from: /border-electric-purple/g, to: 'border-zinc-700' },
  { from: /bg-electric-purple/g, to: 'bg-zinc-900' },
  { from: /glow-text-purple/g, to: 'drop-shadow-lg' },
  { from: /glow-box-purple/g, to: 'shadow-2xl border border-zinc-800' },
  
  { from: /text-purple-400/g, to: 'text-zinc-400' },
  { from: /border-purple-500\/40/g, to: 'border-zinc-700' },
  { from: /border-purple-500\/30/g, to: 'border-zinc-700' },
  { from: /shadow-purple-900\/10/g, to: 'shadow-zinc-900/50' },
  { from: /border-purple-900\/40/g, to: 'border-zinc-800' },
  { from: /text-\[\#e1aaff\]/g, to: 'text-white' },
  
  { from: /glow-text/g, to: 'drop-shadow-md' }
];

files.forEach(file => {
  if (!file.endsWith('.tsx')) return;
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  let changed = false;
  replacements.forEach(({from, to}) => {
    if (content.match(from)) {
      content = content.replace(from, to);
      changed = true;
    }
  });
  
  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
  }
});
