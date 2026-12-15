const fs = require('fs');

let content = fs.readFileSync('App.tsx', 'utf8');

const regex = /const COPYS: Record<string, \{ NSFW: string\[\], SFW: string\[\] \}> = \{[\s\S]*?\};\n\nconst IMAGES_NSFW =/m;

const newCopys = `const COPYS: Record<string, { NSFW: string[], SFW: string[] }> = {
  COPY_MAIN: {
    NSFW: [
      \`Hola,\\nte cuento.\\n\\nHacemos reus BBK con opción de usar o reservar dulces, dentro de una vibra ch3ms3x bien llevada.\\n\\nLa idea es una miniorgia privada, en un espacio más controlado, donde la gente entra en la misma onda y se da una conexión más real… tipo patas o gente que recién se está conociendo, pero ya alineados.\\n\\nEs en habitación de hotel: luz tenue, videos xxx, música que empila… todo acompaña.\\n\\nLo que resume la reu:\\nBBK · batir leche · vibra high\\n🍬⚪👃🍃🟣🔥\\n\\nEn esta edición nos acompaña:\\n🔥 Miguel 🇻🇪🍆 — ACT 20CM participativo\\n\\nLa preventa está en S/20 hasta 30/4, luego sube a S/30.\\n\\nTambién puedes venir con tu pata:\\nS/25 c/u → 🍃 o ⚪ (para compartir)\\n\\nFiltro Beardly:\\nbarba o vello visible 🧔🏿💪\\nvibra masculina: osos, lobos, gym y fans semi-velludos\\n\\nTe paso cómo separarlo y te dejo dentro.\`
    ],
    SFW: [
      \`Hola,\\nte cuento.\\n\\nHacemos reuniones privadas con opción a pasarla bien en confianza y buena vibra.\\n\\nLa idea es tener un espacio donde la gente entra en la misma onda, tipo patas o gente que recién se conoce pero alineados.\\n\\nEs un espacio privado: música, charla, buena energía… todo acompaña.\\n\\nEn esta edición nos acompaña:\\n🔥 Miguel 🇻🇪 — VIP\\n\\nLa preventa está en S/20 hasta el 30/4, luego sube a S/30.\\n\\nTambién puedes venir en modo Dúo:\\nS/25 c/u\\n\\nFiltro exclusivo:\\nbarba o vello visible 🧔🏿💪\\nvibra relajada y masculina\\n\\nSi te animas, te paso cómo separar.\`
    ]
  },
  COPY_STORY: {
    NSFW: [
      \`🔥 Cuarto de hotel. Luz tenue. Música que empila.\\nUna reu donde de verdad conectas, sin tanta gente mirando.\\n\\nBEARDLY HOTEL ENCERRONA 🧔‍♂️\\n\\n🗓 Sábado 02/05\\n📍 MegaPlaza (Privado)\\n\\nÚltimos cupos en preventa 🔥\\nMírate el flyer, entra en la onda y me dices si te sumas.\\n👉 \${WHATS_LINK}Info%20encerrona\`
    ],
    SFW: [
      \`✨ Fin de semana distinto. Un espacio privado exclusivo por Lima Norte.\\nPoca gente, máxima conexión.\\n\\nBEARDLY ENCUENTRO 🧔‍♂️\\n\\n🗓 Sábado 02/05\\n📍 Privado (Zona MegaPlaza)\\n\\nAprovecha los accesos en preventa.\\n👉 \${WHATS_LINK}Info%20reunion\`
    ]
  },
  COPY_SHARE: {
    NSFW: [
      \`¿Reu masiva donde nadie conecta…\\no cuarto cerrado entre machos?\\n\\nBEARDLY — HOTEL ENCERRONA\\n\\nHabitación de hotel · luz tenue\\nvideos xxx · música que empila\\ngente que entra en la misma onda\\n\\nBBK · batir leche · vibra high\\n🍬⚪👃🍃🟣🔥\\n\\n🔥 Miguel 🇻🇪🍆 — ACT 20CM participativo\\n\\nPreventa S/20\\nVen con tu pata S/25 c/u (🍃 o ⚪)\\n\\n👉 \${WHATS_LINK}Info%20encerrona\`
    ],
    SFW: [
      \`¿Reu donde nadie encaja...\\no un privado entre patas con buena onda?\\n\\nBEARDLY — HOTEL ENCUENTRO 🧔‍♂️\\n\\nEspacio privado · buena música · gente selecta\\n\\nInvitado de la noche: Miguel 🇻🇪\\n\\nAcceso Preventa S/20\\nAcceso Dúo S/25 c/u\\n\\n👉 Reserva tu cupo: \${WHATS_LINK}Info%20reunion\`
    ]
  },
  COPY_PAYMENT: {
    NSFW: [
      \`💰 Reserva / pago\\n\\n— Yape / Plin al 904 265 831\\n— Me mandas la captura\\n— Con eso quedas en lista\\n\\n💵 Entradas\\n\\n• Preventa: S/20\\n• Luego: S/30\\n\\n• Ven con tu pata: S/25 c/u\\n→ 🍃 o ⚪\\n\\n📍 Ubicación el mismo día\\n🏨 Recepción S/10\`
    ],
    SFW: [
      \`💰 Reserva / pago\\n\\n— Yape / Plin al 904 265 831\\n— Me mandas la captura\\n— Con eso quedas en lista\\n\\n💵 Entradas\\n\\n• Preventa: S/20\\n• Luego: S/30\\n\\n• Ven con tu pata: S/25 c/u\\n\\n📍 Ubicación el mismo día\\n🏨 Recepción S/10\`
    ]
  },
  COPY_POSTPAGO: {
    NSFW: [
      \`Pago recibido.\\n\\nPor favor pásame:\\n— Nombre o nick\\n— Tu onda (activo, versátil, etc.)\\n— Foto para reconocimiento\\n— (Opcional) una foto hot\\n\\nTe vamos a añadir al grupo general (Velludos Atractivos / Beardly).\\n\\nUn día antes se crea el grupo privado de participantes.\\nAhí enviamos la ubicación exacta el mismo día del evento.\`
    ],
    SFW: [
      \`Pago recibido.\\n\\nPor favor pásame:\\n— Nombre o nick\\n— Foto para reconocimiento\\n\\nTe vamos a añadir al grupo general (Velludos Atractivos / Beardly).\\n\\nUn día antes se crea el grupo privado de participantes.\\nAhí enviamos la ubicación exacta el mismo día del evento.\`
    ]
  },
  COPY_LOCATION: {
    NSFW: [
      \`🔥 CÓDIGOS ACTIVOS - HOTEL ENCERRONA 🔥\\nArrancamos 11 PM. ¡Llegó el momento de entrar en la onda! 🧔‍♂️💪\\n\\n📍 UBICACIÓN EXACTA:\\nCalle C 151, Mz B Lt 42, Urb. Panamericana Norte, Independencia.\\n(Ref: Espaldas de MegaPlaza, ruta Parque Industrial).\\n\\n🏢 INGRESO:\\nBusca el letrero "Gran Hotel". En recepción, cancelas tu cover de S/10 y subes directo al 2do piso: HABITACIÓN 310 (A nombre de César Oncoy).\\n\\n¡Pasa y acomódate! 😈\`
    ],
    SFW: [
      \`📍 COORDENADAS DE REUNIÓN - HOY 📍\\nTodo listo. Iniciamos a las 11 PM 🧔💪.\\n\\n📍 UBICACIÓN:\\nCalle C 151, Mz B Lt 42, Urb. Panamericana Norte, Independencia.\\n(Ref: Detrás del C.C. MegaPlaza).\\n\\n🏢 PROTOCOLO:\\nFachada "Gran Hotel". Recepción solicita S/10 de ingreso. Dirígete al 2do piso, HABITACIÓN 310 (Reserva César Oncoy).\\n\\n¡Nos vemos en un rato! ✨\`
    ]
  },
  COPY_PINNED: {
    NSFW: [
      \`📌 HOTEL ENCERRONA BEARDLY — 02/05\\n\\nSolo gente en la misma vibra, cero mirones.\\nLuz tenue, videos xxx, BBK, batir leche, 🍬⚪👃🍃🟣🔥\\n\\nMiguel 🇻🇪🍆 — ACT 20CM participativo\\n\\n🎟 Accesos en Preventa:\\n- Individual: S/20\\n- Dúo: S/25 c/u (con cuota 🍃 o ⚪)\\n\\n📍 Ubicación exacta (Zona MegaPlaza) se enviará al grupo privado de participantes el mismo día del evento.\\n\\n👉 Mándame inbox para registrarte y pasarte los pasos.\`
    ],
    SFW: [
      \`📌 ENCUENTRO BEARDLY — 02/05\\n\\nSolo gente en la misma onda, espacio privado y buena charla.\\n\\nInvitado VIP: Miguel 🇻🇪\\n\\n🎟 Accesos en Preventa:\\n- Individual: S/20\\n- Dúo: S/25 c/u\\n\\n📍 Ubicación exacta (Zona MegaPlaza) se enviará al grupo privado de participantes el mismo día del evento.\\n\\n👉 Escríbenos por inbox para apuntarte y darte los datos.\`
    ]
  },
  COPY_TWEET: {
    NSFW: [
      \`¿Reu masiva donde nadie conecta…\\no algo que sí se siente?\\n\\nBEARDLY — HOTEL ENCERRONA\\n\\nCuarto · luz tenue · gente en la misma vibra\\n\\n🔥 Miguel 🇻🇪🍆 — ACT 20CM\\n\\nS/20 preventa\\nS/25 c/u dúo (1G compartido 🍃 o ⚪)\\n\\n🍬⚪👃🍃🟣🔥\\n\\n👉 \${WHATS_LINK}Info%20Hotel\\n\\nRT 🔁🔥\`
    ],
    SFW: [
      \`¿Buscas un plan distinto este finde? ✨🧔‍♂️💪\\n\\nSábado 02/05 | Zona Independencia.\\nAmbiente reservado entre patas. Aforo limitado y gente en tu misma onda.\\n\\n👉 Cupos y reservas aquí: \${WHATS_LINK}INFO%20EVENTO\\n\\nRT 🔁✨\`
    ]
  }
};

const IMAGES_NSFW =`;

content = content.replace(regex, newCopys);

const regex2 = /case 'AVATAR': return <AvatarFlyer bgImage=\{bgImage\} isCensored=\{isCensored\} layoutSize=\{currentSize\} \/>;/
const newRender = `case 'AVATAR': return <AvatarFlyer bgImage={bgImage} isCensored={isCensored} layoutSize={currentSize} />;
      case 'FLYER_DM1': return <FlyerDM1 bgImage={bgImage} isCensored={isCensored} layoutSize={currentSize} />;
      case 'FLYER_DM2': return <FlyerDM2 bgImage={bgImage} isCensored={isCensored} layoutSize={currentSize} />;
      case 'FLYER_DM3': return <FlyerDM3 bgImage={bgImage} isCensored={isCensored} layoutSize={currentSize} />;`

content = content.replace(regex2, newRender);

fs.writeFileSync('App.tsx', content);
