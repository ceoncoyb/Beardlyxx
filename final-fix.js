import fs from 'fs';

const finalFix = (filePath) => {
    let content = fs.readFileSync(filePath, 'utf8');

    // Add Special Note if not present
    if (!content.includes('SÓLO DULCES (ADICIONALES)')) {
        const insertionPoint = 'ENCERRONA';
        // We find the end of the prices block
        // It ends with </div> repeated several times
        // I will look for the end of Block 2
        const block2End = 'REVELA MAPA: 9PM</span>';
        const searchStr = '</div>\n                    </div>\n                 </div>\n              </div>\n           </div>';
        
        // Let's use a more robust way to find the end of prices block
        if (content.includes(block2End)) {
            const extraText = `\n               <div className="mt-8 flex flex-col gap-1 border-l-2 border-red-600/50 pl-4 py-1">
                  <span className="text-red-600 font-black text-[12px] md:text-[18px] tracking-[0.2em] uppercase leading-none">
                     SÓLO DULCES (ADICIONALES) O LUEGO DEL 30/04
                  </span>
                  <span className="text-white/30 font-bold text-[10px] md:text-[14px] tracking-widest uppercase">
                     RECUERDA: RECEPCIÓN COBRA S/10 EXTRAS AL INGRESAR
                  </span>
               </div>`;
            
            // Find the </div> that closes the prices container
            // The prices container starts at line 123 in FlyerPrincipal
            // It closes after Block 2
            const closingTag = '</div>\n            </div>\n\n\n         </div>';
            if (content.includes(closingTag)) {
                content = content.replace(closingTag, extraText + '\n            ' + closingTag);
            } else {
               // Fallback if formatting differs
               content = content.replace('      </div>\n         \n         {/* Contact', extraText + '\n      </div>\n         \n         {/* Contact');
            }
        }
    }

    // Fix Miguel filter (Brightness)
    content = content.replace('brightness-90', 'brightness-110');
    content = content.replace('bg-red-900/40', 'bg-red-600/30');

    fs.writeFileSync(filePath, content);
};

finalFix('components/FlyerPrincipal.tsx');
finalFix('components/StoryFlyer.tsx');
console.log('Final layout fixes applied via script.');
