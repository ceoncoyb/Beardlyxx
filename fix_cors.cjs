const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // A quick replacement for all <img tags to add crossOrigin="anonymous" if missing
      // This regex matches <img and then checks if crossOrigin is already there. If not, adds it.
      let newContent = content.replace(/<img(?![^>]*crossOrigin="anonymous")/g, '<img crossOrigin="anonymous"');
      
      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent);
        console.log('Fixed', fullPath);
      }
    }
  }
}

processDir('./components');
processDir('./App.tsx');
