import fs from 'fs';

let content = fs.readFileSync('App.tsx', 'utf-8');

const replacement = `const TEXT_VARIANTS: Record<string, CopyVariant[]> = {
  POST_OTROS_GRUPOS: [
    {
      title: 'POST PARA OTROS GRUPOS WSP',
      NSFW: [
\`🏨 HOTEL ENCERRONA

Sábado 09/05 · 7 p.m. – 7 a.m.
📍 Zona MegaPlaza

Encerrona BBK/dulcera entre patas.

⚪🟣🌿
Luces tenues.
Vibra high.

Miembros de Velludos Atractivos 🐻 y gente afín que ya entiende la vibra.

Más roce, menos pose.
Todos contra todos.

No intenta verse masivo.
Ahí está parte del mood.

🎟️ Preventa S/24 hasta 12 p.m.
🎟️ Puerta S/30

📲 wa.me/51904265831?text=Info

Ingreso luego de separar cupo.\`
      ],
      SFW: []
    }
  ],
  PIN_GRUPO: [
    {
      title: 'PIN GRUPO WSP',
      NSFW: [
\`📌 HOTEL ENCERRONA 🏨

Sábado 09/05 · 7 p.m. – 7 a.m.
📍 Zona MegaPlaza

Encerrona BBK/dulcera entre patas.
⚪🟣🌿 · luces tenues · vibra high.

Más roce, menos pose.
Todos contra todos.

🎟️ Preventa: S/24 hasta 12 p.m.
🎟️ Puerta: S/30

📲 wa.me/51904265831?text=Info

Ingreso luego de separar cupo.\`
      ],
      SFW: []
    }
  ],
  DM_MIEMBROS: [
    {
      title: 'DM PARA MIEMBROS DEL GRUPO WSP',
      NSFW: [
\`César por acá 🧔‍♂️

Quizá lo tienes perdido entre chats, pero andas en el grupo WSP Velludos Atractivos 🐻

Es un grupo para velludos/barbudos atractivos, afines y fans:
fotos, videos hot, conocerse y conectar con la misma vibra.

Y dentro de eso también salen las encerronas Beardly 🏨

HOTEL ENCERRONA

⚪🟣🌿
Luces tenues.
Vibra high.

Encerrona BBK/dulcera entre patas.
Más roce, menos pose.
Todos contra todos.

No intenta verse masivo.
Ahí está parte del mood.

🎟️ Preventa S/24 hasta 12 p.m.
🎟️ Puerta S/30

📍 Zona MegaPlaza
📲 wa.me/51904265831?text=Info

Si te provoca caer, te paso reserva.\`
      ],
      SFW: []
    }
  ],
  DM_LEADS_ANTIGUOS: [
    {
      title: 'DM PARA LEADS ANTIGUOS',
      NSFW: [
\`César por acá 🧔‍♂️

Si eres de los que valoran las encerronas hot entre velludos/barbudos y afines, esto te puede interesar 🏨

HOTEL ENCERRONA

⚪🟣🌿
Luces tenues.
Vibra high.

Encerrona BBK/dulcera entre patas.
Más roce, menos pose.
Todos contra todos.

No intenta verse masivo.
Ahí está parte del mood.

🎟️ Preventa S/24 hasta 12 p.m.
🎟️ Puerta S/30

📍 Zona MegaPlaza
📲 wa.me/51904265831?text=Info\`
      ],
      SFW: []
    }
  ],
  DM_NUEVOS: [
    {
      title: 'DM PARA NUEVOS / OTROS GRUPOS',
      NSFW: [
\`César por acá 🧔‍♂️

Estamos moviendo HOTEL ENCERRONA 🏨

Encerrona BBK/dulcera entre patas.
⚪🟣🌿
Luces tenues.
Vibra high.

Velludos/barbudos atractivos, afines y fans.
Más roce, menos pose.
Todos contra todos.

🎟️ Preventa S/24 hasta 12 p.m.
🎟️ Puerta S/30

📍 Zona MegaPlaza
📲 wa.me/51904265831?text=Info

Ingreso luego de separar cupo.\`
      ],
      SFW: []
    }
  ],
  MSJ_RESERVA: [
    {
      title: 'MENSAJE DE RESERVA / PAGO PREVENTA',
      NSFW: [
\`Para separar 🎟️

Preventa:
S/24 hasta 12 p.m.

Yape/Plin: ___
Titular: ___

Mándame captura + nombre.
Con eso quedas confirmado 🔒\`
      ],
      SFW: []
    }
  ],
  MSJ_PUERTA: [
    {
      title: 'MENSAJE DE PUERTA / MISMO DÍA — SOLO DM',
      NSFW: [
\`Puerta / mismo día 🎟️

S/30 entrada.

Ubicación solo con confirmación previa 🔒

Recepción hotel se paga aparte al llegar.\`
      ],
      SFW: []
    }
  ],
  ESTADO_1: [
    {
      title: 'ESTADO 1 (12 Horas)',
      NSFW: [
\`⏳ FALTAN 12 HORAS PARA CERRAR PREVENTA

🏨 HOTEL ENCERRONA

⚪🟣🌿
Luces tenues.
Vibra high.

Más roce, menos pose.
Todos contra todos.

🎟️ S/24 hasta 12 p.m.
🎟️ Puerta S/30

📲 wa.me/51904265831?text=Info\`
      ],
      SFW: []
    }
  ],
  ESTADO_2: [
    {
      title: 'ESTADO 2 (8 Horas)',
      NSFW: [
\`⏳ FALTAN 8 HORAS

🏨 HOTEL ENCERRONA

Encerrona BBK/dulcera entre patas.

⚪🟣🌿
Puro velludo/afín.

Cuando el grupo conecta, las horas se pasan distinto.

🎟️ S/24 hasta 12 p.m.\`
      ],
      SFW: []
    }
  ],
  ESTADO_3: [
    {
      title: 'ESTADO 3 (4 Horas)',
      NSFW: [
\`⏳ FALTAN 4 HORAS

🏨 HOTEL ENCERRONA

⚪🟣🌿
Luces tenues.
Vibra high.

Más roce, menos pose.
Todos contra todos.

🎟️ S/24 hasta 12 p.m.

📲 wa.me/51904265831?text=Info\`
      ],
      SFW: []
    }
  ],
  ESTADO_4: [
    {
      title: 'ESTADO 4 (2 Horas)',
      NSFW: [
\`⏳ FALTAN 2 HORAS

🏨 HOTEL ENCERRONA

⚪🟣🌿
Puro velludo/afín.

De esas encerronas que se terminan alargando.

🎟️ S/24 hasta 12 p.m.\`
      ],
      SFW: []
    }
  ],
  ESTADO_5: [
    {
      title: 'ESTADO 5 (Última Hora)',
      NSFW: [
\`⏳ ÚLTIMA HORA DE PREVENTA

🏨 HOTEL ENCERRONA

⚪🟣🌿
Vibra high.
Todos contra todos.

🎟️ S/24 hasta 12 p.m.
🎟️ Puerta S/30\`
      ],
      SFW: []
    }
  ],
  ESTADO_6: [
    {
      title: 'ESTADO 6 (Preventa Cerrada)',
      NSFW: [
\`⏳ PREVENTA CERRADA

🏨 HOTEL ENCERRONA

⚪🟣🌿
Luces tenues.
Vibra high.

🎟️ Puerta S/30

📍 Zona MegaPlaza
📲 wa.me/51904265831?text=Info\`
      ],
      SFW: []
    }
  ]
};`;

content = content.replace(/const FLYER_COPYS[\s\S]*?\]\s*};/, replacement);

fs.writeFileSync('App.tsx', content, 'utf-8');
console.log('App.tsx COPYS updated.');
