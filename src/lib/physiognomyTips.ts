import { LanguageCode } from '../types/fortune';
import { KOREAN_PHYSIOGNOMY_TIPS, PhysiognomyZoneId } from './physiognomyTipsKo';

export type { PhysiognomyZoneId };

export interface DailyPhysiognomyTip {
  id: string;
  zone: PhysiognomyZoneId;
  zoneLabel: string;
  text: string;
}

export const PHYSIOGNOMY_TIP_UI: Record<
  LanguageCode,
  {
    cardTitle: string;
    nextTipAria: string;
    zones: Record<PhysiognomyZoneId, string>;
  }
> = {
  ko: {
    cardTitle: '오늘의 관상 상식 한 줄',
    nextTipAria: '다른 관상 상식 보기',
    zones: {
      glabella: '미간 · 인당',
      forehead: '이마 · 지혜',
      eyebrows: '눈썹 · 인복',
      eyes: '눈매 · 눈빛',
      undereye: '눈밑 · 인연',
      nose: '코 · 재물',
      cheeks: '광대 · 협력',
      mouth: '입매 · 미소',
      philtrum: '인중 · 활력',
      chin: '턱선 · 안정',
      ears: '귀 · 복',
      complexion: '안색 · 표정',
    },
  },
  en: {
    cardTitle: "Today's Face-Reading Tip",
    nextTipAria: 'Show another face-reading tip',
    zones: {
      glabella: 'Brow Center',
      forehead: 'Forehead',
      eyebrows: 'Eyebrows',
      eyes: 'Eyes & Gaze',
      undereye: 'Under-Eye',
      nose: 'Nose & Wealth',
      cheeks: 'Cheeks',
      mouth: 'Mouth & Smile',
      philtrum: 'Philtrum',
      chin: 'Jaw & Chin',
      ears: 'Ears',
      complexion: 'Glow & Aura',
    },
  },
  es: {
    cardTitle: 'Tip de Fisionomía de Hoy',
    nextTipAria: 'Ver otro consejo de fisionomía',
    zones: {
      glabella: 'Entrecejo',
      forehead: 'Frente',
      eyebrows: 'Cejas',
      eyes: 'Mirada',
      undereye: 'Bajo los Ojos',
      nose: 'Nariz y Riqueza',
      cheeks: 'Mejillas',
      mouth: 'Boca y Sonrisa',
      philtrum: 'Surco Nasal',
      chin: 'Mentón',
      ears: 'Orejas',
      complexion: 'Tez y Aura',
    },
  },
  fr: {
    cardTitle: 'Conseil de Physiognomonie',
    nextTipAria: 'Voir un autre conseil',
    zones: {
      glabella: 'Entre-Sourcils',
      forehead: 'Front',
      eyebrows: 'Sourcils',
      eyes: 'Regard',
      undereye: 'Contour des Yeux',
      nose: 'Nez & Prospérité',
      cheeks: 'Joues',
      mouth: 'Bouche & Sourire',
      philtrum: 'Philtrum',
      chin: 'Menton',
      ears: 'Oreilles',
      complexion: 'Teint & Aura',
    },
  },
  ru: {
    cardTitle: 'Совет физиогномики дня',
    nextTipAria: 'Показать другой совет',
    zones: {
      glabella: 'Межбровье',
      forehead: 'Лоб',
      eyebrows: 'Брови',
      eyes: 'Взгляд',
      undereye: 'Область под глазами',
      nose: 'Нос и достаток',
      cheeks: 'Щёки и скулы',
      mouth: 'Улыбка и губы',
      philtrum: 'Ямка над губой',
      chin: 'Подбородок',
      ears: 'Уши',
      complexion: 'Тон лица и аура',
    },
  },
};

interface ZonePairBank {
  zone: PhysiognomyZoneId;
  conditions: string[]; // 6
  insights: string[]; // 6 -> 36 per zone x 12 zones = 432 natural tips per language
}

const NON_KO_BANKS: Record<Exclude<LanguageCode, 'ko'>, ZonePairBank[]> = {
  en: [
    {
      zone: 'glabella',
      conditions: [
        'When the space between your brows feels bright and relaxed,',
        'Keeping the area between your eyebrows smooth and unfurrowed means',
        'A clear, open brow center (the Palace of Life) shows that',
        'Softening any tension between your eyebrows reminds you that',
        'When your brow center carries a serene, warm glow,',
        'Relaxing your frown line each morning helps ensure that',
      ],
      insights: [
        'social harmony and helpful allies flow your way much more easily.',
        'tangled plans tend to untie themselves with clear judgment.',
        'good news and fresh opportunities settle right where you are.',
        'people feel immediate trust and comfort when speaking with you.',
        'calm clarity guides your biggest decisions cleanly today.',
        'warm connections open doors that force alone could never move.',
      ],
    },
    {
      zone: 'forehead',
      conditions: [
        'A bright, well-hydrated forehead signals that',
        'Keeping your forehead relaxed and free of heavy tension means',
        'In face reading, a smooth and open forehead reflects how',
        'Letting gentle light reach a neat forehead reminds you that',
        'When your forehead looks clear and refreshed,',
        'A balanced, unhurried forehead expression shows that',
      ],
      insights: [
        'fresh ideas and big-picture vision come easily to your mind.',
        'mentors and senior allies are more likely to support your plans.',
        'early momentum stays steady from morning straight through evening.',
        'learning new skills and organizing key tasks feel effortless.',
        'clear intuition helps you spot smart shortcuts before others do.',
        'honest confidence leaves a crisp, trustworthy first impression.',
      ],
    },
    {
      zone: 'eyebrows',
      conditions: [
        'Neatly groomed, even eyebrows indicate that',
        'Softly arched eyebrows reflect a warm spirit where',
        'Eyebrows extending gently past the outer eye corner suggest that',
        'Relaxed, smoothly aligned brows show that',
        'Keeping your brows tidy and calm means',
        'Balanced left-and-right eyebrows reveal that',
      ],
      insights: [
        'friendships, teamwork, and sibling-like bonds flourish smoothly.',
        'your emotions stay centered even when schedules get busy.',
        'consistent follow-through helps you protect both work and savings.',
        'people naturally enjoy collaborating and sharing ideas with you.',
        'misunderstandings melt away faster under your warm demeanor.',
        'quiet determination carries your plans across the finish line.',
      ],
    },
    {
      zone: 'eyes',
      conditions: [
        'Clear, lively eyes are the crown jewel of face reading, showing that',
        'When your eyes crinkle softly with a genuine smile,',
        'A poised, attentive gaze during conversation means',
        'Resting your eyes briefly to restore their natural sparkle ensures that',
        'Bright, well-rested eyes signal that',
        'Looking gently into someone’s eyes as you listen shows that',
      ],
      insights: [
        'your honesty wins deep trust without needing fancy words.',
        'romantic charm and warm rapport grow effortlessly around you.',
        'sharp intuition guides you straight to the heart of any choice.',
        'your presence brings calm reassurance to every room you enter.',
        'unexpected allies recognize your sincerity right away.',
        'fresh curiosity draws rewarding moments into your day.',
      ],
    },
    {
      zone: 'undereye',
      conditions: [
        'A bright, gently full under-eye area suggests that',
        'Well-rested, luminous skin beneath your eyes shows that',
        'When your under-eye area lifts warmly as you laugh,',
        'Caring for good sleep to keep your under-eyes bright means',
        'Soft, radiant warmth under the eyes indicates that',
        'A relaxed, refreshed under-eye glow reflects that',
      ],
      insights: [
        'kindness and affection return to you in doubled measure.',
        'close bonds with loved ones and younger peers feel especially warm.',
        'people sense your genuine empathy and open up comfortably.',
        'quiet everyday joys gather smoothly around your home and heart.',
        'approachable charm breaks the ice in even shy encounters.',
        'gentle gratitude multiplies the good luck already near you.',
      ],
    },
    {
      zone: 'nose',
      conditions: [
        'A rounded, well-cushioned nose tip is classically linked to wealth, showing that',
        'A clean, softly glowing nose bridge means',
        'In Eastern physiognomy, balanced nostrils and a firm nose signify that',
        'A straight, centered nose reflects inner steadiness where',
        'Keeping your nose area clean and calm-toned suggests that',
        'Harmonious balance between your nose and cheeks means',
      ],
      insights: [
        'practical judgment helps you grow and keep real value.',
        'pleasant bargains, perks, or steady gains come more easily.',
        'clear financial sense guards you against hasty spending.',
        'steady effort and solid credit turn into tangible rewards.',
        'your own standards keep you grounded during big negotiations.',
        'both career reputation and material comfort rise together.',
      ],
    },
    {
      zone: 'cheeks',
      conditions: [
        'Healthy, softly glowing cheeks show that',
        'Relaxed cheek muscles lifted by an easy smile mean',
        'In face reading, gently rounded cheekbones symbolize support, showing that',
        'Even, warm color across both cheeks signals that',
        'Full, resilient vitality in the mid-face suggests that',
        'Keeping your cheeks relaxed and radiant ensures that',
      ],
      insights: [
        'dependable allies stand ready to back your goals.',
        'warm cooperation makes group projects feel surprisingly light.',
        'good health and cheerful energy lift everyone around you.',
        'social gatherings bring memorable compliments and goodwill.',
        'practical drive and warm kindness balance each other nicely.',
        'lasting trust grows naturally from every friendly exchange.',
      ],
    },
    {
      zone: 'mouth',
      conditions: [
        'Gently lifted corners of the mouth are a timeless lucky sign that',
        'Soft, well-hydrated lips with healthy color show that',
        'Because the mouth is the gateway of fortune and speech,',
        'Practicing a calm five-second smile in the mirror means',
        'Balanced upper and lower lips suggest that',
        'A neat, relaxed mouth free of tight clenching indicates that',
      ],
      insights: [
        'warm words attract both loyal friends and welcome abundance.',
        'you know how to give generously and receive gracefully.',
        'clear, gentle communication turns tricky talks into easy agreements.',
        'pleasant meals, invitations, and joyful conversations find you.',
        'your upbeat expression quietly shifts the whole day in your favor.',
        'people remember your sincerity long after a short chat ends.',
      ],
    },
    {
      zone: 'philtrum',
      conditions: [
        'A clear, well-defined philtrum between nose and lips shows that',
        'Keeping the philtrum area relaxed with slow, deep breaths means',
        'In physiognomy, the philtrum bridges wealth and joy, showing that',
        'A clean, centered philtrum reflects grounded rhythm where',
        'Smooth vitality around the philtrum suggests that',
        'A balanced, open philtrum gently reminds you that',
      ],
      insights: [
        'steady stamina carries you smoothly through busy schedules.',
        'your honest work translates cleanly into lasting fulfillment.',
        'calm daily habits protect your energy and clarity over time.',
        'consistent follow-through wins deep respect from others.',
        'healthy bounce-back strength keeps minor setbacks short.',
        'balanced breathing keeps both your expression and mood bright.',
      ],
    },
    {
      zone: 'chin',
      conditions: [
        'A smooth, gently rounded chin is the traditional seat of stability, showing that',
        'Releasing any hidden tension in your jaw means',
        'A balanced, grounded chin line suggests that',
        'Keeping your posture upright and chin comfortable shows that',
        'Soft fullness along the lower jawline indicates that',
        'A calm, uncluttered chin area reflects that',
      ],
      insights: [
        'your foundations grow firmer and more peaceful with time.',
        'patient persistence helps you finish what you start with pride.',
        'warm hospitality makes people love staying in your circle.',
        'home life and everyday routines settle into comforting harmony.',
        'steady composure keeps you calm even when plans shift.',
        'thoughtful endings pave the way for even brighter tomorrows.',
      ],
    },
    {
      zone: 'ears',
      conditions: [
        'Soft, gently full earlobes are warmly celebrated in face reading, showing that',
        'Clean, well-warmed ears with healthy tone mean',
        'Because the ears represent wisdom and listening,',
        'Keeping your ears gently warm on cool mornings suggests that',
        'Well-proportioned, neat ears indicate that',
        'Listening attentively with an open heart ensures that',
      ],
      insights: [
        'helpful insights and fortunate news reach you early.',
        'generosity and calm wisdom bring lasting goodwill back to you.',
        'you catch valuable clues hidden inside everyday conversations.',
        'steady resilience supports both focus and physical comfort.',
        'wise choices come naturally when you hear all sides calmly.',
        'unexpected support often appears right when you need it most.',
      ],
    },
    {
      zone: 'complexion',
      conditions: [
        'In face reading, today’s fresh glow matters even more than fixed features, meaning',
        'When your complexion looks hydrated, rested, and clear,',
        'Because facial aura shifts with your daily mindset and smile,',
        'Good sleep, warm water, and a kind expression prove that',
        'A relaxed face with bright eyes and soft shoulders shows that',
        'Greeting yourself with a warm smile each morning means',
      ],
      insights: [
        'you actively shape better luck with every gentle habit you choose.',
        'even small encounters turn into bright, uplifting moments.',
        'clear energy shines through and invites goodwill effortlessly.',
        'calm inner balance makes your whole expression magnetic.',
        'today’s genuine smile plants the seed for tomorrow’s fortune.',
        'radiant composure becomes your finest lucky charm all day long.',
      ],
    },
  ],

  es: [
    {
      zone: 'glabella',
      conditions: [
        'Cuando el entrecejo se ve despejado y relajado,',
        'Mantener suave y sin tensión el espacio entre las cejas indica que',
        'En la fisionomía oriental, un entrecejo luminoso revela que',
        'Al soltar el ceño fruncido cada mañana,',
        'Un entrecejo limpio y sereno es señal de que',
        'Cuando brilla una calma suave entre tus cejas,',
      ],
      insights: [
        'las relaciones fluyen con armonía y atraen buenos aliados.',
        'los asuntos enredados encuentran una salida clara y sencilla.',
        'las buenas noticias y oportunidades se acercan con naturalidad.',
        'despiertas confianza inmediata en cada conversación.',
        'tu criterio se mantiene lúcido para tomar decisiones acertadas.',
        'un trato cálido abre puertas con menos esfuerzo del que imaginas.',
      ],
    },
    {
      zone: 'forehead',
      conditions: [
        'Una frente despejada y bien hidratada muestra que',
        'Mantener la frente relajada y libre de tensión señala que',
        'En lectura facial, una frente luminosa refleja cómo',
        'Dejar que la luz acaricie una frente serena recuerda que',
        'Cuando tu frente se percibe limpia y descansada,',
        'Una frente armónica y tranquila indica que',
      ],
      insights: [
        'las buenas ideas y la visión amplia fluyen con claridad.',
        'cuentas con mayor apoyo de mentores y personas con experiencia.',
        'el impulso inicial de la mañana sostiene bien todo tu día.',
        'aprender algo nuevo y ordenar planes resulta mucho más fácil.',
        'tu intuición detecta antes que nadie el camino más práctico.',
        'tu serenidad proyecta una primera impresión honesta y sólida.',
      ],
    },
    {
      zone: 'eyebrows',
      conditions: [
        'Unas cejas ordenadas y armónicas reflejan que',
        'Las cejas con curva suave expresan una calidez donde',
        'Unas cejas limpias y bien trazadas señalan que',
        'Mantener las cejas relajadas y simétricas muestra que',
        'Al cuidar el trazo natural de tus cejas,',
        'Unas cejas serenas y equilibradas revelan que',
      ],
      insights: [
        'la amistad, el trabajo en equipo y el trato cercano prosperan.',
        'tus emociones conservan el equilibrio incluso en días intensos.',
        'tu constancia protege tanto tus metas como tu economía.',
        'los demás disfrutan colaborar y compartir planes contigo.',
        'los pequeños malentendidos se disuelven con rapidez.',
        'tu perseverancia serena te lleva con paso firme al resultado.',
      ],
    },
    {
      zone: 'eyes',
      conditions: [
        'Una mirada clara y viva es el tesoro de la fisionomía e indica que',
        'Cuando tus ojos sonríen suavemente al conversar,',
        'Mirar con calma y atención al hablar demuestra que',
        'Al descansar un instante la vista para recuperar su brillo,',
        'Unos ojos luminosos y descansados revelan que',
        'Una mirada serena y sincera recuerda que',
      ],
      insights: [
        'tu sinceridad inspira confianza sin necesidad de muchas palabras.',
        'el encanto afectivo y la simpatía crecen de forma natural.',
        'tu intuición capta enseguida lo esencial de cada situación.',
        'tu presencia transmite calma y seguridad a quienes te rodean.',
        'buenos aliados reconocen al instante tu nobleza.',
        'la curiosidad despierta atrae momentos gratos a tu jornada.',
      ],
    },
    {
      zone: 'undereye',
      conditions: [
        'Un contorno bajo los ojos claro y descansado muestra que',
        'Cuando el área bajo tus ojos se eleva con una sonrisa amable,',
        'Dormir bien para iluminar la zona bajo los ojos asegura que',
        'Una suavidad luminosa bajo la mirada indica que',
        'Cuidar el descanso de tus ojos refleja cómo',
        'Un brillo fresco bajo los ojos señala que',
      ],
      insights: [
        'el cariño y la empatía que brindas regresan multiplicados.',
        'los vínculos con la familia y personas cercanas se fortalecen.',
        'la gente se siente cómoda abriéndote su corazón.',
        'la alegría cotidiana y la paz se instalan en tu entorno.',
        'tu cercanía disuelve al instante la timidez en nuevos encuentros.',
        'la gratitud sencilla multiplica la buena suerte que ya tienes.',
      ],
    },
    {
      zone: 'nose',
      conditions: [
        'Una punta nasal suave y bien formada se asocia tradicionalmente con prosperidad, mostrando que',
        'Un puente nasal limpio y luminoso indica que',
        'En la lectura oriental, una nariz equilibrada y firme señala que',
        'Una nariz centrada y armónica refleja estabilidad donde',
        'Mantener cuidada y serena la zona de la nariz sugiere que',
        'La armonía entre nariz y mejillas revela que',
      ],
      insights: [
        'tu sentido práctico sabe atraer y conservar el valor real.',
        'las buenas oportunidades y ahorros inteligentes llegan más fácil.',
        'tu criterio financiero te protege de compras impulsivas.',
        'el esfuerzo constante y el crédito personal dan frutos concretos.',
        'mantienes tu centro con firmeza en acuerdos importantes.',
        'el reconocimiento profesional y el bienestar crecen juntos.',
      ],
    },
    {
      zone: 'cheeks',
      conditions: [
        'Unas mejillas con vitalidad y tono saludable muestran que',
        'Al relajar las mejillas con una sonrisa natural,',
        'En fisionomía, unos pómulos suaves y equilibrados simbolizan respaldo, indicando que',
        'Un rubor suave y parejo en las mejillas revela que',
        'La frescura y firmeza en el centro del rostro señalan que',
        'Unas mejillas luminosas y serenas reflejan que',
      ],
      insights: [
        'cuentas con aliados dispuestos a respaldar tus iniciativas.',
        'la cooperación hace que los proyectos en grupo fluyan ligeros.',
        'tu buena salud y ánimo positivo contagian a quienes te rodean.',
        'las reuniones traen elogios gratos y buena voluntad.',
        'la determinación práctica y la amabilidad se equilibran muy bien.',
        'la confianza duradera nace de cada gesto cordial.',
      ],
    },
    {
      zone: 'mouth',
      conditions: [
        'Las comisuras suavemente elevadas son un clásico signo afortunado que muestra que',
        'Unos labios hidratados y de tono vivo indican que',
        'Como la boca es la puerta de la palabra y la fortuna,',
        'Al regalarte una sonrisa de cinco segundos frente al espejo,',
        'Un equilibrio armonioso entre ambos labios sugiere que',
        'Una boca relajada y sin rigidez refleja que',
      ],
      insights: [
        'las palabras amables atraen amistades leales y abundancia.',
        'sabes dar con generosidad y recibir con gratitud.',
        'tu expresión clara convierte charlas delicadas en buenos acuerdos.',
        'las comidas gratas e invitaciones alegres llegan con facilidad.',
        'tu expresión luminosa inclina suavemente el día a tu favor.',
        'tu sinceridad deja una huella cálida en cada conversación.',
      ],
    },
    {
      zone: 'philtrum',
      conditions: [
        'Un surco limpio y bien definido entre nariz y labios muestra que',
        'Al respirar profundo para relajar la zona entre nariz y boca,',
        'En fisionomía, el surco nasal une prosperidad y alegría, indicando que',
        'Un centro facial limpio y armonioso refleja un ritmo donde',
        'La vitalidad serena sobre el labio superior sugiere que',
        'Un surco nasal equilibrado recuerda con calma que',
      ],
      insights: [
        'tu resistencia natural sostiene jornadas activas sin agotarte.',
        'tu trabajo honesto se transforma en satisfacción duradera.',
        'los buenos hábitos diarios protegen tu energía y claridad.',
        'tu constancia despierta respeto sincero en tu entorno.',
        'te recuperas con rapidez de cualquier pequeño tropiezo.',
        'la respiración serena ilumina tanto tu rostro como tu ánimo.',
      ],
    },
    {
      zone: 'chin',
      conditions: [
        'Un mentón suave y firme representa estabilidad duradera, mostrando que',
        'Al soltar la tensión acumulada en la mandíbula,',
        'Una línea de mentón equilibrada señala que',
        'Mantener una postura erguida con el mentón cómodo muestra que',
        'Una plenitud armoniosa en la parte baja del rostro indica que',
        'Un mentón sereno y despejado refleja que',
      ],
      insights: [
        'tus bases personales se vuelven más sólidas con el tiempo.',
        'tu paciencia constante te permite cerrar bien cada etapa.',
        'tu hospitalidad hace que la gente disfrute estar a tu lado.',
        'la vida en casa y la rutina diaria hallan una paz reconfortante.',
        'conservas la calma incluso cuando cambian los planes.',
        'los buenos cierres preparan mañanas todavía más luminosos.',
      ],
    },
    {
      zone: 'ears',
      conditions: [
        'Unos lóbulos suaves y generosos son muy valorados en fisionomía e indican que',
        'Unas orejas limpias y de tono cálido muestran que',
        'Como las orejas simbolizan la sabiduría y el saber escuchar,',
        'Al abrigar bien las orejas en mañanas frescas,',
        'Unas orejas proporcionadas y serenas reflejan que',
        'Escuchar con calma y atención sincera asegura que',
      ],
      insights: [
        'las noticias útiles y buenos consejos llegan antes a tus oídos.',
        'tu generosidad y calma regresan en forma de buena fortuna.',
        'descubres claves valiosas en conversaciones cotidianas.',
        'tu vitalidad y concentración se mantienen firmes todo el día.',
        'tomas decisiones sabias al escuchar todos los puntos de vista.',
        'una ayuda inesperada suele aparecer justo a tiempo.',
      ],
    },
    {
      zone: 'complexion',
      conditions: [
        'En lectura facial, la luz de tu tez hoy importa más que los rasgos fijos, mostrando que',
        'Cuando tu rostro luce hidratado, descansado y luminoso,',
        'Como el aura facial cambia con tu sonrisa y actitud diaria,',
        'Descansar bien, beber agua tibia y sonreír demuestran que',
        'Un rostro relajado con mirada clara y hombros sueltos revela que',
        'Saludarte con una sonrisa amable cada mañana asegura que',
      ],
      insights: [
        'tú mismo cultivas tu buena suerte con cada hábito amable.',
        'hasta los encuentros breves se convierten en instantes felices.',
        'tu energía limpia brilla y atrae simpatía sin esfuerzo.',
        'la calma interior vuelve magnética toda tu presencia.',
        'la sonrisa de hoy siembra la fortuna del mañana.',
        'tu serenidad luminosa es tu mejor amuleto durante todo el día.',
      ],
    },
  ],

  fr: [
    {
      zone: 'glabella',
      conditions: [
        'Lorsque l’espace entre les sourcils est clair et détendu,',
        'Garder l’entre-sourcils lisse et apaisé indique que',
        'En physiognomonie orientale, un entre-sourcils lumineux montre que',
        'En relâchant toute crispation entre les sourcils chaque matin,',
        'Un entre-sourcils dégagé et serein annonce que',
        'Quand une douce clarté repose entre vos sourcils,',
      ],
      insights: [
        'vos relations s’harmonisent et de précieux appuis se présentent.',
        'les situations complexes se dénouent avec une belle lucidité.',
        'les bonnes nouvelles et les occasions favorables s’invitent naturellement.',
        'votre entourage ressent d’emblée confiance et apaisement.',
        'votre jugement reste limpide pour les décisions importantes.',
        'la douceur ouvre des portes que l’effort seul peine à franchir.',
      ],
    },
    {
      zone: 'forehead',
      conditions: [
        'Un front lumineux et bien hydraté signale que',
        'Garder le front détendu et sans tension montre que',
        'En lecture du visage, un front ouvert et clair reflète que',
        'Laisser la lumière éclairer un front soigné rappelle que',
        'Quand votre front paraît reposé et serein,',
        'Un front harmonieux et posé indique que',
      ],
      insights: [
        'les idées neuves et la vision d’ensemble viennent aisément.',
        'les conseils avisés et le soutien de vos aînés vous accompagnent.',
        'votre bel élan matinal vous porte agréablement jusqu’au soir.',
        'l’apprentissage et l’organisation deviennent étonnamment fluides.',
        'votre intuition repère vite les meilleures pistes.',
        'votre assurance tranquille laisse une première impression très sûre.',
      ],
    },
    {
      zone: 'eyebrows',
      conditions: [
        'Des sourcils bien dessinés et ordonnés indiquent que',
        'Des sourcils doucement arqués reflètent une bienveillance où',
        'Des sourcils harmonieux et nets montrent que',
        'Garder les sourcils détendus et symétriques signale que',
        'En soignant la ligne naturelle de vos sourcils,',
        'Des sourcils apaisés et réguliers révèlent que',
      ],
      insights: [
        'les amitiés, la coopération et les liens proches s’épanouissent.',
        'vos émotions restent stables même dans une journée rythmée.',
        'votre constance protège à la fois vos projets et votre budget.',
        'chacun prend plaisir à échanger et avancer avec vous.',
        'les petits malentendus s’effacent vite grâce à votre calme.',
        'votre persévérance douce mène vos plans jusqu’au bout.',
      ],
    },
    {
      zone: 'eyes',
      conditions: [
        'Un regard clair et vivant est le trésor de la physiognomonie : il montre que',
        'Lorsque vos yeux sourient doucement en parlant,',
        'Un regard posé et attentif pendant un échange signifie que',
        'Reposer brièvement vos yeux pour raviver leur éclat assure que',
        'Des yeux lumineux et reposés révèlent que',
        'Regarder votre interlocuteur avec douceur rappelle que',
      ],
      insights: [
        'votre sincérité inspire confiance sans longs discours.',
        'votre charme naturel et la complicité grandissent sans effort.',
        'votre intuition saisit rapidement l’essentiel de chaque choix.',
        'votre présence apporte une sérénité appréciée de tous.',
        'de précieux alliés reconnaissent immédiatement votre loyauté.',
        'votre curiosité éveillée attire d’heureuses surprises.',
      ],
    },
    {
      zone: 'undereye',
      conditions: [
        'Un contour sous les yeux clair et reposé indique que',
        'Quand le dessous de vos yeux s’illumine dans un sourire,',
        'Un bon sommeil qui éclaircit le regard garantit que',
        'Une douceur lumineuse sous les yeux montre que',
        'Prendre soin du repos de votre regard reflète que',
        'Un éclat frais sous les yeux annonce que',
      ],
      insights: [
        'la tendresse et l’attention que vous offrez vous reviennent au double.',
        'vos liens avec vos proches et les plus jeunes sont particulièrement doux.',
        'les autres se confient aisément grâce à votre écoute sincère.',
        'les joies simples et l’harmonie s’installent autour de vous.',
        'votre accueil chaleureux brise la glace dès le premier instant.',
        'la gratitude au quotidien multiplie la chance déjà présente.',
      ],
    },
    {
      zone: 'nose',
      conditions: [
        'Un bout du nez doux et plein est traditionnellement lié à l’aisance : il indique que',
        'Une arête nasale nette et lumineuse signale que',
        'En physiognomonie orientale, un nez équilibré et ferme montre que',
        'Un nez bien centré reflète une belle assise où',
        'Garder le nez soigné et le teint net suggère que',
        'L’équilibre harmonieux entre le nez et les joues révèle que',
      ],
      insights: [
        'votre sens concret sait attirer et préserver de vraies ressources.',
        'les bonnes affaires, avantages et progrès financiers viennent mieux.',
        'votre discernement vous protège des dépenses impulsives.',
        'vos efforts réguliers et votre sérieux portent des fruits tangibles.',
        'vos repères solides vous soutiennent lors des accords clés.',
        'votre réputation professionnelle et votre confort avancent de pair.',
      ],
    },
    {
      zone: 'cheeks',
      conditions: [
        'Des joues fraîches au teint vivant indiquent que',
        'En détendant les joues grâce à un sourire sincère,',
        'En lecture du visage, des pommettes douces symbolisent les appuis et montrent que',
        'Une couleur uniforme et douce sur les joues révèle que',
        'Un bel élan de vitalité au centre du visage suggère que',
        'Garder les joues détendues et lumineuses assure que',
      ],
      insights: [
        'des soutiens fiables sont prêts à encourager vos projets.',
        'l’esprit d’équipe rend les tâches collectives plus légères.',
        'votre vitalité et votre bonne humeur rayonnent sur votre entourage.',
        'vos rencontres apportent compliments et bienveillance.',
        'sens pratique et chaleur humaine s’équilibrent à merveille.',
        'une confiance durable naît de chaque échange aimable.',
      ],
    },
    {
      zone: 'mouth',
      conditions: [
        'Des coins de bouche légèrement relevés sont un grand signe favorable : ils montrent que',
        'Des lèvres hydratées et colorées naturellement indiquent que',
        'Parce que la bouche est la porte de la parole et de la chance,',
        'En vous offrant un doux sourire de cinq secondes devant le miroir,',
        'Des lèvres harmonieusement équilibrées suggèrent que',
        'Une bouche détendue et naturelle reflète que',
      ],
      insights: [
        'les mots bienveillants attirent amis fidèles et abondance.',
        'vous savez donner avec cœur et recevoir avec grâce.',
        'votre parole claire transforme les discussions délicates en accords.',
        'les bons repas et invitations chaleureuses viennent à vous.',
        'votre expression lumineuse oriente toute la journée en votre faveur.',
        'votre authenticité laisse un souvenir chaleureux après chaque rencontre.',
      ],
    },
    {
      zone: 'philtrum',
      conditions: [
        'Un philtrum net entre le nez et la bouche indique que',
        'En détendant le haut de la lèvre par une respiration lente,',
        'En physiognomonie, le philtrum relie prospérité et joie : il montre que',
        'Un axe central clair et posé reflète un rythme où',
        'Une belle fraîcheur autour du philtrum suggère que',
        'Un philtrum équilibré rappelle doucement que',
      ],
      insights: [
        'votre endurance naturelle soutient vos journées bien remplies.',
        'votre travail soigné se traduit par une satisfaction durable.',
        'des habitudes simples préservent votre énergie et votre clarté.',
        'votre constance inspire un respect profond autour de vous.',
        'votre capacité de récupération écourte les petits coups de fatigue.',
        'une respiration calme éclaire autant votre visage que votre humeur.',
      ],
    },
    {
      zone: 'chin',
      conditions: [
        'Un menton doux et ferme est le symbole classique de la stabilité : il montre que',
        'En relâchant toute tension cachée dans la mâchoire,',
        'Une ligne de menton équilibrée indique que',
        'Garder une posture droite et un menton apaisé montre que',
        'Un bas du visage harmonieux et plein suggère que',
        'Un menton net et détendu reflète que',
      ],
      insights: [
        'vos bases de vie se renforcent sereinement au fil du temps.',
        'votre patience posée vous aide à conclure chaque projet avec fierté.',
        'votre chaleur rend votre compagnie précieuse et durable.',
        'la vie quotidienne et le foyer trouvent une paix rassurante.',
        'votre calme demeure solide même face aux imprévus.',
        'des fins soignées préparent des lendemains encore plus lumineux.',
      ],
    },
    {
      zone: 'ears',
      conditions: [
        'Des lobes d’oreilles doux et pleins sont très appréciés en physiognomonie : ils montrent que',
        'Des oreilles nettes au teint chaleureux indiquent que',
        'Parce que les oreilles représentent la sagesse et l’écoute,',
        'En gardant vos oreilles bien au chaud par temps frais,',
        'Des oreilles bien proportionnées et harmonieuses révèlent que',
        'Écouter avec attention et bienveillance garantit que',
      ],
      insights: [
        'les bonnes informations et conseils précieux vous parviennent tôt.',
        'votre générosité et votre calme reviennent en belle chance.',
        'vous repérez les indices utiles au fil des conversations.',
        'votre tonus et votre concentration tiennent solidement.',
        'vos choix gagnent en justesse lorsque vous écoutez chaque point de vue.',
        'un coup de main inattendu arrive souvent au moment idéal.',
      ],
    },
    {
      zone: 'complexion',
      conditions: [
        'En physiognomonie, l’éclat du teint compte plus que les traits figés : cela signifie que',
        'Quand votre teint paraît hydraté, reposé et lumineux,',
        'Parce que l’aura du visage évolue avec votre sourire et vos pensées,',
        'Un bon sommeil, un verre d’eau tiède et un sourire prouvent que',
        'Un visage détendu aux yeux clairs et épaules souples montre que',
        'Vous accueillir avec un sourire sincère chaque matin assure que',
      ],
      insights: [
        'vous cultivez activement votre chance par chaque habitude bienveillante.',
        'même de courtes rencontres deviennent des moments lumineux.',
        'votre énergie claire attire naturellement la sympathie.',
        'la paix intérieure rend toute votre présence magnétique.',
        'le sourire d’aujourd’hui sème la belle fortune de demain.',
        'votre sérénité rayonnante devient votre meilleur porte-bonheur du jour.',
      ],
    },
  ],

  ru: [
    {
      zone: 'glabella',
      conditions: [
        'Когда область между бровями светлая и расслабленная,',
        'Гладкое и свободное от напряжения межбровье говорит о том, что',
        'В восточной физиогномике чистое межбровье показывает, что',
        'Привычка мягко разглаживать хмурую складку утром помогает тому, что',
        'Спокойный и открытый центр между бровями означает, что',
        'Когда в межбровье нет зажима и тяжести,',
      ],
      insights: [
        'общение складывается легко, а рядом появляются добрые союзники.',
        'запутанные дела распутываются благодаря ясному взгляду.',
        'приятные вести и удачные шансы быстрее находят вас.',
        'собеседники с первых минут чувствуют к вам искреннее доверие.',
        'ваши важные решения принимаются спокойно и точно.',
        'тёплый настрой открывает двери легче любого нажима.',
      ],
    },
    {
      zone: 'forehead',
      conditions: [
        'Чистый и свежий лоб в физиогномике показывает, что',
        'Расслабленный лоб без лишней спешки означает, что',
        'Открытый и ухоженный лоб традиционно отражает то, что',
        'Когда лоб выглядит светлым и отдохнувшим,',
        'Ровная и спокойная линия лба говорит о том, что',
        'Мягкий свет на открытом лбе напоминает, что',
      ],
      insights: [
        'свежие идеи и широкий взгляд приходят к вам особенно легко.',
        'наставники и опытные люди охотнее поддерживают ваши шаги.',
        'удачный утренний настрой ровно держит весь день.',
        'учёба, планирование и работа с документами даются без труда.',
        'чуткая интуиция подсказывает короткий и верный путь.',
        'спокойная уверенность сразу создаёт достойное впечатление.',
      ],
    },
    {
      zone: 'eyebrows',
      conditions: [
        'Аккуратные и ровные брови подсказывают, что',
        'Мягко изогнутые брови отражают доброжелательность, при которой',
        'Ухоженная и спокойная линия бровей показывает, что',
        'Симметричные, расслабленные брови говорят о том, что',
        'Когда брови выглядят мягко и упорядоченно,',
        'Гармоничный контур бровей напоминает, что',
      ],
      insights: [
        'дружба, командная работа и тёплые связи складываются особенно гладко.',
        'эмоции остаются ровными даже в насыщенный делами день.',
        'последовательность помогает сберечь и успехи, и финансы.',
        'людям приятно делиться с вами идеями и работать вместе.',
        'мелкие недоразумения быстро тают от вашего спокойствия.',
        'тихое упорство уверенно доводит начатое до результата.',
      ],
    },
    {
      zone: 'eyes',
      conditions: [
        'Ясный и живой взгляд — главное сокровище физиогномики: он показывает, что',
        'Когда уголки глаз мягко улыбаются при встрече,',
        'Спокойный и внимательный взгляд в беседе означает, что',
        'Короткий отдых для глаз возвращает им блеск и помогает тому, что',
        'Светлые, отдохнувшие глаза говорят о том, что',
        'Доброжелательный прямой взгляд подтверждает, что',
      ],
      insights: [
        'ваша искренность вызывает глубокое доверие без лишних слов.',
        'притягательность и душевная теплота растут сами собой.',
        'интуиция точно указывает на суть любого выбора.',
        'ваше присутствие приносит спокойствие и уверенность окружающим.',
        'надёжные союзники сразу замечают вашу честность.',
        'живой интерес притягивает в день радостные события.',
      ],
    },
    {
      zone: 'undereye',
      conditions: [
        'Светлая и отдохнувшая область под глазами говорит о том, что',
        'Когда кожа под глазами мягко приподнимается в улыбке,',
        'Хороший сон, освежающий область под глазами, гарантирует, что',
        'Мягкий и тёплый тон под глазами показывает, что',
        'Бережный отдых для глаз отражается в том, что',
        'Свежий вид под глазами подсказывает, что',
      ],
      insights: [
        'тепло и забота, которыми вы делитесь, возвращаются вдвойне.',
        'отношения с близкими и младшими складываются особенно тепло.',
        'люди чувствуют ваше участие и легко открывают душу.',
        'тихие домашние радости естественно наполняют ваш день.',
        'ваше дружелюбие мгновенно снимает неловкость при знакомстве.',
        'благодарность за мелочи приумножает вашу удачу.',
      ],
    },
    {
      zone: 'nose',
      conditions: [
        'Мягкий, округлый кончик носа в традиции связан с достатком и показывает, что',
        'Чистая и ровная спинка носа означает, что',
        'В восточной физиогномике гармоничный нос символизирует опору, показывая, что',
        'Ровный нос по центру лица отражает внутренний стержень, при котором',
        'Ухоженная и спокойная по тону область носа подсказывает, что',
        'Гармония между носом и щеками говорит о том, что',
      ],
      insights: [
        'практичное чутьё помогает привлекать и сохранять реальную выгоду.',
        'удачные скидки, бонусы и верные расчёты приходят легче.',
        'трезвый взгляд на финансы бережёт от поспешных трат.',
        'честный труд и хорошая репутация приносят ощутимые плоды.',
        'ясные ориентиры помогают уверенно вести важные переговоры.',
        'деловой авторитет и материальный уют растут вместе.',
      ],
    },
    {
      zone: 'cheeks',
      conditions: [
        'Свежие щёки с живым румянцем показывают, что',
        'Расслабленные мышцы щёк и лёгкая улыбка помогают тому, что',
        'В физиогномике мягкие скулы символизируют поддержку, означая, что',
        'Ровный тёплый оттенок щёк свидетельствует о том, что',
        'Живой тонус в средней части лица говорит о том, что',
        'Светлые и отдохнувшие щёки подсказывают, что',
      ],
      insights: [
        'рядом есть надёжные люди, готовые поддержать ваши планы.',
        'совместные задачи решаются удивительно легко и слаженно.',
        'ваше здоровье и добрый настрой заряжают окружающих.',
        'встречи дарят искренние комплименты и расположение.',
        'практичная энергия и мягкость прекрасно дополняют друг друга.',
        'крепкое доверие естественно растёт из каждого доброго жеста.',
      ],
    },
    {
      zone: 'mouth',
      conditions: [
        'Слегка приподнятые уголки губ — классический счастливый знак, показывающий, что',
        'Увлажнённые губы живого здорового оттенка говорят о том, что',
        'Поскольку уста считаются вратами речи и благополучия,',
        'Пятисекундная тёплая улыбка перед зеркалом утром делает так, что',
        'Гармоничный баланс верхней и нижней губы означает, что',
        'Мягкая, не зажатая линия губ отражает то, что',
      ],
      insights: [
        'добрые слова притягивают верных друзей и достаток.',
        'вы умеете щедро отдавать и с благодарностью принимать.',
        'ясная и тёплая речь превращает сложные беседы в согласие.',
        'приятные угощения, встречи и приглашения сами находят вас.',
        'светлое выражение лица незаметно поворачивает день к лучшему.',
        'ваша искренность надолго оставляет тёплое впечатление.',
      ],
    },
    {
      zone: 'philtrum',
      conditions: [
        'Чёткая и ровная ямка над верхней губой показывает, что',
        'Спокойное глубокое дыхание расслабляет центр лица и помогает тому, что',
        'В физиогномике область между носом и губами связывает достаток и радость, означая, что',
        'Чистая центральная линия над губой отражает ритм, при котором',
        'Здоровый тонус вокруг верхней губы говорит о том, что',
        'Гармоничная область над губой мягко напоминает, что',
      ],
      insights: [
        'устойчивая выносливость помогает легко пройти насыщенный день.',
        'ваши честные усилия приносят долгую и глубокую радость.',
        'простые полезные привычки берегут ясность и силы.',
        'надёжность и последовательность вызывают искреннее уважение.',
        'быстрое восстановление делает мелкую усталость недолгой.',
        'ровное дыхание освежает и выражение лица, и настроение.',
      ],
    },
    {
      zone: 'chin',
      conditions: [
        'Мягкий и устойчивый подбородок — знак надёжной опоры, показывающий, что',
        'Когда вы отпускаете скрытое напряжение в челюсти,',
        'Ровная, спокойная линия подбородка говорит о том, что',
        'Прямая осанка и свободное положение подбородка означают, что',
        'Гармоничная нижняя часть лица традиционно указывает на то, что',
        'Чистый и расслабленный подбородок отражает то, что',
      ],
      insights: [
        'ваша жизненная опора со временем становится всё крепче и спокойнее.',
        'выдержка и терпение помогают достойно завершать каждое дело.',
        'ваше радушие делает общение с вами по-настоящему уютным.',
        'домашние дела и повседневный ритм обретают приятную гармонию.',
        'внутреннее равновесие сохраняется даже при смене планов.',
        'аккуратное завершение сегодняшних дел открывает светлое завтра.',
      ],
    },
    {
      zone: 'ears',
      conditions: [
        'Мягкие, полные мочки ушей издавна ценятся в физиогномике и показывают, что',
        'Чистые уши тёплого здорового оттенка говорят о том, что',
        'Поскольку уши символизируют мудрость и умение слушать,',
        'Бережное тепло для ушей в прохладное утро помогает тому, что',
        'Пропорциональные и аккуратные уши означают, что',
        'Внимательное и доброжелательное слушание гарантирует, что',
      ],
      insights: [
        'полезные новости и добрые советы приходят к вам раньше других.',
        'ваша щедрость и спокойствие возвращаются тёплой удачей.',
        'вы легко замечаете ценные подсказки в обычных беседах.',
        'бодрость и ясная концентрация держатся до самого вечера.',
        'мудрые решения рождаются из спокойного взгляда со всех сторон.',
        'неожиданная помощь часто появляется именно в нужный миг.',
      ],
    },
    {
      zone: 'complexion',
      conditions: [
        'В физиогномике свежий тон лица важнее врождённых черт — это значит, что',
        'Когда кожа выглядит увлажнённой, отдохнувшей и светлой,',
        'Поскольку аура лица меняется вместе с вашим настроем и улыбкой,',
        'Хороший сон, тёплая вода и добрая улыбка доказывают, что',
        'Расслабленное лицо, ясный взгляд и мягкие плечи показывают, что',
        'Искренняя улыбка самому себе с утра делает так, что',
      ],
      insights: [
        'вы сами создаёте более счастливый день простыми добрыми привычками.',
        'даже короткие встречи превращаются в светлые и тёплые моменты.',
        'чистая энергия естественно притягивает доброжелательность людей.',
        'внутренний покой делает весь ваш облик притягательным.',
        'сегодняшняя искренняя улыбка закладывает удачу на завтра.',
        'светлое спокойствие становится вашим лучшим талисманом на весь день.',
      ],
    },
  ],
};

export function getPhysiognomyTipCount(lang: LanguageCode): number {
  if (lang === 'ko') return KOREAN_PHYSIOGNOMY_TIPS.length;
  return NON_KO_BANKS[lang].reduce(
    (sum, bank) => sum + bank.conditions.length * bank.insights.length,
    0
  );
}

export function getRandomPhysiognomyTip(
  lang: LanguageCode,
  excludeId?: string
): DailyPhysiognomyTip {
  const ui = PHYSIOGNOMY_TIP_UI[lang];

  if (lang === 'ko') {
    const total = KOREAN_PHYSIOGNOMY_TIPS.length;
    let idx = Math.floor(Math.random() * total);
    if (excludeId && `ko-${idx}` === excludeId && total > 1) {
      idx = (idx + 1 + Math.floor(Math.random() * (total - 1))) % total;
    }
    const item = KOREAN_PHYSIOGNOMY_TIPS[idx];
    return {
      id: `ko-${idx}`,
      zone: item.zone,
      zoneLabel: ui.zones[item.zone],
      text: item.text,
    };
  }

  const banks = NON_KO_BANKS[lang];
  let zoneIdx = Math.floor(Math.random() * banks.length);
  let cIdx = Math.floor(Math.random() * banks[zoneIdx].conditions.length);
  let iIdx = Math.floor(Math.random() * banks[zoneIdx].insights.length);
  let id = `${lang}-${zoneIdx}-${cIdx}-${iIdx}`;

  if (excludeId && id === excludeId) {
    zoneIdx = (zoneIdx + 1) % banks.length;
    cIdx = Math.floor(Math.random() * banks[zoneIdx].conditions.length);
    iIdx = Math.floor(Math.random() * banks[zoneIdx].insights.length);
    id = `${lang}-${zoneIdx}-${cIdx}-${iIdx}`;
  }

  const bank = banks[zoneIdx];
  return {
    id,
    zone: bank.zone,
    zoneLabel: ui.zones[bank.zone],
    text: `${bank.conditions[cIdx]} ${bank.insights[iIdx]}`,
  };
}
