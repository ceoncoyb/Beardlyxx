const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));

for (let file of files) {
  const filePath = path.join(componentsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // We want to pass a prop or use isCensored to remove grayscale/opacity effects from background images.
  
  // 1) Replace fixed opacities on img and backgrounds with a condition based on isCensored:
  // e.g. opacity-40 -> ${isCensored ? 'opacity-100' : 'opacity-40'}
  // But doing a general regex is risky, let's target the exact image classes.
  
  // The user says "no blurrees ni oscurezca".
  // If we just add "opacity-100 filter-none" to the img when isCensored is true, and hide the black overlays.
  
  const modified = content
    // Find absolute inset-0 bg-black overlays that darken, and hide them if censored
    .replace(/<div className="(?:absolute inset-0 bg-black\/[0-9]+|absolute inset-0 bg-gradient-to-[a-z] (from-[a-z0-9-\/]+)* (via-[a-z0-9-\/]+)* (to-[a-z0-9-\/]+)*).*?" \/>/g, (match) => {
      if (match.includes('pointer-events-none') || match.includes('bg-[radial-gradient')) {
         if (!match.includes('isCensored')) {
            return `{!isCensored && ${match}}`;
         }
      }
      return match;
    })
    // For images with opacity:
    .replace(/className=\{`([^`]*opacity-[0-9]+[^`]*)`\}/g, (match, p1) => {
       if (match.includes('isCensored')) return match; // already handled
       if (p1.includes('absolute inset-0') && p1.includes('object-cover')) {
          // It's a background image!
          return `className={\`\${isCensored ? 'opacity-100 grayscale-0 brightness-100 contrast-100 sepia-0' : '${p1.replace(/\'/g, "\\'")}'}\`}`;
       }
       return match;
    })
    .replace(/className="([^"]*absolute inset-0[^"]*opacity-[0-9]+[^"]*)"/g, (match, p1) => {
       if (match.includes('bgImage') || p1.includes('object-cover') || p1.includes('bg-cover')) {
          return `className={\`\${isCensored ? 'opacity-100 grayscale-0 brightness-100 contrast-100 sepia-0' : '${p1}'}\`}`;
       }
       return match;
    });

  if (modified !== content) {
    fs.writeFileSync(filePath, modified, 'utf8');
    console.log(`Updated ${file}`);
  }
}
