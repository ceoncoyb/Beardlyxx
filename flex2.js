import fs from 'fs';

let code = fs.readFileSync('App.tsx', 'utf-8');

// Replace "activos y versátiles" sentences where applicable
code = code.replace(/\\nSolo \*activos y versátiles\*\./g, '');
code = code.replace(/Solo activos y versátiles\.\\n/g, '');
code = code.replace(/Solo \*activos y versátiles\*\.\\n/g, '');
code = code.replace(/Perfiles 100% activos y versátiles\./g, '');
code = code.replace(/\\nSolo activos y versátiles\./g, '');
code = code.replace(/Activos y versátiles participativos\./g, '');
code = code.replace(/Velludos Activos y versátiles/g, 'Velludos');

// Fix "🍬 aparte (según stock)" to match the door pricing logic
code = code.replace(/🍬 aparte \(según stock\)/g, 'costo entrada + dulce separado');

fs.writeFileSync('App.tsx', code);
console.log('App.tsx updated');
