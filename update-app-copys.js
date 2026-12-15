import fs from 'fs';

let content = fs.readFileSync('App.tsx', 'utf-8');

const newCopys = `const FLYER_COPYS: Partial<Record<Format, CopyVariant[]>> = {
  PRINCIPAL: [
    {
      title: 'Caption Flyer Principal',
      NSFW: [
        \`🔥 *BEARDLY — HOTEL ENCERRONA*

*Sábado 09/05 · 7PM–7AM*
MegaPlaza · Independencia

Hay noches donde todos se van temprano.

Y hay otras donde la música sigue, el humo 🌿 se queda arriba y nadie quiere bajar la vibra high.

Esta vez:
*edición dulcera ch3m para entendidos* ⚪🌿

Osos, lobos, nutrias, gym velludos, alfas y afines.

💵 *Preventa S/24 hasta 08/05*
🚪 *Puerta S/33*
👥 *Dúo dulcero (⚪/🌿): S/30 c/u*

👉 wa.me/51904265831?text=Info\`
      ],
      SFW: []
    }
  ],
  STORY: [
    {
      title: 'Pieza 1 (Story/Feed): Vibra',
      NSFW: [
        \`Nadie va a querer bajar la vibra high.

La música va a seguir, el humo 🌿 va a quedar arriba y la madrugada no está pensada para cortarse temprano.

MegaPlaza · Independencia
wa.me/51904265831?text=Lista\`
      ],
      SFW: []
    },
    {
      title: 'Pieza 2 (Story/Feed): Medianoche',
      NSFW: [
        \`Después de medianoche cambia el ambiente.

Pasan las horas, la música sigue y la vibra empieza a sentirse distinta ⚪🌿

Preventa S/24 hasta 08/05.
wa.me/51904265831?text=Hotel\`
      ],
      SFW: []
    },
    {
      title: 'Pieza 3 (X 16:9 / Story): Hasta las 7AM',
      NSFW: [
        \`La música va a seguir hasta las 7AM.

Osos, lobos, nutrias, gym velludos, alfas y afines compartiendo madrugada hasta el amanecer.

MegaPlaza · Independencia
wa.me/51904265831?text=Lista\`
      ],
      SFW: []
    },
    {
      title: 'Pieza 4 (Square/Story): Madrugada',
      NSFW: [
        \`La madrugada va a pegar distinto.

Hay noches donde todos se van temprano.
Y hay otras donde nadie quiere cortar la vibra.

Preventa S/24.
wa.me/51904265831?text=Info\`
      ],
      SFW: []
    }
  ],
  COVER: [
    {
      title: 'Tuit Autónomo 1',
      NSFW: [
        \`🔥 HOTEL ENCERRONA

09/05 · 7PM–7AM
MegaPlaza · Independencia

Edición dulcera ch3m ⚪🌿
Osos, lobos, nutrias, gym velludos, alfas y afines.

Preventa S/24 hasta el 08/05.
Dúo dulcero S/30 c/u.

wa.me/51904265831?text=Lista\`
      ],
      SFW: []
    },
    {
      title: 'Tuit Autónomo 2',
      NSFW: [
        \`🔥 HOTEL ENCERRONA

Este sábado Beardly vuelve al hotel:
09/05 · 7PM–7AM
MegaPlaza · Independencia

Osos, lobos, nutrias, gym velludos, alfas y afines ⚪🌿

Preventa activa hasta el 08/05.

wa.me/51904265831?text=Hotel\`
      ],
      SFW: []
    }
  ],
  FLYER_DM1: [
    {
      title: 'DM Pitch Inicial',
      NSFW: [
        \`Hola.

Te cuento.

Somos *Beardly* y esta edición vuelve como:

🔥 *HOTEL ENCERRONA*

09/05 · 7PM–7AM
MegaPlaza · Independencia

Una madrugada larga entre música, humo 🌿 y vibra high.

Esta vez:
*edición dulcera ch3m para entendidos* ⚪🌿

Perfil Beardly:
osos, lobos, nutrias, gym velludos, alfas y afines.

💵 Preventa S/24 hasta 08/05
👥 Dúo dulcero S/30 c/u

¿Te paso los pasos?\`
      ],
      SFW: []
    }
  ],
  FLYER_DM2: [
    {
      title: 'DM Pago',
      NSFW: [
        \`Para reservar:

Yape / Plin al *904 265 831*.
Envías captura y quedas en lista.

Luego se te suma al grupo Beardly.

La dirección exacta y habitación se pasan en confirmados.

En recepción se paga *S/10* al llegar.\`
      ],
      SFW: []
    }
  ],
  FLYER_DM3: [
    {
      title: 'DM Follow-up',
      NSFW: [
        \`Hola.

Te escribo porque mañana cierra la preventa de *HOTEL ENCERRONA*.

Si separas hoy antes de las *8PM*, todavía alcanzas el menor precio disponible ⚪🌿

¿Te dejo en lista?\`
      ],
      SFW: []
    }
  ],
  COUNTDOWN_24H: [
    {
      title: 'Caption: 24 Horas',
      NSFW: [
        \`Mañana es HOTEL ENCERRONA.

Edición dulcera ch3m para entendidos ⚪🌿

Preventa activa.
wa.me/51904265831?text=24h\`
      ],
      SFW: []
    }
  ],
  TODAY: [
    {
      title: 'Caption: Hoy Evento',
      NSFW: [
        \`Hoy es HOTEL ENCERRONA.

MegaPlaza · Independencia.
Confirmados atentos al grupo.

La madrugada va larga ⚪🌿\`
      ],
      SFW: []
    }
  ],
  PROMO_FLASH: [
    {
      title: 'Caption: Cierra Preventa',
      NSFW: [
        \`Cierra preventa.

Después queda precio puerta si hay cupos.

HOTEL ENCERRONA
09/05 · 7PM–7AM
wa.me/51904265831?text=Lista\`
      ],
      SFW: []
    },
    {
      title: 'Caption: Preventa Cerrada',
      NSFW: [
        \`Preventa cerrada.

Todavía puedes entrar a lista si quedan cupos.

09/05 · 7PM–7AM
wa.me/51904265831?text=Cupos\`
      ],
      SFW: []
    }
  ]
};`;

const startIndex = content.indexOf('const FLYER_COPYS');
const endIndex = content.indexOf('const IMAGES_NSFW');

if (startIndex !== -1 && endIndex !== -1) {
  content = content.substring(0, startIndex) + newCopys + '\n\n' + content.substring(endIndex);
  fs.writeFileSync('App.tsx', content, 'utf-8');
  console.log('App.tsx updated successfully');
} else {
  console.log('Could not find markers in App.tsx');
}
