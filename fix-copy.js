import fs from 'fs';

const updateAppCopy = () => {
    let content = fs.readFileSync('App.tsx', 'utf8');

    // New COPYS structure based on user exact inputs
    const newCopys = `const COPYS: Record<string, { NSFW: string[], SFW: string[] }> = {
  COPY_MAIN: {
    NSFW: [
      \`Hola,\\n\\nte cuento.\\n\\nHacemos reus BBK con opción de usar o reservar dulces, dentro de una vibra ch3ms3x bien llevada.\\n\\nLa idea es una miniorgia privada entre velludos, barbudos y gente en la misma onda.\\n\\nCuarto cerrado · luz tenue · videos\\ninteracción desde que entras.\\n\\n📅 Sábado 02 mayo\\n⏰ 11PM – 5AM\\n📍 Zona MegaPlaza\\n\\n🔥 Miguel 🇻🇪🍆 — ACT 20CM participativo\\n\\nCOSTO:\\nS/20 preventa\\nS/25 c/u con tu pata → 🍃 o ⚪\\n\\nSi te interesa el formato, te indico cómo entrar.\\n👉 \${WHATS_LINK}Info%20encerrona\`,
      \`Para que lo tengas claro.\\n\\nNo es de ir a ver qué pasa.\\nEs un cuarto cerrado, con poca gente, donde la interacción empieza desde que entras.\\n\\nNo hay gente parada mirando.\\n\\nSi te interesa ese formato, te indico cómo entrar.\\n👉 \${WHATS_LINK}Info%20encerrona\`
    ],
    SFW: [
      \`✨ HOTEL ENCUENTRO (02/05)\\nPrivado • Megaplaza 📍\\n\\nAmbiente seguro y exclusivo entre varoniles.\\nAnfitrión: MIGUEL 🇻🇪.\\n\\n🎟 PREVENTA abierto.\\n👉 Más información: \${WHATS_LINK}INFO%20EVENTO\`
    ]
  },
  COPY_STORY: {
    NSFW: [
      \`BEARDLY — HOTEL ENCERRONA\\n\\nHabitación privada · luz tenue\\nmisma onda\\n\\n🇻🇪 Miguel 🍆\\n\\n02/05 · MegaPlaza\\n\\nDM para info\`,
      \`¿Reu masiva donde todos miran…\\no cuarto cerrado entre machos?\\n\\nBEARDLY — HOTEL ENCERRONA\\n\\nS/20 preventa\\nS/25 c/u con tu pata\\n\\nInfo al link del perfil\`
    ],
    SFW: [
      \`✨ EVENTO PRIVADO: 02/05\\nZona Megaplaza\\n\\nÚltimos cupos preventa.\\n👉 Info: \${WHATS_LINK}RESERVAR\`
    ]
  },
  COPY_SHARE: {
    NSFW: [
      \`🔥 BEARDLY — HOTEL ENCERRONA 🔥\\n\\nHabitación · luz tenue\\nmúsica constante · videos\\ninteracción directa\\n\\nBBK · dulces 🍬⚪👃🍃🟣\\n\\n🇻🇪 Miguel 🍆 — ACT 20CM participativo\\n\\nSáb 02 mayo · 11PM–5AM\\nZona MegaPlaza\\n\\nS/20 preventa\\nS/25 c/u con tu pata → 🍃 o ⚪\\n\\nInfo:\\n\${WHATS_LINK}Info%20encerrona\`,
      \`Se está armando una reu cerrada con gente del grupo.\\n\\nHabitación · luz tenue\\nmúsica constante · videos\\n\\nBBK · dulces 🍬⚪👃🍃🟣\\n\\nSáb 02 mayo · 11PM–5AM\\nZona MegaPlaza\\n\\nCupos limitados.\\n\\nInfo:\\n\${WHATS_LINK}Info%20reu\`
    ],
    SFW: [
      \`🧔‍♂️ REUNIÓN EXCLUSIVA (02/05)\\nZona Independencia.\\n\\nAmbiente reservado y discreto.\\nPreventa activa.\\n👉 Info: \${WHATS_LINK}MAS%20INFO\`
    ]
  },
  COPY_PAYMENT: {
    NSFW: [
      \`Te indico cómo separar tu entrada.\\n\\n💰 Yape / Plin: 904 265 831\\nEnvías captura\\nTe anoto en la lista\\n\\nS/20 preventa\\nS/30 luego\\n\\nS/25 c/u con tu pata → 🍃 o ⚪\\n\\nUbicación el mismo día\\nRecepción S/10\`
    ],
    SFW: [
      \`💰 Registro de ingreso:\\n904 265 831 (César O.)\\n\\nS/20 preventa\\nEnvía el voucher para confirmarte.\`
    ]
  },
  COPY_POSTPAGO: {
    NSFW: [
      \`Pago verificado.\\n\\nEnvíame:\\n— nombre o nick\\n— tu opción (activo, versátil, etc.)\\n— foto para reconocimiento\\n— opcional: foto hot\\n\\nTe agrego a grupos.\`
    ],
    SFW: [
      \`Registro confirmado.\\nEnvíame tu nombre y opción para la lista.\`
    ]
  },
  COPY_LOCATION: {
    NSFW: [
      \`📍 COORDENADAS - HOTEL ENCERRONA\\n\\nCalle C 151, Independencia (Detrás de MegaPlaza).\\n\\nIngreso: En recepción abona S/10 cover.\\nSube al 2do piso, Hab. 310 (Reserva César).\\n\\n¡Conversamos adentro!\`
    ],
    SFW: [
      \`📍 UBICACIÓN: Detrás de MegaPlaza.\\nRecepcionista solicita S/10 al entrar.\\nHabitación 310.\`
    ]
  },
  COPY_PINNED: {
    NSFW: [
      \`🔥 BEARDLY — HOTEL ENCERRONA 🔥\\n\\nHabitación · luz tenue\\nmúsica constante · videos\\ninteracción directa\\n\\nBBK · dulces 🍬⚪👃🍃🟣\\n\\n🇻🇪 Miguel 🍆 — ACT 20CM participativo\\n\\nSáb 02 mayo · 11PM–5AM\\nZona MegaPlaza\\n\\nS/20 preventa\\nS/25 c/u con tu pata → 🍃 o ⚪\\n\\nInfo:\\n\${WHATS_LINK}Info%20encerrona\`,
      \`BEARDLY\\n\\nReus BBK privadas para varoniles, velludos, osos, lobos, gym y fans semi-velludos 🧔🏿💪\\n\\nMiniorgias privadas en habitación de hotel:\\nluz tenue · música constante · interacción directa\\n\\n🚫 Prohibido celulares, fotos o grabaciones\\n🚫 Prohibido exponer participantes\\n✅ Discreción\\n\\nPróxima:\\nHOTEL ENCERRONA · 02 mayo\`
    ],
    SFW: [
      \`📌 INFO GRUPO\\nAmbiente privado y seguro.\\nPróximo encuentro: 02/05.\`
    ]
  },
  COPY_TWEET: {
    NSFW: [
      \`¿Reu masiva donde todos miran…\\no cuarto cerrado entre machos?\\n\\nBEARDLY — HOTEL ENCERRONA\\n\\nHabitación · luz tenue\\nBBK · dulces 🍬⚪👃🍃🟣\\n\\n🇻🇪 Miguel 🍆\\n\\nInfo:\\n\${WHATS_LINK}Info%20encerrona\`,
      \`¿Reu masiva donde nadie conecta…\\no algo directo entre velludos?\\n\\nBEARDLY — SAB 02/05\\n\\nHabitación · videos · dulces\\n\\n👉 \${WHATS_LINK}Info%20Hotel\`
    ],
    SFW: [
      \`Sábado Privado: Megaplaza ✨🧔‍♂️💪\\n02/05 | 11 PM.\\nPreventa abierta.\`
    ]
  }
};\n`;

    // Perform replacement
    const startIdx = content.indexOf('const COPYS: Record<string, { NSFW: string[], SFW: string[] }> = {');
    const endIdx = content.indexOf('};', startIdx) + 2;
    
    if (startIdx !== -1 && endIdx !== -1) {
        content = content.slice(0, startIdx) + newCopys + content.slice(endIdx);
        fs.writeFileSync('App.tsx', content);
        console.log('App.tsx copys updated.');
    } else {
        console.error('Could not find COPYS block in App.tsx');
    }
};

updateAppCopy();
