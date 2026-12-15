export type SlideLayoutStyle =
  | 'COVER_SPLIT'
  | 'EDITORIAL_ASYMMETRIC'
  | 'TYPE_STATEMENT'
  | 'CONTRAST_DUAL'
  | 'CHECKLIST_SCENIC'
  | 'IDENTITY_CLOSE';

export interface EditorialPoint {
  label: string;
  detail: string;
}

export interface CreativeEditorialSlide {
  chapter: string;
  headline: string;
  accentWord: string;
  lead: string;
  points: [EditorialPoint, EditorialPoint];
  closingLine: string;
  layoutStyle?: SlideLayoutStyle;
  sceneTag?: string;
}

export interface CarouselSeriesMeta {
  id: 'CARRUSEL_OSOS' | 'CARRUSEL_MACHO_ALFA' | 'CARRUSEL_CHEM_USERS';
  title: string;
  concept: string;
  seriesLabel: string;
  slides: CreativeEditorialSlide[];
  caption: string;
  commentQuestion: string;
  hashtags: string;
}

export const CAROUSEL_CULTURA_BEAR: CarouselSeriesMeta = {
  id: 'CARRUSEL_OSOS',
  title: 'CARRUSEL 1 — CULTURA BEAR',
  concept: '«No todos los osos son iguales»',
  seriesLabel: 'CULTURA BEAR · LIMA NORTE',
  slides: [
    {
      chapter: '01 · CULTURA BEAR',
      headline: 'NO TODOS LOS OSOS',
      accentWord: 'SON IGUALES',
      lead: 'La cultura bear no cabe en una sola silueta. Hay cuerpos, edades y estilos distintos; esta gu\u00eda ayuda a reconocerlos sin encasillar a nadie.',
      points: [
        { label: 'Identidad Real', detail: 'Cada cuerpo y contextura aporta magnetismo distinto.' },
        { label: 'Sin Estereotipos', detail: 'La manada se reconoce en vivo, no en filtros.' },
      ],
      closingLine: 'Desliza: seis perfiles, una cultura diversa.',
      layoutStyle: 'COVER_SPLIT',
      sceneTag: 'PORTADA EDITORIAL',
    },
    {
      chapter: '02 · BEAR CLÁSICO',
      headline: 'PESO,',
      accentWord: 'BARBA Y CALMA',
      lead: 'El perfil cl\u00e1sico suele asociarse con contextura robusta y vello corporal; no existe una medida que defina qui\u00e9n pertenece.',
      points: [
        { label: 'Presencia Física', detail: 'Contextura robusta, abrazo firme y mirada directa.' },
        { label: 'Ritmo Propio', detail: 'Sostiene la tensión sin apuro desde el primer saludo.' },
      ],
      closingLine: 'El núcleo clásico que sostiene la noche.',
      layoutStyle: 'EDITORIAL_ASYMMETRIC',
      sceneTag: 'ARQUETIPO 01',
    },
    {
      chapter: '03 · MUSCLE BEAR',
      headline: 'VOLUMEN DENSO',
      accentWord: 'Y EMPUJE',
      lead: 'El muscle bear combina musculatura y rasgos de la est\u00e9tica bear. Es una variante entre muchas, no una escala de valor.',
      points: [
        { label: 'Arquitectura', detail: 'Trapecio marcado, piernas firmes y barba cerrada.' },
        { label: 'En Escena', detail: 'Combina control físico con intensidad sostenida.' },
      ],
      closingLine: 'Masa y carácter en un mismo cuerpo.',
      layoutStyle: 'TYPE_STATEMENT',
      sceneTag: 'ARQUETIPO 02',
    },
    {
      chapter: '04 · OSO MORENO LATINO',
      headline: 'PIEL MORENA,',
      accentWord: 'CARÁCTER LOCAL',
      lead: 'La escena local tambi\u00e9n tiene voz propia: tonos de piel, vello, estilos y formas de presentarse que no caben en una plantilla importada.',
      points: [
        { label: 'Atractivo Directo', detail: 'Barba tupida, sonrisa segura y trato frontal.' },
        { label: 'Química Real', detail: 'Convierte la conversación corta en tensión inmediata.' },
      ],
      closingLine: 'Identidad latina a puerta cerrada.',
      layoutStyle: 'CONTRAST_DUAL',
      sceneTag: 'ARQUETIPO 03',
    },
    {
      chapter: '05 · WOLF & OTTER',
      headline: 'WOLF & OTTER:',
      accentWord: 'AGILIDAD E INSTINTO',
      lead: 'Wolf y otter muestran otras combinaciones de contextura, vello y estilo. La diversidad no se mide por el volumen corporal.',
      points: [
        { label: 'Otter', detail: 'Contextura ligera o media, pecho peludo y movilidad.' },
        { label: 'Wolf', detail: 'Atlético, barba perfilada y lectura rápida del grupo.' },
      ],
      closingLine: 'Los que mantienen el cuarto despierto.',
      layoutStyle: 'CONTRAST_DUAL',
      sceneTag: 'ARQUETIPO 04',
    },
    {
      chapter: '06 · BEAR DADDY & POLAR',
      headline: 'CANAS,',
      accentWord: 'CRITERIO Y TEMPLE',
      lead: 'La edad y la experiencia tambi\u00e9n forman parte de la cultura bear. No hay una sola manera de representar la madurez.',
      points: [
        { label: 'Lectura Experta', detail: 'Experiencia real leyendo silencios y gestos.' },
        { label: 'Seguridad', detail: 'Transmite confianza a quienes llegan por primera vez.' },
      ],
      closingLine: 'Aplomo que eleva todo el entorno.',
      layoutStyle: 'EDITORIAL_ASYMMETRIC',
      sceneTag: 'ARQUETIPO 05',
    },
    {
      chapter: '07 · CHASERS & AFINES',
      headline: 'CHASERS &',
      accentWord: 'ATRACCIÓN HONESTA',
      lead: 'Admiradores y chasers tambi\u00e9n forman parte de la escena cuando el inter\u00e9s es genuino y el trato respeta a todas las personas.',
      points: [
        { label: 'Afinidad Clara', detail: 'El gusto auténtico se nota apenas cruzas mirada.' },
        { label: 'Cero Prejuicios', detail: 'Importa la actitud y el respeto, no una talla única.' },
      ],
      closingLine: 'La cultura crece cuando hay diversidad y respeto.',
      layoutStyle: 'CHECKLIST_SCENIC',
      sceneTag: 'ARQUETIPO 06',
    },
    {
      chapter: '08 · COMUNIDAD BEARDLY',
      headline: 'LA MANADA',
      accentWord: 'EN LIMA NORTE',
      lead: 'La cultura bear se construye con diversidad, afinidad y respeto. Guarda esta gu\u00eda y comp\u00e1rtela con quien quiera conocer la escena.',
      points: [
        { label: 'Sello @BEARDLYREU', detail: 'Comunidad masculina adulta, discreta y sin caretas.' },
        { label: 'Edición 19 & 20 Dic', detail: 'Previa Navidad & Año Nuevo · Info por privado.' },
      ],
      closingLine: 'Guarda la gu\u00eda y comparte la diversidad bear.',
      layoutStyle: 'IDENTITY_CLOSE',
      sceneTag: 'CIERRE DE SERIE',
    },
  ],
  caption: `
  La cultura bear tiene muchas formas.
  
  Cambian los cuerpos, las edades, los estilos y las formas de estar en comunidad. Clásico, muscle, moreno, wolf, otter, daddy y chaser describen afinidades, no categorías cerradas.
  
  Guarda la guía y compártela sin convertirla en una regla para los demás.
  `,
  commentQuestion: '¿Qué rasgo de estilo o actitud te hace sentir parte de la cultura bear?',
  hashtags: '#CulturaBear #BearCommunity #LimaNorte #Beardly',
};

export const CAROUSEL_MASCULINIDAD_CODIGO: CarouselSeriesMeta = {
  id: 'CARRUSEL_MACHO_ALFA',
  title: 'CARRUSEL 2 — MASCULINIDAD Y CÓDIGO DEL CUARTO',
  concept: '«La actitud se nota antes de hablar»',
  seriesLabel: 'CÓDIGO DEL CUARTO · BEARDLY',
  slides: [
    {
      chapter: '01 · CÓDIGO DEL CUARTO',
      headline: 'LA ACTITUD SE NOTA',
      accentWord: 'ANTES DE HABLAR',
      lead: 'La primera impresi\u00f3n empieza en la entrada: c\u00f3mo saludas, observas y dejas espacio dice m\u00e1s que cualquier pose.',
      points: [
        { label: 'Tensión Real', detail: 'Menos ruido y más presencia física desde el umbral.' },
        { label: 'Entorno Adulto', detail: 'A puerta cerrada cada gesto cuenta el doble.' },
      ],
      closingLine: 'Ocho claves para compartir un espacio con respeto.',
      layoutStyle: 'COVER_SPLIT',
      sceneTag: 'GANCHO INICIAL',
    },
    {
      chapter: '02 · PRESENCIA Y SEGURIDAD',
      headline: 'QUIEN SE SIENTE',
      accentWord: 'SEGURO NO COMPITE',
      lead: 'Saluda con naturalidad, observa el ambiente y no conviertas la seguridad en una competencia.',
      points: [
        { label: 'Escena 01', detail: 'Pasos tranquilos, contacto visual claro y tono bajo.' },
        { label: 'Contraste', detail: 'El nervioso habla de más; el seguro observa primero.' },
      ],
      closingLine: 'La seguridad no hace ruido.',
      layoutStyle: 'CONTRAST_DUAL',
      sceneTag: 'ESCENA · PRESENCIA',
    },
    {
      chapter: '03 · INICIATIVA CON CRITERIO',
      headline: 'DAR EL PRIMER PASO',
      accentWord: 'SIN ROBAR FOCO',
      lead: 'Acercarte con inter\u00e9s est\u00e1 bien; avanzar requiere una respuesta clara. La iniciativa nunca sustituye el consentimiento.',
      points: [
        { label: 'Gesto Directo', detail: 'Acercamiento firme, mano segura y lectura inmediata.' },
        { label: 'Fluidez', detail: 'Sumar ritmo al grupo en lugar de bloquear la escena.' },
      ],
      closingLine: 'Iniciativa limpia = tensión compartida.',
      layoutStyle: 'TYPE_STATEMENT',
      sceneTag: 'ESCENA · INICIATIVA',
    },
    {
      chapter: '04 · LECTURA DEL AMBIENTE',
      headline: 'SABER LEER',
      accentWord: 'EL CUARTO',
      lead: 'Leer el ambiente tambi\u00e9n significa notar cu\u00e1ndo alguien quiere conversar, participar, descansar o quedarse al margen.',
      points: [
        { label: 'Sintonía', detail: 'Observa el lenguaje corporal antes de intervenir.' },
        { label: 'Convivencia', detail: 'Nadie queda mirando desde afuera sin participar.' },
      ],
      closingLine: 'El buen criterio mantiene vivo el cuarto.',
      layoutStyle: 'EDITORIAL_ASYMMETRIC',
      sceneTag: 'ESCENA · AMBIENTE',
    },
    {
      chapter: '05 · ESTÉTICA NOCTURNA',
      headline: 'LÁTEX, ARNÉS',
      accentWord: 'Y PIEL',
      lead: 'L\u00e1tex, cuero y luz baja construyen una est\u00e9tica; son elecciones visuales, no requisitos para pertenecer a la comunidad.',
      points: [
        { label: 'Materiales', detail: 'Bañador o trusa de látex, cuero ajustado y piel limpia.' },
        { label: 'Iluminación', detail: 'Luz tenue lateral que resalta hombros y volumen.' },
      ],
      closingLine: 'Estética directa, cero adornos de sobra.',
      layoutStyle: 'CHECKLIST_SCENIC',
      sceneTag: 'ESTÉTICA BEARDLY',
    },
    {
      chapter: '06 · COMUNICACIÓN Y LÍMITES',
      headline: 'UN SÍ FIRME.',
      accentWord: 'UN NO INMEDIATO.',
      lead: 'El consentimiento se comunica y puede cambiar. Una duda o un l\u00edmite son motivo para parar y preguntar, sin insistir.',
      points: [
        { label: 'Consentimiento', detail: 'Todo contacto parte del interés mutuo real.' },
        { label: 'Confianza', detail: 'Saber que hay respeto permite soltarse por completo.' },
      ],
      closingLine: 'Límites claros multiplican la entrega.',
      layoutStyle: 'CONTRAST_DUAL',
      sceneTag: 'ACUERDO ADULTO',
    },
    {
      chapter: '07 · DISCRECIÓN ABSOLUTA',
      headline: 'TELÉFONOS',
      accentWord: 'FUERA DE ESCENA',
      lead: 'No fotograf\u00edes, grabes ni compartas datos de otras personas. La privacidad tambi\u00e9n contin\u00faa despu\u00e9s de salir.',
      points: [
        { label: 'Privacidad', detail: 'Equipos guardados antes de iniciar la jornada.' },
        { label: 'Identidad', detail: 'Punto de encuentro solo para confirmados por privado.' },
      ],
      closingLine: 'La privacidad se respeta dentro y fuera del encuentro.',
      layoutStyle: 'TYPE_STATEMENT',
      sceneTag: 'CÓDIGO PRIVADO',
    },
    {
      chapter: '08 · SELLO BEARDLY',
      headline: 'CUARTO PRIVADO',
      accentWord: 'PARA QUIEN ENTIENDE',
      lead: 'Un buen encuentro no depende de una pose: depende de respeto, l\u00edmites y cuidado compartido. Esa es la base del c\u00f3digo Beardly.',
      points: [
        { label: 'Comunidad', detail: 'Encuentros +18 filtrados en LIMA NORTE.' },
        { label: 'Conversación', detail: 'Escríbenos por privado cuando quieras saber más.' },
      ],
      closingLine: 'Guarda el c\u00f3digo y comp\u00e1rtelo con responsabilidad.',
      layoutStyle: 'IDENTITY_CLOSE',
      sceneTag: 'MANIFIESTO',
    },
  ],
  caption: `
  La seguridad no consiste en dominar la escena.
  
  Empieza con respeto, lectura del ambiente, consentimiento claro y privacidad. Una invitación no es una obligación; cualquier límite se escucha sin insistir.
  
  Guarda estas claves para compartir espacios con criterio.
  `,
  commentQuestion: '¿Qué gesto te demuestra que alguien respeta el espacio compartido?',
  hashtags: '#CodigoDelCuarto #Consentimiento #Privacidad #CulturaBear #LimaNorte #Beardly',
};

export const CAROUSEL_AFTER_SESIONES: CarouselSeriesMeta = {
  id: 'CARRUSEL_CHEM_USERS',
  title: 'CARRUSEL 3 — AFTER Y CULTURA DE SESIONES LARGAS',
  concept: '«La noche también exige saber cuidarse»',
  seriesLabel: 'AUTOCUIDADO & AFTER · LIMA NORTE',
  slides: [
    {
      chapter: '01 · AFTER CONSCIENTE',
      headline: 'LA NOCHE EXIGE',
      accentWord: 'SABER CUIDARSE',
      lead: 'Una noche larga no se mide por cu\u00e1nto aguantas. Se disfruta mejor cuando preparas el cuerpo y sabes cu\u00e1ndo bajar el ritmo.',
      points: [
        { label: 'Contraste Real', detail: 'Energía nocturna equilibrada con criterio adulto.' },
        { label: 'Bienestar', detail: 'Cuidarte antes y durante mejora toda la experiencia.' },
      ],
      closingLine: 'Ocho h\u00e1bitos sencillos para cuidarte mejor.',
      layoutStyle: 'COVER_SPLIT',
      sceneTag: 'ENFOQUE RESPONSABLE',
    },
    {
      chapter: '02 · HIDRATACIÓN REAL',
      headline: 'AGUA Y SALES',
      accentWord: 'ANTES DE LA SED',
      lead: 'Con calor y movimiento, el cuerpo pierde l\u00edquidos. Ten agua disponible y bebe con regularidad, sin esperar a sentir mucha sed.',
      points: [
        { label: 'Constancia', detail: 'Pequeños sorbos cada 30–40 minutos durante la noche.' },
        { label: 'Electrolitos', detail: 'Alterna agua fresca con bebida rehidratante.' },
      ],
      closingLine: 'Cuerpo hidratado sostiene mejor el ritmo.',
      layoutStyle: 'EDITORIAL_ASYMMETRIC',
      sceneTag: 'HÁBITO 01',
    },
    {
      chapter: '03 · DESCANSO Y PAUSAS',
      headline: 'PAUSAR A TIEMPO',
      accentWord: 'ES INTELIGENCIA',
      lead: 'Una pausa breve, aire fresco y tiempo para recuperar el aliento tambi\u00e9n forman parte de la noche.',
      points: [
        { label: 'Escucha Física', detail: 'Si notas mareo o cansancio, detente sin excusas.' },
        { label: 'Recuperación', detail: 'Dormir bien al día siguiente completa el ciclo.' },
      ],
      closingLine: 'Nadie demuestra nada ignorando el agotamiento.',
      layoutStyle: 'TYPE_STATEMENT',
      sceneTag: 'HÁBITO 02',
    },
    {
      chapter: '04 · ALIMENTACIÓN PREVIA',
      headline: 'NO SALGAS',
      accentWord: 'CON ESTÓMAGO VACÍO',
      lead: 'No llegues en ayunas. Una comida que toleres bien antes de salir ayuda a evitar un baj\u00f3n de energ\u00eda.',
      points: [
        { label: 'Antes de Salir', detail: 'Evita comidas muy pesadas o pasar horas en ayuno.' },
        { label: 'Al Cerrar', detail: 'Ten algo nutritivo y agua listos al regresar.' },
      ],
      closingLine: 'La preparación empieza horas antes.',
      layoutStyle: 'CONTRAST_DUAL',
      sceneTag: 'HÁBITO 03',
    },
    {
      chapter: '05 · HIGIENE Y PIEL',
      headline: 'DUCHA PREVIA,',
      accentWord: 'PIEL CUIDADA',
      lead: 'Llega con higiene, seca la piel cuando haga falta y evita la fricci\u00f3n excesiva. Revisa que cada producto sea compatible con tu piel y prendas.',
      points: [
        { label: 'Lubricación', detail: 'Prioriza fórmulas compatibles con tu piel y material.' },
        { label: 'Aseo Continuo', detail: 'Toalla limpia y aseo rápido entre momentos.' },
      ],
      closingLine: 'El cuidado personal también es respeto.',
      layoutStyle: 'CHECKLIST_SCENIC',
      sceneTag: 'HÁBITO 04',
    },
    {
      chapter: '06 · DECISIONES CONSCIENTES',
      headline: 'CERO MEZCLAS',
      accentWord: 'NI RIESGOS INNECESARIOS',
      lead: 'Evita mezclar alcohol con otras sustancias: las combinaciones aumentan riesgos y hacen menos predecible la respuesta del cuerpo. Planifica una vuelta segura.',
      points: [
        { label: 'Reducción de Daños', detail: 'Nunca normalices excesos ni presiones a terceros.' },
        { label: 'Retorno Claro', detail: 'Batería cargada y traslado seguro definido antes.' },
      ],
      closingLine: 'Decidir con cabeza fría cuida tu salud.',
      layoutStyle: 'CONTRAST_DUAL',
      sceneTag: 'PREVENCIÓN DE RIESGOS',
    },
    {
      chapter: '07 · CUIDADO DEL GRUPO',
      headline: 'SI ALGUIEN PARA,',
      accentWord: 'TODO EL CUARTO RESPETA',
      lead: 'Si alguien pide agua, descanso o espacio, resp\u00e9talo. Acompa\u00f1ar sin presionar ni burlarse tambi\u00e9n es cuidado comunitario.',
      points: [
        { label: 'Atención Mutua', detail: 'Estar atentos si un compañero necesita descansar.' },
        { label: 'Entorno Cuidado', detail: 'La confianza nace cuando todos saben cuidarse.' },
      ],
      closingLine: 'Cuidar al otro sostiene la comunidad.',
      layoutStyle: 'EDITORIAL_ASYMMETRIC',
      sceneTag: 'CUIDADO MUTUO',
    },
    {
      chapter: '08 · CULTURA BEARDLY',
      headline: 'INTENSIDAD ADULTA',
      accentWord: 'CON CRITERIO',
      lead: 'El cuidado propio y mutuo permite compartir el espacio con m\u00e1s criterio. Guarda esta gu\u00eda y comp\u00e1rtela con tu c\u00edrculo.',
      points: [
        { label: 'Identidad @BEARDLYREU', detail: 'Comunidad bear nocturna consciente y discreta.' },
        { label: 'Comparte', detail: 'Envía este carrusel a quien cuida su ritmo.' },
      ],
      closingLine: 'El cuidado mutuo tambi\u00e9n forma parte de la cultura.',
      layoutStyle: 'IDENTITY_CLOSE',
      sceneTag: 'CIERRE EDITORIAL',
    },
  ],
  caption: `
  Disfrutar también exige cuidado.
  
  Agua disponible, pausas, comida antes de salir, higiene, evitar mezclas riesgosas y escuchar los límites propios y ajenos forman parte de una noche responsable.
  
  Guarda esta guía y compártela con quien cuida su ritmo.
  `,
  commentQuestion: '¿Qué habito te ayuda a cuidar tu ritmo durante una noche larga?',
  hashtags: '#Autocuidado #AfterConsciente #ReduccionDeRiesgos #ComunidadBear #Beardly',
};

export interface ReelShotItem {
  timecode: string;
  shotType: string;
  cameraMove: string;
  onScreenText: string;
  cutRhythm: string;
}

export interface ReelStoryboard {
  id: string;
  title: string;
  durationSec: number;
  hook0sMuted: string;
  audioTreatment: string;
  finalFrame: string;
  cta: string;
  caption: string;
  shots: ReelShotItem[];
}

export const REELS_STORYBOARDS_DATA: ReelStoryboard[] = [
  {
    id: 'REEL_01',
    title: 'Reel 01 · POV Cuarto Privado (8s)',
    durationSec: 8,
    hook0sMuted: 'Una mano guarda el teléfono fuera del cuadro; texto desde el primer fotograma: «AQUÍ NO SE GRABA».',
    audioTreatment: 'Golpe seco al guardar el teléfono, subgrave minimal a 118 BPM y cierre sin voz.',
    finalFrame: 'Wordmark BEARDLY + «PRIVACIDAD · CONSENTIMIENTO · RESPETO».',
    cta: 'Consulta la dinámica por DM; la ubicación exacta se comunica a confirmados.',
    caption: 'Un espacio privado exige límites claros: sin cámaras, sin grabaciones y consentimiento en cada interacción. @BEARDLYREU',
    shots: [
      { timecode: '0.0s – 1.8s', shotType: 'Plano cenital de mano guardando teléfono', cameraMove: 'Estático, encuadre limpio', onScreenText: 'AQUÍ NO SE GRABA', cutRhythm: 'Corte seco al cerrar el compartimento' },
      { timecode: '1.8s – 4.2s', shotType: 'Plano medio de puerta y silueta', cameraMove: 'Paneo lateral 15°', onScreenText: 'CERO CÁMARAS · CERO GRABACIONES', cutRhythm: 'Corte en dos tiempos' },
      { timecode: '4.2s – 6.4s', shotType: 'Silueta entrando a luz tenue cálida', cameraMove: 'Steadicam suave hacia adelante', onScreenText: 'CONSENTIMIENTO CLARO', cutRhythm: 'Rampa rápida 0.3s' },
      { timecode: '6.4s – 8.0s', shotType: 'Placa oscura + logo BEARDLY', cameraMove: 'Estático limpio', onScreenText: 'RESPETO · PRIVACIDAD · @BEARDLYREU', cutRhythm: 'Fade limpio a negro' },
    ],
  },
  {
    id: 'REEL_02',
    title: 'Reel 02 · Cultura Bear en 3 Texturas (7s)',
    durationSec: 7,
    hook0sMuted: 'Tres cortes breves: barba, hombros y estilos distintos; titular: «NO HAY UNA SOLA SILUETA».',
    audioTreatment: 'Beat hip-hop sobrio con tres golpes de bajo que marcan cada perfil; sin voz ni efectos invasivos.',
    finalFrame: 'Tarjeta editorial «CULTURA BEAR · PERFILES DIFERENTES · @BEARDLYREU».',
    cta: 'Explora el carrusel de cultura bear y comenta con respeto.',
    caption: 'La cultura bear reúne cuerpos, estilos, edades y actitudes distintas. No existe una sola forma de pertenecer. @BEARDLYREU',
    shots: [
      { timecode: '0.0s – 2.0s', shotType: 'Primer plano de barba y mandíbula', cameraMove: 'Zoom in digital 4%', onScreenText: 'NO HAY UNA SOLA SILUETA', cutRhythm: 'Corte a beat 1' },
      { timecode: '2.0s – 3.8s', shotType: 'Plano torso ancho / músculo denso', cameraMove: 'Tilt ascendente lento', onScreenText: 'CLÁSICO · MUSCLE · MORENO', cutRhythm: 'Corte rápido 1.8s' },
      { timecode: '3.8s – 5.5s', shotType: 'Dos siluetas conversando bajo luz baja', cameraMove: 'Estático con grano cine', onScreenText: 'WOLF · OTTER · DADDY · CHASER', cutRhythm: 'Corte seco' },
      { timecode: '5.5s – 7.0s', shotType: 'Cierre tipográfico Syne en alto contraste', cameraMove: 'Estático limpio', onScreenText: 'VARIEDAD SIN ETIQUETAS · @BEARDLYREU', cutRhythm: 'Golpe final seco' },
    ],
  },
  {
    id: 'REEL_03',
    title: 'Reel 03 · Código del Cuarto (9s)',
    durationSec: 9,
    hook0sMuted: 'Un teléfono queda guardado antes de entrar; texto desde el primer fotograma: «PRIVACIDAD NO SE NEGOCIA».',
    audioTreatment: 'Clic de cierre, ambiente nocturno discreto y pulso electrónico sobrio; sin voz.',
    finalFrame: '«CONSENTIMIENTO · PAUSA · PRIVACIDAD · @BEARDLYREU».',
    cta: 'Guarda el código del cuarto: los límites se acuerdan antes y se respetan durante.',
    caption: 'El código del cuarto se basa en consentimiento, privacidad y la posibilidad de parar sin presión. @BEARDLYREU',
    shots: [
      { timecode: '0.0s – 2.2s', shotType: 'Plano cenital de teléfono entrando en una bolsa', cameraMove: 'Estático', onScreenText: 'PRIVACIDAD NO SE NEGOCIA', cutRhythm: 'Corte al cerrar la bolsa' },
      { timecode: '2.2s – 4.8s', shotType: 'Detalle arnés de cuero ajustándose', cameraMove: 'Tracking corto horizontal', onScreenText: 'ACTITUD ANTES QUE RUIDO', cutRhythm: 'Corte rítmico' },
      { timecode: '4.8s – 7.2s', shotType: 'Contraluz de puerta entornada', cameraMove: 'Retroceso lento', onScreenText: 'RESPETO MUTUO · LIMA NORTE', cutRhythm: 'Transición corta' },
      { timecode: '7.2s – 9.0s', shotType: 'Logo BEARDLY + placa oscura', cameraMove: 'Estático', onScreenText: 'CÓDIGO DEL CUARTO · @BEARDLYREU', cutRhythm: 'Corte final limpio' },
    ],
  },
  {
    id: 'REEL_04',
    title: 'Reel 04 · Previa Navidad & Año Nuevo (6s)',
    durationSec: 6,
    hook0sMuted: 'Dos placas limpias desde el primer fotograma: «SÁB 19 · 23:00» y «DOM 20 · 16:00».',
    audioTreatment: 'Sintetizador grave breve, dos pulsos sincronizados con cada fecha y salida limpia sin urgencia artificial.',
    finalFrame: '«GANGx2 · 19 & 20 DIC · DETALLES POR DM».',
    cta: 'Consulta modalidad y disponibilidad por DM; tarifa de una fecha por confirmar.',
    caption: 'GANGx2 se reúne en Lima Norte los días 19 y 20 de diciembre. Consulta por DM la modalidad y los detalles confirmados. @BEARDLYREU',
    shots: [
      { timecode: '0.0s – 1.5s', shotType: 'Placa tipográfica de fechas', cameraMove: 'Entrada seca sin parpadeo', onScreenText: 'SÁB 19 · 23:00 / DOM 20 · 16:00', cutRhythm: 'Corte preciso al primer pulso' },
      { timecode: '1.5s – 3.5s', shotType: 'Plano medio de látex negro con luz lateral', cameraMove: 'Órbita sutil 10°', onScreenText: 'DOS FECHAS · UNA CONVERSACIÓN CLARA', cutRhythm: 'Corte en subida de sintetizador' },
      { timecode: '3.5s – 6.0s', shotType: 'Placa tipográfica BEARDLY · GANGx2', cameraMove: 'Estático limpio', onScreenText: 'DETALLES POR DM · @BEARDLYREU', cutRhythm: 'Hold legible 2.5s' },
    ],
  },
];

export interface InteractiveStoryItem {
  id: string;
  stage: 'Atraer' | 'Interactuar' | 'Segmentar' | 'Convertir';
  title: string;
  visualPrompt: string;
  stickerType: string;
  optionsOrPrompt: string;
  followUpDmRule: string;
}

export const INTERACTIVE_STORIES_DATA: InteractiveStoryItem[] = [
  {
    id: 'st-atraer-1',
    stage: 'Atraer',
    title: 'Estética del Cuarto · Voto Binario',
    visualPrompt: 'Foto oscura de látex + arnés bajo luz lateral cálida (NO XXX).',
    stickerType: 'Encuesta binaria',
    optionsOrPrompt: '🖤 Látex negro + arnés  /  🔥 Solo piel y barba',
    followUpDmRule: 'Quienes votan reciben saludo breve abriendo conversación natural sin spam.',
  },
  {
    id: 'st-interactuar-1',
    stage: 'Interactuar',
    title: 'Identificación Cultura Bear',
    visualPrompt: 'Lámina editorial con textura oscura y titular limpio en Syne.',
    stickerType: 'Encuesta / Quiz',
    optionsOrPrompt: '¿Qué perfil suma más en escena? Bear clásico / Muscle / Moreno / Wolf',
    followUpDmRule: 'Responde a quienes comentan invitándolos a guardar el Carrusel 1.',
  },
  {
    id: 'st-interactuar-2',
    stage: 'Interactuar',
    title: 'Termómetro Código del Cuarto',
    visualPrompt: 'Silueta masculina mirando al lente en cuarto con luz baja.',
    stickerType: 'Deslizador o Pregunta corta',
    optionsOrPrompt: '«Lo primero que miras al entrar a un cuarto privado: ___»',
    followUpDmRule: 'Reenvía mejores respuestas anónimas en la siguiente story para crear comunidad.',
  },
  {
    id: 'st-segmentar-1',
    stage: 'Segmentar',
    title: 'Filtro Previa Fiestas · Disponibilidad',
    visualPrompt: 'Portada limpia con fechas SÁB 19 (11 PM) y DOM 20 (4 PM) en LIMA NORTE.',
    stickerType: 'Encuesta de fecha',
    optionsOrPrompt: 'Sáb 19 noche (11 PM)  /  Dom 20 tarde (4 PM)  /  Ambas fechas',
    followUpDmRule: 'Muestra al DM Paso 1 según fecha votada y rol consultado.',
  },
  {
    id: 'st-convertir-1',
    stage: 'Convertir',
    title: 'Consulta de fecha y modalidad por DM',
    visualPrompt: 'Story 9:16 con las fechas del evento; sin precios de una fecha ni ubicaci\u00f3n exacta.',
    stickerType: 'Link / Sticker DM @BEARDLYREU',
    optionsOrPrompt: 'Escr\u00edbeme GANGx2 y dime qu\u00e9 fecha te interesa; te env\u00edo los datos confirmados.',
    followUpDmRule: 'Confirma fecha y modalidad; informa solo tarifas vigentes. No uses urgencia artificial ni prometas cupos sin revisar el registro.'
  },
];

export interface XThreadCardData {
  step: string;
  pillar: string;
  headline: string;
  highlight: string;
  quote: string;
  subline: string;
  cta: string;
}

export const X_THREAD_CARDS_REDESIGNED: XThreadCardData[] = [
  {
    step: '01 / 04',
    pillar: 'IDENTIDAD',
    headline: 'CERO BAR.',
    highlight: 'CUARTO PRIVADO.',
    quote: 'No hace falta un local lleno de desconocidos mirando pantallas. Basta un grupo masculino filtrado en LIMA NORTE a puerta cerrada.',
    subline: 'BEARDLY · ENCUENTRO PRIVADO +18',
    cta: 'Hilo 01/04 · Lee la serie ⬇️',
  },
  {
    step: '02 / 04',
    pillar: 'CULTURA BEAR & ESTÉTICA',
    headline: 'BARBA, LÁTEX',
    highlight: 'Y PRESENCIA.',
    quote: 'Osos clásicos, muscle bears, morenos latinos, wolves, otters y chasers en piel, arnés negro y actitud directa.',
    subline: 'ESTÉTICA MASCULINA SIN DISFRACES',
    cta: 'Hilo 02/04 · Siguiente ⬇️',
  },
  {
    step: '03 / 04',
    pillar: 'CÓDIGO DE PRIVACIDAD',
    headline: 'REGLA ÚNICA:',
    highlight: 'MUERE ADENTRO.',
    quote: 'Teléfonos guardados al cruzar la puerta, consentimiento claro y ubicación en LIMA NORTE solo para confirmados.',
    subline: 'DISCRECIÓN REAL · CERO CÁMARAS',
    cta: 'Hilo 03/04 · Cierre ⬇️',
  },
  {
    step: '04 / 04',
    pillar: 'BEARDLY @BEARDLYREU',
    headline: 'PREVIA NAVIDAD',
    highlight: '& AÑO NUEVO.',
    quote: 'Sáb 19 Dic (11 PM) & Dom 20 Dic (4 PM) en LIMA NORTE. Si buscas cerrar el año entre hombres reales, el filtro está abierto.',
    subline: 'GANGx2 · REU DULCERA +18 · @BEARDLYREU',
    cta: 'Escríbenos al DM ⬇️',
  },
];

export interface CopywritingHubEntry {
  id: string;
  channel:
    | 'WhatsApp (+18)'
    | 'Telegram (+18)'
    | 'X.com (+18)'
    | 'Instagram (NO XXX)'
    | 'TheBlowers (+18)'
    | 'Stories Interactivas';
  title: string;
  purpose: string;
  text: string;
}

export const COPYWRITING_HUB_ITEMS: CopywritingHubEntry[] = [
  {
    id: 'cw-wsp-general',
    channel: 'WhatsApp (+18)',
    title: 'WhatsApp General · BEARDLY · Comunidad +18',
    purpose: 'Invitación directa al grupo general de comunidad masculina +18',
    text: `BEARDLY · Comunidad +18
BEARDLY · Comunidad masculina +18 en Lima. Barba, vello, actitud y estilos diversos. Reus BBK y avisos. Respeto, consentimiento y discreción. Telegram: @beardlyreugr.

🔗 Grupo WhatsApp General: https://chat.whatsapp.com/FfRZZ5PdDUm2Aj1tZpfQvG
🌐 Web oficial: https://web.beardly.workers.dev/`,
  },
  {
    id: 'cw-wsp-gangx2',
    channel: 'WhatsApp (+18)',
    title: 'WhatsApp Informes · BEARDLY · GANGx2 INFORMES +18',
    purpose: 'Invitación directa al grupo de informes GANGx2 (PAS agotado, cupos ACT)',
    text: `BEARDLY · GANGx2 INFORMES +18
GANGx2 · 19–20 DIC · Lima Norte. PAS agotado; quedan cupos ACT. Tarifas y acceso por DM: @BEARDLYREU. +18 · Respeto · Discreción.

🔗 Grupo WhatsApp Informes GANGx2: https://chat.whatsapp.com/BjedTwd2aOI03hkcXls5vl
🌐 Web oficial: https://web.beardly.workers.dev/
📩 DM X / Instagram: @BEARDLYREU`,
  },
  {
    id: 'cw-tg-gangx2',
    channel: 'Telegram (+18)',
    title: 'Telegram · BEARDLY | GANGx2 +18',
    purpose: 'Invitación al grupo Telegram y contacto directo diferenciados',
    text: `BEARDLY | GANGx2 +18
GANGx2 · 19–20 DIC · Lima Norte. PAS agotado; quedan cupos ACT. Info: @beardlyxxx. +18 · Respeto · Discreción.

👥 Grupo Telegram: https://t.me/beardlyreugr
📩 Usuario Telegram (info directa): @beardlyxxx
🌐 Web oficial: https://web.beardly.workers.dev/`,
  },
  {
    id: 'cw-x-1',
    channel: 'X.com (+18)',
    title: 'Lanzamiento Directo Previa Fiestas',
    purpose: 'Convocatoria adulta directa con filtro al DM y Grupo X',
    text: `GANGx2 · REU DULCERA +18 (PREVIA NAVIDAD & AÑO NUEVO)
📍 LIMA NORTE · Cuarto privado a puerta cerrada
📅 Sáb 19 (11 PM) & Dom 20 (4 PM)

Si pagas hoy (≤ Vie 18): PAS S/80 (S/40) · ACT S/50 (S/27). Luego S/100 / S/60.
⚪ 🟢 🟣 Dulces a la venta (reserva con anticipación)

📲 DM ⬇️ @BEARDLYREU`,
  },
  {
    id: 'cw-x-2',
    channel: 'X.com (+18)',
    title: 'Último Flyer Solo Activos Alfa (X)',
    purpose: 'Conversión final para activos alfa y preñadores',
    text: `🚨 SE ACABARON LOS CUPOS PARA PASIVOS · GANGx2 REU DULCERA +18
Previa Navidad & Año Nuevo en LIMA NORTE (Sáb 19 · 11 PM & Dom 20 · 4 PM).

Pasivos del gangbang listos. Ricos culos para ti ya listos.
⚡ Quedan SOLO cupos para activos. Si eres act alfa y preñador, ¿qué esperas?
⏳ Si pagas hoy: S/50 (2 fechas) · S/27 (1 fecha) ≤ Vie 18.
⚪ 🟢 🟣 Dulces a la venta (reserva con anticipación)

📲 DM ⬇️ @BEARDLYREU`,
  },
  {
    id: 'cw-ig-1',
    channel: 'Instagram (NO XXX)',
    title: 'Convocatoria IG — información confirmada',
    purpose: 'Fechas y condiciones sin ubicación pública ni urgencia artificial',
    text: `
    GANGx2 · encuentro privado +18.
    Lima Norte · sábado 19 dic, 23:00 / domingo 20 dic, 16:00.
    Cultura bear, estética nocturna y privacidad. Sin cámaras ni grabaciones; los límites y el consentimiento se respetan siempre.
    Consulta modalidad y disponibilidad por DM: @BEARDLYREU.
    #LimaNorte #CulturaBear #Privacidad #Consentimiento #Beardly
    `,
  },
  {
    id: 'cw-ig-2',
    channel: 'Instagram (NO XXX)',
    title: 'Modalidades y fechas — IG',
    purpose: 'Información comercial transparente sin escasez no comprobada',
    text: `
    GANGx2 · encuentro privado +18 en Lima Norte.
    Sáb 19 dic · 23:00 / Dom 20 dic · 16:00.
    Paquete ambas fechas: ACT S/60 · PAS S/100.
    Tarifa de una fecha: por confirmar.
    Consulta requisitos y disponibilidad por DM a @BEARDLYREU.
    #LimaNorte #CulturaBear #EncuentroPrivado #Beardly
    `,
  },
  {
    id: 'cw-blow-1',
    channel: 'TheBlowers (+18)',
    title: 'Publicación Oficial TheBlowers',
    purpose: 'Derivación directa con enlace oficial',
    text: `Síganos en TheBlowers:
https://bit.ly/blowchem

🎄 REU DULCERA · GANGx2 · PREVIA NAVIDAD & AÑO NUEVO · LIMA NORTE
📅 Sáb 19 (11 PM) & Dom 20 (4 PM) · A puerta cerrada
⚪ 🟢 🟣 Dulces a la venta (reserva con anticipación)
📲 DM ⬇️ @BEARDLYREU

#apelo #dulcera #bbkparty #zoomgay #slammed #slamboy #slamgay #slamfuck #SlamRush`,
  },
  {
    id: 'cw-st-1',
    channel: 'Stories Interactivas',
    title: 'Respuesta a encuesta — látex o piel',
    purpose: 'Abrir conversación tras votar, sin presión ni seguimiento no solicitado',
    text: `
    Vi tu voto en la encuesta de látex vs. piel.
    ¿Quieres que te comparta las fechas y las reglas básicas del encuentro?
    Si te interesa, te envío la información confirmada por aquí.
    `,
  },
];
