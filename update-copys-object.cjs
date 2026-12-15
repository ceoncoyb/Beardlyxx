const fs = require('fs');

const COPYS_RAW = `const COPYS: Record<string, { NSFW: string[], SFW: string[] }> = {
  PRINCIPAL: {
    NSFW: [
      \`BEARDLY\\nHOTEL ENCERRONA\\n\\nSÁBADO 09/05 · 5PM–11PM\\nZona MegaPlaza\\n\\nReu BBK dulcera en hotel:\\nluz tenue, videos xxx y música sosteniendo la vibra.\\n\\nMás entre patas\\nTodos contra todos\\n\\nBBK · batir leche · full dulces\\n🍬⚪👃🍃🟣🔥\\n\\nActivos y versátiles participativos\\n\\nPreventa: S/20 hasta 08/05\\nLuego: S/30\\n\\nDúo dulcero: S/25 c/u\\n→ 🍃 o ⚪ para compartir\\n\\nPedidos dulceros hasta sábado 11AM\\n\\nReservas / info:\\n+51 904 265 831\`
    ],
    SFW: []
  },
  REPROGRAMADO: {
    NSFW: [
      \`BEARDLY\\nHOTEL ENCERRONA\\n\\nREPROGRAMADO\\nNUEVA FECHA: 09/05\\n\\nSe mueve la fecha y se arma mejor.\\n\\nMás entre patas\\nTodos contra todos\\n\\nReservas / info:\\n+51 904 265 831\`
    ],
    SFW: []
  },
  COPY_DM_PROSPECTOS: {
    NSFW: [
      \`Hola,\\n\\nte cuento rápido.\\n\\nSomos Beardly. Esta edición es HOTEL ENCERRONA.\\n\\nSábado 09/05 · 5PM–11PM\\nZona MegaPlaza\\n\\nReu BBK dulcera en hotel:\\nluz tenue, videos xxx y música sosteniendo la vibra.\\n\\nMás entre patas\\nTodos contra todos\\n\\nBBK · batir leche · full dulces\\n🍬⚪👃🍃🟣🔥\\n\\nActivos y versátiles participativos\\n\\nPreventa: S/20 hasta 08/05\\nLuego S/30\\n\\nDúo dulcero:\\nS/25 c/u → 🍃 o ⚪ para compartir\\n\\nPedidos dulceros:\\nhasta sábado 11AM\\n\\nFiltro Beardly:\\nbarba o vello visible 🧔🏿💪\\nosos, lobos, gym y fans semi-velludos\\n\\nReserva / info:\\n+51 904 265 831\`
    ],
    SFW: []
  },
  COPY_DM_PAGADOS: {
    NSFW: [
      \`Hola,\\n\\nte cuento bien.\\n\\nEl invitado participativo no va a poder estar, así que se reprograma la reu para el sábado 09/05.\\n\\nSe mantiene el enfoque:\\nmás entre patas\\ntodos contra todos\\n\\nTu cupo sigue válido para la nueva fecha.\\n\\nComo compensación, Beardly asume tu pago de recepción del hotel.\\n\\nTe paso el flyer actualizado 👇\`
    ],
    SFW: []
  },
  COPY_PIN_VELLUDOS: {
    NSFW: [
      \`HOTEL ENCERRONA — 09/05\\n\\nSe reprograma esta edición.\\n\\nReu BBK dulcera en hotel:\\nluz tenue, videos xxx y música sosteniendo la vibra.\\n\\nMás entre patas\\nTodos contra todos\\n\\nActivos y versátiles participativos\\n\\nPreventa: S/20 hasta 08/05\\nLuego: S/30\\n\\nDúo dulcero:\\nS/25 c/u → 🍃 o ⚪ para compartir\\n\\nPedidos dulceros:\\nhasta sábado 11AM\\n\\n+51 904 265 831\`
    ],
    SFW: []
  },
  COPY_PIN_BEARDLY: {
    NSFW: [
      \`BEARDLY — HOTEL ENCERRONA\\n\\nSábado 09/05 · 5PM–11PM\\nZona MegaPlaza\\n\\nReu BBK dulcera en hotel:\\nluz tenue, videos xxx y música sosteniendo la vibra.\\n\\nBBK · batir leche · full dulces\\n🍬⚪👃🍃🟣🔥\\n\\nMás entre patas\\nTodos contra todos\\n\\nActivos y versátiles participativos\\n\\nPreventa: S/20 hasta 08/05\\nLuego: S/30\\n\\nDúo dulcero:\\nS/25 c/u → 🍃 o ⚪ para compartir\\n\\nPedidos dulceros:\\nhasta sábado 11AM\\n\\nReservas / info:\\n+51 904 265 831\`
    ],
    SFW: []
  },
  COPY_IG: {
    NSFW: [
      \`BEARDLY — HOTEL ENCERRONA 🔥\\n\\nSábado 09/05 · 5PM–11PM\\nZona MegaPlaza\\n\\nReu BBK dulcera en hotel:\\nluz tenue, videos xxx y música sosteniendo la vibra.\\n\\nMás entre patas.\\nTodos contra todos.\\nSin la desconexión de una reu masiva.\\n\\nBBK · batir leche · full dulces\\n🍬⚪👃🍃🟣🔥\\n\\nActivos y versátiles participativos.\\n\\nPreventa:\\nS/20 hasta viernes 08/05 · 11:59PM\\n\\nLuego: S/30\\n\\nDúo dulcero:\\nS/25 c/u → 🍃 o ⚪ para compartir\\n\\nPedidos dulceros:\\nhasta sábado 11AM\\n\\nReserva / info:\\n+51 904 265 831\`
    ],
    SFW: []
  },
  COPY_X: {
    NSFW: [
      \`1/2\\n\\nBEARDLY — HOTEL ENCERRONA\\n\\n09/05 · 5PM–11PM\\nZona MegaPlaza\\n\\nReu BBK dulcera en hotel:\\nluz tenue, videos xxx y música sosteniendo la vibra.\\n\\nMás entre patas.\\nTodos contra todos.\\n\\nBBK · batir leche · full dulces\\n🍬⚪👃🍃🟣🔥\\n\\nwa.me/51904265831\`,
      \`2/2\\n\\nActivos y versátiles participativos\\n\\nPreventa: S/20 hasta 08/05\\nLuego: S/30\\n\\nDúo dulcero:\\nS/25 c/u → 🍃 o ⚪ para compartir\\n\\nPedidos dulceros:\\nhasta sábado 11AM\\n\\nReserva / info:\\n+51 904 265 831\`
    ],
    SFW: []
  },
  COPY_GRINDR_NOMBRE: {
    NSFW: [
      \`Orgy 👃 • 09/05\`
    ],
    SFW: []
  },
  COPY_GRINDR_BIO: {
    NSFW: [
      \`0rgy con d.lcs 👃🟢🍓\\n\\n09/05 · x MegaPlaza\\nNo fr33\\n\\nVelludos 🧔🏿💪\\nAct / vers\\n\\nInfo DM\`
    ],
    SFW: []
  },
  COPY_GRINDR_DM: {
    NSFW: [
      \`Hola.\\n\\nSomos Beardly. Esta edición es HOTEL ENCERRONA.\\n\\n09/05 · 5PM–11PM\\nZona MegaPlaza\\n\\nReu BBK dulcera en hotel:\\nmás entre patas, todos contra todos, luz tenue y música.\\n\\nSi quieres, te paso la info completa por WhatsApp:\\n+51 904 265 831\\n\\nO si prefieres, te indico por aquí los pasos de pago.\`
    ],
    SFW: []
  },
  COPY_STORY: {
    NSFW: [
      \`BEARDLY — HOTEL ENCERRONA\\n\\n09/05 · 5PM–11PM\\nZona MegaPlaza\\n\\nBBK dulcera en hotel\\n🍬⚪👃🍃🟣🔥\\n\\nFaltan 5 días\\n\\n+51 904 265 831\`,
      \`Luz tenue.\\nVideos xxx.\\nMúsica sosteniendo la vibra.\\n\\nNo reu masiva.\\nMás entre patas.\\n\\n+51 904 265 831\`,
      \`Todos contra todos.\\n\\nSin esa desconexión de una reu masiva.\\n\\n+51 904 265 831\`,
      \`Preventa: S/20\\n\\nPrecio pensado para entrar fácil\\ny dejar margen para lo dulcero.\\n\\n+51 904 265 831\`,
      \`Dúo dulcero: S/25 c/u\\n\\n🍃 o ⚪ para compartir\\n\\n+51 904 265 831\`,
      \`Pedidos dulceros:\\nhasta sábado 11AM\\n\\nCoordina antes.\\n\\n+51 904 265 831\`,
      \`Últimas horas de preventa\\n\\nLuego S/30\\n\\n+51 904 265 831\`
    ],
    SFW: []
  }
};`

let appContent = fs.readFileSync('App.tsx', 'utf-8');
const startMatch = appContent.indexOf('const COPYS: Record<string, { NSFW: string[], SFW: string[] }> = {');
const endMatch = appContent.indexOf('const IMAGES_NSFW = [');
if (startMatch !== -1 && endMatch !== -1) {
  appContent = appContent.substring(0, startMatch) + COPYS_RAW + '\\n\\n\\n' + appContent.substring(endMatch);
  fs.writeFileSync('App.tsx', appContent);
  console.log('App.tsx updated');
} else {
  console.log('Match not found', startMatch, endMatch);
}
