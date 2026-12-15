const fs = require('fs');

let content = fs.readFileSync('App.tsx', 'utf8');

const formatStart = content.indexOf(`type Format = 'PRINCIPAL'`);
const formatEnd = content.indexOf(';', formatStart) + 1;

const newFormat = `type Format = 'PRINCIPAL' | 'REPROGRAMADO' | 'STORY' | 'COUNTDOWN_5D' | 'COUNTDOWN_72H' | 'COUNTDOWN_48H' | 'COUNTDOWN_24H' | 'COUNTDOWN_LAST' | 'COUNTDOWN_CLOSED' | 'EVENT_STARTED' | 'PROMO' | 'PROMO_FLASH' | 'FILTER' | 'MENU_PASES' | 'MENU_DULCES' | 'EXTRA_PACKS' | 'BROCHURE' | 'LOCATION' | 'GUEST' | 'COVER' | 'AVATAR' | 'FLYER_DM1' | 'FLYER_DM2' | 'FLYER_DM3' | 'CONTEST' | 'GROUP_PREVIEW' | 'COPY_BASE' | 'COPY_PROMO_FLASH' | 'COPY_DM_PROSPECTOS' | 'COPY_OBECIONES' | 'COPY_DM_PAGO' | 'COPY_DM_CONFIRMACION' | 'COPY_DM_FLYER' | 'COPY_PIN_BEARDLY' | 'COPY_PIN_VELLUDOS' | 'COPY_PIN_CONFIRMADOS' | 'COPY_APERTURA_CONFIRMADOS' | 'COPY_LOCATION' | 'COPY_GRINDR_NOMBRE' | 'COPY_GRINDR_BIO' | 'COPY_GRINDR_DM' | 'COPY_IG' | 'COPY_X' | 'COPY_STORY' | 'COPY_STORY_FLASH' | 'COPY_FAQ' | 'COPY_VELLUDOS_ATRACTIVOS' | 'ROADMAP' | 'DYNAMICS';`;

content = content.substring(0, formatStart) + newFormat + content.substring(formatEnd);

const copysStart = content.indexOf('const COPYS: Record<string, { NSFW: string[], SFW: string[] }> = {');
const copysEnd = content.indexOf('const getSelectedCopyText = () => {');

const newCopys = `const COPYS: Record<string, { NSFW: string[], SFW: string[] }> = {
  PRINCIPAL: { NSFW: [], SFW: [] },
  COPY_BASE: {
    NSFW: [
      \`🔥 *HOTEL ENCERRONA — 09/05*

Orgía BBK dulcera en cuarto.

Hotel.
Entre patas.
Entre roles.
Todos contra todos.

Osos, lobos, nutrias, gym velludos, gorditos formados y fans afines.

📍 MegaPlaza · Independencia
🕔 5PM–11PM

💵 Entrada:
Early hasta 05/05 · S/20
Preventa hasta 08/05 · S/27
Puerta 09/05 · S/33

👥 Dúo dulcero:
Early: S/25 c/u
Preventa: S/30 c/u
Puerta: 🍬 por separado según disponibilidad

Reserva:
wa.me/51904265831\`
    ],
    SFW: []
  },
  COPY_PROMO_FLASH: {
    NSFW: [
      \`⚡ *PROMO FLASH — HOTEL ENCERRONA*

Emparejate con alguien del grupo.

Ambos acceden a:

*S/15 c/u*

Solo hasta hoy · 6PM.

09/05 · MegaPlaza · Independencia

Reserva:
wa.me/51904265831\`
    ],
    SFW: []
  },
  COPY_DM_PROSPECTOS: {
    NSFW: [
      \`Hola,

te cuento.

Somos Beardly. Esta edición es *HOTEL ENCERRONA*.

Sábado 09/05 · 5PM–11PM
Zona MegaPlaza · Independencia

Hacemos una orgía BBK dulcera en cuarto:
luz tenue, videos xxx y música sosteniendo la vibra.

La idea va por algo más entre patas:
entre roles,
todos contra todos,
sin esa desconexión de una reu masiva.

Osos, lobos, nutrias, gym velludos, gorditos formados y fans afines.

💵 Entrada:
Early hasta 05/05 · S/20
Preventa hasta 08/05 · S/27
Puerta 09/05 · S/33

👥 Dúo dulcero:
Early: S/25 c/u
Preventa: S/30 c/u
Puerta: 🍬 por separado según disponibilidad

Reserva:
wa.me/51904265831

¿Te paso los pasos?\`
    ],
    SFW: []
  },
  COPY_OBECIONES: {
    NSFW: [
      \`Para que tengas una idea clara:

no es reu masiva ni gente desconectada.

Es hotel, cuarto, ambiente más cerrado y gente que entra en la misma:
entre patas,
entre roles,
todos contra todos.

La ubicación exacta se pasa el mismo día a los confirmados.

Si te cuadra, te indico cómo separar tu entrada.\`
    ],
    SFW: []
  },
  COPY_DM_PAGO: {
    NSFW: [
      \`💰 Reserva / pago

— Yape / Plin al 904 265 831
— Me mandas la captura
— Con eso quedas en lista

💵 Entrada

• Early: S/20 hasta 05/05
• Preventa: S/27 hasta 08/05
• Puerta: S/33

👥 Dúo dulcero

• Early: S/25 c/u
• Preventa: S/30 c/u
• Puerta: 🍬 por separado según disponibilidad

🏨 Recepción del hotel:
S/10 se paga al llegar

📍 Ubicación exacta:
se envía el mismo día a confirmados\`
    ],
    SFW: []
  },
  COPY_DM_CONFIRMACION: {
    NSFW: [
      \`Confirmado, ya quedas en lista para *HOTEL ENCERRONA*.

Recuerda:
en recepción del hotel se paga S/10 al llegar.

Pásame:

— nombre o nick
— rol: activo, versátil, etc.
— foto actual para reconocerte en puerta
— opcional: foto hot

Luego te sumo al grupo *Beardly*, donde está la gente que ya ha asistido, interesados y comunidad cercana.

Un día antes de la reu crearé el grupo privado de confirmados.
Ahí se pasará la dirección exacta, Maps, referencias y coordinación de llegada.\`
    ],
    SFW: []
  },
  COPY_DM_FLYER: {
    NSFW: [
      \`Listo, ya estás confirmado para *HOTEL ENCERRONA*.

09/05 · 5PM–11PM
MegaPlaza · Independencia

Te paso el flyer para que tengas la info a la mano 👇\`
    ],
    SFW: []
  },
  COPY_PIN_BEARDLY: {
    NSFW: [
      \`🔥 *HOTEL ENCERRONA — 09/05*

Nueva edición Beardly.

Orgía BBK dulcera en cuarto.

Hotel.
Entre patas.
Entre roles.
Todos contra todos.

Osos, lobos, nutrias, gym velludos, gorditos formados y fans afines.

📍 MegaPlaza · Independencia
🕔 5PM–11PM

💵 Entrada:
Early hasta 05/05 · S/20
Preventa hasta 08/05 · S/27
Puerta 09/05 · S/33

👥 Dúo dulcero:
Early: S/25 c/u
Preventa: S/30 c/u
Puerta: 🍬 por separado según disponibilidad

⚡ *Promo interna del grupo:*
emparéjate con alguien del grupo y ambos acceden a *S/15 c/u*.

Solo hasta hoy · 6PM.

Reserva:
wa.me/51904265831\`
    ],
    SFW: []
  },
  COPY_PIN_VELLUDOS: {
    NSFW: [
      \`🔥 *HOTEL ENCERRONA — 09/05*

Se arma entre gente del grupo.

Orgía BBK dulcera en cuarto.

Entre patas.
Entre roles.
Todos contra todos.

Osos, lobos, nutrias, gym velludos, gorditos formados y fans afines.

📍 MegaPlaza · Independencia
🕔 5PM–11PM

💵 Entrada:
Early hasta 05/05 · S/20
Preventa hasta 08/05 · S/27
Puerta 09/05 · S/33

⚡ *Promo interna:*
si te emparejas con alguien del grupo, ambos acceden a *S/15 c/u*.

Solo hasta hoy · 6PM.

Reserva:
wa.me/51904265831\`
    ],
    SFW: []
  },
  COPY_PIN_CONFIRMADOS: {
    NSFW: [
      \`📌 *HOTEL ENCERRONA — CONFIRMADOS*

Fecha:
sábado 09/05

Horario:
5PM–11PM

Zona:
MegaPlaza · Independencia

Por este grupo se pasará:

— dirección exacta
— Maps
— referencias de llegada
— habitación
— coordinación de ingreso

Ingreso según lista.

Importante:
en recepción del hotel se paga S/10 al llegar.

Reglas básicas:
— discreción total
— no grabar
— no tomar fotos
— no exponer a nadie
— respetar el filtro y la vibra del grupo

Cualquier duda:
wa.me/51904265831\`
    ],
    SFW: []
  },
  COPY_APERTURA_CONFIRMADOS: {
    NSFW: [
      \`Chicos, ya está abierto el grupo privado de confirmados para *HOTEL ENCERRONA*.

Por aquí voy a pasar la dirección exacta, Maps y referencias de llegada.

La reu es este sábado 09/05 de 5PM a 11PM.

Mantengan discreción.
Ingreso según lista.

Recuerden:
en recepción del hotel se paga S/10 al llegar.\`
    ],
    SFW: []
  },
  COPY_LOCATION: {
    NSFW: [
      \`📍 *Ubicación final*

Zona:
MegaPlaza · Independencia

Dirección:
Calle C 151 · Panamericana Norte

Referencia:
Espaldas de MegaPlaza, vía Parque Industrial.

Al llegar:
suben al 2do piso y dicen que son invitados de la habitación 310.

Recepción:
S/10 al llegar.

Ingreso según lista.
Mantengan discreción.\`
    ],
    SFW: []
  },
  COPY_GRINDR_NOMBRE: {
    NSFW: [\`Orgy 👃 • 09/05\`],
    SFW: []
  },
  COPY_GRINDR_BIO: {
    NSFW: [
      \`0rgy BBK d.lcera 👃🟢🍓

09/05 · x MegaPlaza
No fr33

Osos / lobos / nutrias
Gym velludos / fans afines
Act / vers

Info DM\`
    ],
    SFW: []
  },
  COPY_GRINDR_DM: {
    NSFW: [
      \`Hola.

Somos Beardly. Esta edición es *HOTEL ENCERRONA*.

09/05 · 5PM–11PM
MegaPlaza · Independencia

Orgía BBK dulcera en cuarto:
más entre patas, entre roles, todos contra todos, luz tenue y música.

Early S/20 hasta 05/05.
Luego sube.

Te paso todo por WhatsApp:
wa.me/51904265831

O te indico por aquí los pasos.\`
    ],
    SFW: []
  },
  COPY_IG: {
    NSFW: [
      \`*BEARDLY — HOTEL ENCERRONA* 🔥

Sábado 09/05 · 5PM–11PM
MegaPlaza · Independencia

Orgía BBK dulcera en cuarto:
luz tenue, videos xxx y música sosteniendo la vibra.

Entre patas.
Entre roles.
Todos contra todos.

Osos, lobos, nutrias, gym velludos, gorditos formados y fans afines.

💵 Entrada:
Early hasta 05/05 · S/20
Preventa hasta 08/05 · S/27
Puerta 09/05 · S/33

👥 Dúo dulcero:
Early: S/25 c/u
Preventa: S/30 c/u
Puerta: 🍬 por separado según disponibilidad

Reserva:
wa.me/51904265831\`
    ],
    SFW: []
  },
  COPY_X: {
    NSFW: [
      \`1/2
BEARDLY — HOTEL ENCERRONA

09/05 · 5PM–11PM
MegaPlaza · Independencia

Orgía BBK dulcera en cuarto.

Hotel.
Entre patas.
Entre roles.
Todos contra todos.

Reserva:
wa.me/51904265831\`,
      \`2/2
Entrada:

Early hasta 05/05 · S/20
Preventa hasta 08/05 · S/27
Puerta 09/05 · S/33

Dúo dulcero:
Early S/25 c/u
Preventa S/30 c/u
Puerta: 🍬 por separado según disponibilidad\`
    ],
    SFW: []
  },
  COPY_STORY: {
    NSFW: [
      \`STORY 1 — ANUNCIO

BEARDLY — HOTEL ENCERRONA

09/05 · 5PM–11PM
MegaPlaza · Independencia

Orgía BBK dulcera en cuarto.

Reserva:
wa.me/51904265831\`,
      \`STORY 2 — DIFERENCIA

No es reu masiva.

Cuarto.
Entre patas.
Entre roles.
Todos contra todos.

Reserva:
wa.me/51904265831\`,
      \`STORY 3 — AMBIENTE

Luz tenue.
Videos xxx.
Música sosteniendo la vibra.

HOTEL ENCERRONA — 09/05

Reserva:
wa.me/51904265831\`,
      \`STORY 4 — EARLY

EARLY S/20

hasta 05/05

Después sube.

Reserva:
wa.me/51904265831\`,
      \`STORY 5 — PREVENTA

PREVENTA S/27

hasta 08/05

Puerta: S/33

Reserva:
wa.me/51904265831\`,
      \`STORY 6 — DÚO

DÚO DULCERO

Early S/25 c/u
Preventa S/30 c/u

Puerta: 🍬 por separado

Reserva:
wa.me/51904265831\`
    ],
    SFW: []
  },
  COPY_STORY_FLASH: {
    NSFW: [
      \`STORY INTERNA 1 — PROMO FLASH

PROMO FLASH

Emparejate con alguien del grupo.

S/15 c/u

Solo hasta hoy · 6PM

Reserva:
wa.me/51904265831\`,
      \`STORY INTERNA 2 — MÁS HUMANA

Si ya estás en el grupo:

busca con quién emparejarte.

Ambos entran a S/15 c/u.

Solo hasta 6PM.

Reserva:
wa.me/51904265831\`,
      \`STORY INTERNA 3 — ÚLTIMAS HORAS FLASH

Últimas horas de promo flash.

S/15 c/u si vienen en pareja del grupo.

Cierra hoy 6PM.

Reserva:
wa.me/51904265831\`
    ],
    SFW: []
  },
  COPY_FAQ: {
    NSFW: [
      \`[SI PREGUNTA PRECIO:]
Entrada:

Early: S/20 hasta 05/05
Preventa: S/27 hasta 08/05
Puerta: S/33

Dúo dulcero:

Early: S/25 c/u
Preventa: S/30 c/u
Puerta: 🍬 por separado según disponibilidad

Reserva:
wa.me/51904265831\`,
      \`[SI ES MIEMBRO DEL GRUPO Y PREGUNTA POR PROMO:]
Sí, para los del grupo hay promo flash:

si te emparejas con alguien del grupo, ambos entran a *S/15 c/u*.

Solo hasta hoy · 6PM.

Reserva:
wa.me/51904265831\`,
      \`[SI PREGUNTA CÓMO SEPARA:]
Separar es simple:

Yape / Plin al 904 265 831.
Me mandas captura.
Con eso quedas en lista.

Luego te sumo al grupo Beardly.

Un día antes se abre el grupo de confirmados y ahí se pasa dirección exacta, Maps y referencias.

En recepción del hotel se paga S/10 al llegar.\`,
      \`[SI PREGUNTA SI PUEDE IR CON AMIGO:]
Sí.

Dúo dulcero:

Early: S/25 c/u
Preventa: S/30 c/u
Puerta: 🍬 por separado según disponibilidad

Si ambos están en el grupo, hoy hay promo flash interna:
S/15 c/u hasta las 6PM.\`,
      \`[SI PREGUNTA DÓNDE:]
Es por MegaPlaza · Independencia.

La ubicación exacta y Maps se envían el mismo día a confirmados.

Primero quedas en lista con reserva.\`,
      \`[SI PREGUNTA POR COSTOS EXTRA:]
Además de la entrada, en recepción del hotel se paga S/10 al llegar.\`
    ],
    SFW: []
  },
  COPY_VELLUDOS_ATRACTIVOS: {
    NSFW: [
      \`[INVITACIÓN CON LINK:]
*Velludos Atractivos* 🧔🏻💪

Grupo con filtro:
*activos y versátiles*
*barba o vello visible*

Únete aquí:
https://chat.whatsapp.com/IiwZXvXnboOL3XcAmdNZo5

Para aprobación rápida:
ten foto de rostro en tu perfil
y envía tu opción + foto de rostro *(hot opcional)* a:

*+51 904 265 831*

Si encajas, te aprobamos.\`,
      \`[DM PARA POSTULANTE:]
Hola,

soy César, admin de *Velludos Atractivos* 🧔🏻💪

Vi tu interés en participar del grupo.

Trabajamos con filtro:
*activos y versátiles*
*barba o vello visible*

Para evaluarte, envíame:

— tu opción
— foto de rostro
— hot opcional

Si encajas con el perfil, te apruebo el ingreso.\`,
      \`[MENSAJE AL GRUPO CUANDO ACEPTAS NUEVOS:]
Bienvenido 👋

Preséntate ante el grupo para que te conozcan mejor:

— opción: activo / versátil
— zona
— foto de rostro en perfil si aún no la tienes

Recuerda que este es un grupo con filtro:
*activos y versátiles*
*barba o vello visible* 🧔🏻💪\`
    ],
    SFW: []
  }
};

`;

content = content.substring(0, copysStart) + newCopys + content.substring(copysEnd);

const formatOptionsStart = content.indexOf('const FORMAT_OPTIONS:');
const formatOptionsEnd = content.indexOf('];', formatOptionsStart) + 2;

const newFormatOptions = `const FORMAT_OPTIONS: { id: Format; label: string, defaultSize?: LayoutSize, group?: string }[] = [
  { id: 'PRINCIPAL', label: 'Flyer Principal', defaultSize: 'FEED', group: 'FLYERS PRINCIPALES' },
  { id: 'REPROGRAMADO', label: 'Flyer Reprogramado', defaultSize: 'SQUARE', group: 'FLYERS PRINCIPALES' },
  { id: 'PROMO_FLASH', label: 'Promo Flash (Grupo)', defaultSize: 'SQUARE', group: 'FLYERS PRINCIPALES' },
  { id: 'MENU_PASES', label: 'Carta: Pases', defaultSize: 'FEED', group: 'LISTADOS' },
  { id: 'MENU_DULCES', label: 'Carta: Dulces', defaultSize: 'FEED', group: 'LISTADOS' },
  { id: 'EXTRA_PACKS', label: 'Packs Extras (Story)', defaultSize: 'STORY', group: 'LISTADOS' },
  { id: 'BROCHURE', label: '📄 Brochure Explicativo', group: 'GUÍA / ESTRATEGIA' },
  { id: 'ROADMAP', label: '📄 Hoja de Ruta', group: 'GUÍA / ESTRATEGIA' },
  { id: 'DYNAMICS', label: '📄 Dinámicas / Grupos', group: 'GUÍA / ESTRATEGIA' },
  { id: 'STORY', label: 'Story Template', defaultSize: 'STORY', group: 'FLYERS PRINCIPALES' },
  { id: 'COUNTDOWN_5D', label: 'Faltan 5 Días', defaultSize: 'STORY', group: 'ESCASEZ / FOMO' },
  { id: 'COUNTDOWN_48H', label: 'Faltan 48 Hrs', defaultSize: 'STORY', group: 'ESCASEZ / FOMO' },
  { id: 'COUNTDOWN_LAST', label: 'Últimas horas', defaultSize: 'STORY', group: 'ESCASEZ / FOMO' },
  { id: 'COUNTDOWN_CLOSED', label: 'Preventa Cerrada', defaultSize: 'STORY', group: 'ESCASEZ / FOMO' },
  { id: 'EVENT_STARTED', label: 'Evento Iniciado', defaultSize: 'STORY', group: 'ESCASEZ / FOMO' },
  { id: 'LOCATION', label: 'Ubicación / VIP', defaultSize: 'SQUARE', group: 'LOGÍSTICA' },
  { id: 'GUEST', label: 'Invitado Especial', defaultSize: 'FEED', group: 'LOGÍSTICA' },
  { id: 'COVER', label: 'Portada X/Twitter', defaultSize: 'FEED', group: 'REDES' },
  { id: 'AVATAR', label: 'Avatar / Logo', defaultSize: 'SQUARE', group: 'REDES' },
  { id: 'FILTER', label: 'Filtro / Normas', defaultSize: 'SQUARE', group: 'LOGÍSTICA' },
  { id: 'CONTEST', label: 'Dinámica Casting', defaultSize: 'SQUARE', group: 'LOGÍSTICA' },
  { id: 'GROUP_PREVIEW', label: 'Preview Grupo Whatsapp', defaultSize: 'STORY', group: 'LOGÍSTICA' },
  { id: 'COPY_BASE', label: '💬 Base del Evento', group: 'COPYS / DMs' },
  { id: 'COPY_PROMO_FLASH', label: '💬 Promo Flash', group: 'COPYS / DMs' },
  { id: 'COPY_DM_PROSPECTOS', label: '💬 1. DM - Pitch Inicial', group: 'COPYS / DMs' },
  { id: 'COPY_OBECIONES', label: '💬 2. DM - Si pregunta "Cómo es"', group: 'COPYS / DMs' },
  { id: 'COPY_DM_PAGO', label: '💬 3. DM - Pasos de Pago', group: 'COPYS / DMs' },
  { id: 'COPY_DM_CONFIRMACION', label: '💬 4. DM - Post-Pago', group: 'COPYS / DMs' },
  { id: 'COPY_DM_FLYER', label: '💬 DM Confirmación + Flyer', group: 'COPYS / DMs' },
  { id: 'COPY_FAQ', label: '💬 Respuestas Rápidas', group: 'COPYS / DMs' },
  { id: 'COPY_VELLUDOS_ATRACTIVOS', label: '💬 Velludos - Filtro', group: 'COPYS / DMs' },
  { id: 'COPY_PIN_BEARDLY', label: '📌 Pin Grupo Beardly', group: 'COPYS / DMs' },
  { id: 'COPY_PIN_VELLUDOS', label: '📌 Pin Grupo Velludos', group: 'COPYS / DMs' },
  { id: 'COPY_PIN_CONFIRMADOS', label: '📌 Pin Confirmados', group: 'COPYS / DMs' },
  { id: 'COPY_APERTURA_CONFIRMADOS', label: '💬 Apertura Confirmados', group: 'COPYS / DMs' },
  { id: 'COPY_LOCATION', label: '📍 Mensaje Ubicación Final', group: 'COPYS / DMs' },
  { id: 'COPY_GRINDR_NOMBRE', label: '🔥 Grindr: Nombre', group: 'COPYS / DMs' },
  { id: 'COPY_GRINDR_BIO', label: '🔥 Grindr: Bio', group: 'COPYS / DMs' },
  { id: 'COPY_GRINDR_DM', label: '🔥 Grindr: DM', group: 'COPYS / DMs' },
  { id: 'COPY_IG', label: '📸 IG Post', group: 'COPYS / DMs' },
  { id: 'COPY_X', label: '🐦 X Hilo', group: 'COPYS / DMs' },
  { id: 'COPY_STORY', label: '📱 Stories Clínicas', group: 'COPYS / DMs' },
  { id: 'COPY_STORY_FLASH', label: '📱 Stories Promo Flash', group: 'COPYS / DMs' }
];`;

content = content.substring(0, formatOptionsStart) + newFormatOptions + content.substring(formatOptionsEnd);

content = content.replace(
  `case 'PROMO': return <PromoFlyer bgImage={bgImage} isCensored={isCensored} />;\n`,
  `case 'PROMO': return <PromoFlyer bgImage={bgImage} isCensored={isCensored} />;\n      case 'PROMO_FLASH': return <PromoFlashFlyer bgImage={bgImage} isCensored={isCensored} layoutSize={currentSize} overlayStyle={overlayStyle} />;\n`
);

content = content.replace(
  `import FilterFlyer from './components/FilterFlyer';\n`,
  `import FilterFlyer from './components/FilterFlyer';\nimport PromoFlashFlyer from './components/PromoFlashFlyer';\n`
);

fs.writeFileSync('App.tsx', content);

