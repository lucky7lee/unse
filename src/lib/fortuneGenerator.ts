import {
  AppSettings,
  FaceMetrics,
  FortuneCategory,
  FortuneResultData,
  LanguageCode,
  MyeongriDay,
  UserProfile,
} from '../types/fortune';
import { getUserBirthInfo, UserBirthInfo } from './myeongri';
import {
  createPRNG,
  makeHash,
  LUCKY_ACTIONS_300,
  LUCKY_CAUTIONS_300,
  LUCKY_COLORS_POOL,
  TITLE_MODIFIERS,
  TITLE_NOUNS,
} from './fortuneDataPool';
import {
  BUSINESS_BANK,
  WEALTH_BANK,
  LOVE_BANK,
  STUDY_BANK,
  HEALTH_BANK,
  CategoryTextBank,
} from './fortuneKnowledge';
import {
  CATEGORY_TITLES_I18N,
  ELEMENT_NAME_I18N,
  EXPRESSION_I18N,
  EYE_TILT_I18N,
  FACE_SHAPE_I18N,
  GEMINI_LANG_INSTRUCTION,
  NOSE_TYPE_I18N,
  localizeGender,
} from './i18n';
import { ExpressionArchetype, FORTUNE_DATA_I18N, NonKoLang } from './fortuneDataI18n';
import { FORTUNE_KNOWLEDGE_I18N } from './fortuneKnowledgeI18n';

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

// 스캔없는 운세 전용 기본 메트릭 생성
export function createNoScanMetrics(): FaceMetrics {
  return {
    smileScore: 75,
    vitalityScore: 80,
    symmetryScore: 85,
    wealthZoneScore: 80,
    charmScore: 78,
    tensionScore: 20,
    faceShape: '계란형',
    faceRatioWH: 0.78,
    jawToCheekRatio: 0.74,
    foreheadToCheekRatio: 0.82,
    samjeong: {
      upper: 33,
      middle: 34,
      lower: 33,
      dominant: '균형',
    },
    expression: '온화하고 편안한 미소',
    eyebrowShape: '부드러운 아치형 눈썹',
    eyeTilt: '안정되고 편안한 수평 눈매',
    eyeTiltDeg: 1.0,
    noseType: '균형 잡힌 단정한 코 (안정형)',
    capturedAt: new Date().toISOString(),
    isNoScan: true,
  };
}

// 프롬프트 생성 (Gemini API용)
export function buildFortunePrompt(
  user: UserProfile,
  metrics: FaceMetrics,
  myeongri: MyeongriDay,
  scanMode: 'camera' | 'photo' | 'no-scan',
  lang: LanguageCode = 'ko'
): string {
  const birthInfo = getUserBirthInfo(user.birthDate, new Date(), lang);
  const name = user.name.trim() || (lang === 'ko' ? '사용자' : 'Guest');
  const gender = localizeGender(user.gender, lang);
  const elemName = ELEMENT_NAME_I18N[lang][myeongri.element];

  const facePart =
    scanMode === 'no-scan'
      ? `[Birth Chart Mode]
- No-scan mode based on birth harmony (${birthInfo.relationWithToday.sipshin}, ${birthInfo.relationWithToday.harmonyLabel}).`
      : `[Today's Scanned Facial Metrics]
- Expression: ${EXPRESSION_I18N[lang][metrics.expression]} (Smile: ${metrics.smileScore}%, Tension: ${metrics.tensionScore}%)
- Face Shape: ${FACE_SHAPE_I18N[lang][metrics.faceShape]} / Eyes: ${EYE_TILT_I18N[lang][metrics.eyeTilt]} / Nose: ${NOSE_TYPE_I18N[lang][metrics.noseType]}
- Vitality: ${metrics.vitalityScore} / Symmetry: ${metrics.symmetryScore}`;

  return `You are a warm, encouraging, insightful Eastern physiognomy and daily fortune master.
Write EVERY single field of your JSON response strictly in ${GEMINI_LANG_INSTRUCTION[lang]}.
Avoid archaic jargon; use clear, warm, natural everyday language.

[User Profile]
- Name: ${name} (${gender}, age ${birthInfo.age})
- Birth Date: ${birthInfo.formatted} (Zodiac: ${birthInfo.zodiac}, Day Pillar: ${birthInfo.dayGanji})
- Today: ${myeongri.dateText} (Day Pillar: ${myeongri.dayGanji}, Element: ${elemName})
- Energy Harmony: ${birthInfo.relationWithToday.sipshin} (${birthInfo.relationWithToday.sipshinDesc})

${facePart}

Generate today's overall reading, 5 category readings (business, wealth, love, study, health), and lucky tips in JSON format.`;
}

// 카테고리 텍스트 조합 헬퍼
function composeCategoryText(
  bank: CategoryTextBank,
  score: number,
  rand: () => number
): { summary: string; detail: string } {
  const opIdx = Math.floor(rand() * bank.openings.length);
  const sitIdx = Math.floor(rand() * bank.situations.length);
  const advIdx = Math.floor(rand() * bank.advices.length);

  const isHigh = score >= 85;
  const sumList = isHigh ? bank.summariesHigh : bank.summariesNormal;
  const sumIdx = Math.floor(rand() * sumList.length);

  const opening = bank.openings[opIdx];
  const situation = bank.situations[sitIdx];
  const advice = bank.advices[advIdx];
  const summary = sumList[sumIdx];

  const detail = `${opening} ${situation} ${advice}`;
  return { summary, detail };
}

function buildLocalizedNarratives(params: {
  lang: NonKoLang;
  name: string;
  genderLabel: string;
  birthInfo: UserBirthInfo;
  myeongri: MyeongriDay;
  metrics: FaceMetrics;
  scanMode: 'camera' | 'photo' | 'no-scan';
  archetype: ExpressionArchetype;
  rand: () => number;
}): {
  subtitle: string;
  faceReading: string;
  faceHighlights: string[];
  overallReading: string;
} {
  const { lang, name, genderLabel, birthInfo, myeongri, metrics, scanMode, archetype, rand } = params;
  const elem = ELEMENT_NAME_I18N[lang][myeongri.element];
  const birthElem = ELEMENT_NAME_I18N[lang][birthInfo.dayElement];
  const faceShape = FACE_SHAPE_I18N[lang][metrics.faceShape];
  const expr = EXPRESSION_I18N[lang][metrics.expression];
  const eyeTilt = EYE_TILT_I18N[lang][metrics.eyeTilt];
  const noseType = NOSE_TYPE_I18N[lang][metrics.noseType];
  const sipshin = birthInfo.relationWithToday.sipshin;
  const sipshinDesc = birthInfo.relationWithToday.sipshinDesc;
  const harmony = birthInfo.relationWithToday.harmonyLabel;

  if (lang === 'en') {
    const modeLabel = scanMode === 'no-scan' ? 'Birth Cycle Reading' : 'Live Face & Cycle Reading';
    const subtitle = `${name} (${genderLabel} · ${birthInfo.zodiac}) | ${myeongri.dateText} · ${modeLabel}`;

    if (scanMode === 'no-scan') {
      const openings = [
        `On ${myeongri.dateText}, the ${myeongri.dayGanji} cycle brings vibrant ${elem} energy into your day.`,
        `${myeongri.dateText} unfolds under the ${myeongri.dayGanji} rhythm, illuminating fresh paths with ${elem} energy.`,
        `Today (${myeongri.dateText}), the ${myeongri.dayGanji} alignment supports steady progress and clear intuition.`,
      ];
      const closings = [
        'Stay centered and let calm confidence guide your steps today!',
        'Trust your natural rhythm and welcome the pleasant moments unfolding ahead!',
        'Move steadily with an open heart—rewarding outcomes are closer than you think.',
      ];
      return {
        subtitle,
        faceReading: `Today ${name}'s birth chart aligns with "${sipshin}" energy. ${sipshinDesc} Keeping a calm, grounded attitude helps multiply the good fortune waiting for you today.`,
        faceHighlights: [
          `Day Harmony · ${birthInfo.dayGanji} & ${myeongri.dayGanji}: ${harmony}`,
          `Elements · ${birthElem} meets ${elem}: ${myeongri.energySummary}`,
          `Daily Theme · ${sipshin}: A great day to express your natural strengths`,
        ],
        overallReading: `${openings[Math.floor(rand() * openings.length)]} For ${name}, "${sipshin}" energy shines strongly today—${sipshinDesc.charAt(0).toLowerCase()}${sipshinDesc.slice(1)} ${closings[Math.floor(rand() * closings.length)]}`,
      };
    }

    if (archetype === 'joyful') {
      return {
        subtitle,
        faceReading: `Today ${name} shows a radiant, uplifting smile (Smile Index ${metrics.smileScore}%). In classic physiognomy, lifted corners of the mouth invite both goodwill and prosperity, melting distance and drawing helpful allies naturally.`,
        faceHighlights: [
          `Expression · Smile ${metrics.smileScore}%: Warm charm attracting allies & rewards`,
          `Eyes · ${eyeTilt}: Clear, trustworthy presence that wins people over`,
          `Balance · ${faceShape} (${metrics.symmetryScore} pts): Harmonious, approachable aura`,
        ],
        overallReading: `On ${myeongri.dateText} (${myeongri.dayGanji}), ${name}'s bright smile (${metrics.smileScore}%) radiates one of the luckiest facial auras possible. Paired with today's ${elem} energy and "${sipshin}" cycle, warm encounters and unexpected wins are strongly favored. Keep sharing that genuine smile—it multiplies your luck all day!`,
      };
    }
    if (archetype === 'focused') {
      return {
        subtitle,
        faceReading: `Today ${name}'s face reflects crisp, poised concentration (Focus ${metrics.tensionScore}%). Clear eyes and steady expression signal strong analytical sharpness—ideal for cracking tough tasks, exams, or key decisions.`,
        faceHighlights: [
          `Expression · ${expr}: Sharp insight focused straight on your target`,
          `Eyes & Vitality · ${eyeTilt} (${metrics.vitalityScore} pts): Calm, decisive clarity`,
          `Prosperity Zone · ${noseType}: Strong grip on practical outcomes`,
        ],
        overallReading: `On ${myeongri.dateText} (${myeongri.dayGanji}), ${name}'s clear focus aligns powerfully with today's proactive rhythm. Under the "${sipshin}" cycle, pushing forward on delayed tasks can deliver standout achievements. Pair your sharp resolve with a gentle tone in conversations for a truly winning day!`,
      };
    }
    if (archetype === 'vital') {
      return {
        subtitle,
        faceReading: `Today ${name}'s expression brims with fresh vitality and lively eyes (Vitality ${metrics.vitalityScore} pts). Your energetic presence clears away stagnation and opens doors to bold, rewarding opportunities.`,
        faceHighlights: [
          `Vitality · ${metrics.vitalityScore} pts: Dynamic drive and confident execution`,
          `Face Shape · ${faceShape}: Confident, engaging first impression`,
          `Eyes & Nose · ${eyeTilt} & ${noseType}: Active momentum for achievement`,
        ],
        overallReading: `On ${myeongri.dateText} (${myeongri.dayGanji}), ${name}'s lively vitality (${metrics.vitalityScore} pts) sparks exciting forward motion. Today's ${elem} energy boosts your ${birthInfo.zodiac} spirit, rewarding initiative and bold action. Step out confidently—today belongs to your enthusiasm!`,
      };
    }
    if (archetype === 'reflective') {
      return {
        subtitle,
        faceReading: `Today ${name}'s face carries a quiet, thoughtful poise suited for recharging and refining your plans. Rather than rushing into risky leaps, careful review and gentle self-care unlock smarter rewards.`,
        faceHighlights: [
          `Expression · ${expr}: Thoughtful calm and careful awareness`,
          `Mindset · Steady Pacing: Short rests bring bright clarity`,
          `Balance · ${metrics.symmetryScore} pts: Grounded, practical foundation`,
        ],
        overallReading: `On ${myeongri.dateText} (${myeongri.dayGanji}), ${name}'s calm, reflective aura invites you to protect your energy and fine-tune what matters most. Under "${sipshin}" energy, thoughtful preparation brings safe, lasting gains. Enjoy a warm drink, breathe deeply, and move at your own steady pace!`,
      };
    }
    return {
      subtitle,
      faceReading: `Today ${name} shows a calm, welcoming expression (Smile Index ${metrics.smileScore}%) with well-balanced facial symmetry (${metrics.symmetryScore} pts). This harmonious aura encourages smooth cooperation and effortless progress without unnecessary friction.`,
      faceHighlights: [
        `Expression · ${expr}: Smooth rapport and warm cooperation`,
        `Harmony · ${faceShape}: Trustworthy, approachable presence`,
        `Features · ${eyeTilt} & ${noseType}: Steady stability and practical gains`,
      ],
      overallReading: `On ${myeongri.dateText} (${myeongri.dayGanji}), ${name}'s serene, warm aura brings peaceful balance to every room you enter. Harmonizing with "${sipshin}" energy, flexible diplomacy attracts helpful people and steady progress. Trust the smooth flow of today and enjoy each moment!`,
    };
  }

  if (lang === 'es') {
    const modeLabel = scanMode === 'no-scan' ? 'Lectura Natal' : 'Rostro y Ciclo del Día';
    const subtitle = `${name} (${genderLabel} · ${birthInfo.zodiac}) | ${myeongri.dateText} · ${modeLabel}`;

    if (scanMode === 'no-scan') {
      const openings = [
        `Este ${myeongri.dateText}, el ciclo ${myeongri.dayGanji} llena tu día de energía de ${elem}.`,
        `Hoy (${myeongri.dateText}), el ritmo de ${myeongri.dayGanji} abre caminos claros con la fuerza de ${elem}.`,
        `En este ${myeongri.dateText}, la armonía de ${myeongri.dayGanji} favorece pasos firmes e intuición lúcida.`,
      ];
      return {
        subtitle,
        faceReading: `Hoy la carta natal de ${name} resuena con la energía de "${sipshin}". ${sipshinDesc} Mantener serenidad y confianza multiplicará la buena fortuna del día.`,
        faceHighlights: [
          `Armonía · ${birthInfo.dayGanji} y ${myeongri.dayGanji}: ${harmony}`,
          `Elementos · ${birthElem} con ${elem}: ${myeongri.energySummary}`,
          `Clave del día · ${sipshin}: Ideal para desplegar tu talento natural`,
        ],
        overallReading: `${openings[Math.floor(rand() * openings.length)]} Para ${name}, hoy brilla "${sipshin}": ${sipshinDesc} Avanza con calma y alegría para recoger los mejores frutos del día.`,
      };
    }

    if (archetype === 'joyful') {
      return {
        subtitle,
        faceReading: `Hoy ${name} luce una sonrisa radiante y abierta (Sonrisa ${metrics.smileScore}%). En la fisiognomía tradicional, una sonrisa viva atrae afecto, acuerdos fluidos y prosperidad natural.`,
        faceHighlights: [
          `Expresión · Sonrisa ${metrics.smileScore}%: Carisma cálido que atrae aliados y suerte`,
          `Mirada · ${eyeTilt}: Presencia luminosa que inspira confianza`,
          `Equilibrio · ${faceShape} (${metrics.symmetryScore} pts): Armonía cercana y magnética`,
        ],
        overallReading: `Este ${myeongri.dateText} (${myeongri.dayGanji}), la sonrisa de ${name} (${metrics.smileScore}%) irradia una de las mejores auras de fortuna. Junto al elemento ${elem} y la energía "${sipshin}", se favorecen encuentros felices y gratas ganancias. ¡Mantén esa alegría contagiosa todo el día!`,
      };
    }
    if (archetype === 'focused') {
      return {
        subtitle,
        faceReading: `Hoy el rostro de ${name} refleja una concentración firme y nítida (Enfoque ${metrics.tensionScore}%). Tu mirada decidida es ideal para resolver retos complejos, exámenes o decisiones clave.`,
        faceHighlights: [
          `Expresión · ${expr}: Enfoque claro directo hacia tus objetivos`,
          `Mirada y Vitalidad · ${eyeTilt} (${metrics.vitalityScore} pts): Criterio firme`,
          `Zona de logro · ${noseType}: Capacidad práctica para asegurar resultados`,
        ],
        overallReading: `Este ${myeongri.dateText} (${myeongri.dayGanji}), la concentración de ${name} encaja de maravilla con la energía "${sipshin}". Es un momento excelente para destrabar asuntos pendientes y lograr avances reales. Combina tu firmeza con un trato amable y tendrás un día redondo.`,
      };
    }
    if (archetype === 'vital') {
      return {
        subtitle,
        faceReading: `Hoy el rostro de ${name} rebosa vitalidad y chispa (Vitalidad ${metrics.vitalityScore} pts). Esa energía activa despeja dudas y te abre oportunidades emocionantes.`,
        faceHighlights: [
          `Vitalidad · ${metrics.vitalityScore} pts: Empuje dinámico y gran iniciativa`,
          `Rostro · ${faceShape}: Impresión segura y muy atractiva`,
          `Rasgos · ${eyeTilt} y ${noseType}: Impulso activo hacia el éxito`,
        ],
        overallReading: `Este ${myeongri.dateText} (${myeongri.dayGanji}), la vitalidad de ${name} (${metrics.vitalityScore} pts) enciende un ritmo ganador. La energía de ${elem} potencia tu signo ${birthInfo.zodiac} y premia la iniciativa valiente. ¡Da el primer paso con seguridad!`,
      };
    }
    if (archetype === 'reflective') {
      return {
        subtitle,
        faceReading: `Hoy ${name} muestra una expresión serena y reflexiva, perfecta para ordenar ideas y cuidar tus fuerzas. En lugar de correr, revisar detalles con calma te dará ventaja.`,
        faceHighlights: [
          `Expresión · ${expr}: Calma interior y mirada prudente`,
          `Ritmo · Pausa sabia: Breves descansos traen claridad`,
          `Equilibrio · ${metrics.symmetryScore} pts: Base firme y bien cuidada`,
        ],
        overallReading: `Este ${myeongri.dateText} (${myeongri.dayGanji}), el aura serena de ${name} invita a consolidar tus planes bajo la energía "${sipshin}". Cuidar los detalles sin prisa garantiza resultados seguros. Disfruta una pausa cálida y avanza a tu propio ritmo.`,
      };
    }
    return {
      subtitle,
      faceReading: `Hoy ${name} proyecta una expresión amable y equilibrada (Sonrisa ${metrics.smileScore}%, simetría ${metrics.symmetryScore} pts). Esta armonía facilita la cooperación y hace fluir el día sin roces.`,
      faceHighlights: [
        `Expresión · ${expr}: Trato cordial y excelente sintonía`,
        `Armonía · ${faceShape}: Presencia confiable y serena`,
        `Rasgos · ${eyeTilt} y ${noseType}: Estabilidad y resultados constantes`,
      ],
      overallReading: `Este ${myeongri.dateText} (${myeongri.dayGanji}), el semblante tranquilo de ${name} armoniza con la energía "${sipshin}". La flexibilidad y la cortesía acercan buenos aliados y avances fluidos. ¡Confía en este ritmo sereno y disfruta tu jornada!`,
    };
  }

  if (lang === 'fr') {
    const modeLabel = scanMode === 'no-scan' ? 'Thème du Jour' : 'Visage & Cycle du Jour';
    const subtitle = `${name} (${genderLabel} · ${birthInfo.zodiac}) | ${myeongri.dateText} · ${modeLabel}`;

    if (scanMode === 'no-scan') {
      const openings = [
        `En ce ${myeongri.dateText}, le cycle ${myeongri.dayGanji} diffuse une belle énergie de ${elem}.`,
        `Aujourd’hui (${myeongri.dateText}), le souffle ${myeongri.dayGanji} éclaire votre route par l’élément ${elem}.`,
        `Ce ${myeongri.dateText}, l’alignement ${myeongri.dayGanji} soutient vos choix avec calme et clarté.`,
      ];
      return {
        subtitle,
        faceReading: `Aujourd’hui, le thème de ${name} s’accorde avec l’énergie « ${sipshin} ». ${sipshinDesc} Avancer avec sérénité décuplera votre chance tout au long de la journée.`,
        faceHighlights: [
          `Harmonie · ${birthInfo.dayGanji} & ${myeongri.dayGanji} : ${harmony}`,
          `Éléments · ${birthElem} et ${elem} : ${myeongri.energySummary}`,
          `Thème · ${sipshin} : Moment idéal pour exprimer vos atouts`,
        ],
        overallReading: `${openings[Math.floor(rand() * openings.length)]} Pour ${name}, l’influence « ${sipshin} » brille aujourd’hui : ${sipshinDesc} Gardez le cœur léger et confiant pour savourer de belles avancées !`,
      };
    }

    if (archetype === 'joyful') {
      return {
        subtitle,
        faceReading: `Aujourd’hui, ${name} rayonne d’un sourire lumineux (Sourire ${metrics.smileScore}%). En physiognomonie orientale, un sourire franc attire naturellement la bienveillance, les alliés et la prospérité.`,
        faceHighlights: [
          `Expression · Sourire ${metrics.smileScore}% : Charme chaleureux porteur de chance`,
          `Regard · ${eyeTilt} : Éclat sincère qui inspire confiance`,
          `Équilibre · ${faceShape} (${metrics.symmetryScore} pts) : Aura harmonieuse et ouverte`,
        ],
        overallReading: `En ce ${myeongri.dateText} (${myeongri.dayGanji}), le sourire radieux de ${name} (${metrics.smileScore}%) appelle une chance remarquable. Uni à l’élément ${elem} et à l’élan « ${sipshin} », il favorise de belles rencontres et des gains inattendus. Gardez cette belle lumière toute la journée !`,
      };
    }
    if (archetype === 'focused') {
      return {
        subtitle,
        faceReading: `Le visage de ${name} exprime aujourd’hui une concentration nette et solide (Focus ${metrics.tensionScore}%). Ce regard assuré est idéal pour relever un défi, réussir un examen ou trancher avec justesse.`,
        faceHighlights: [
          `Expression · ${expr} : Lucidité précise tournée vers vos objectifs`,
          `Regard & Tonus · ${eyeTilt} (${metrics.vitalityScore} pts) : Maîtrise calme`,
          `Prospérité · ${noseType} : Sens concret du résultat`,
        ],
        overallReading: `En ce ${myeongri.dateText} (${myeongri.dayGanji}), la détermination de ${name} s’accorde parfaitement avec l’énergie « ${sipshin} ». C’est le bon moment pour faire avancer un dossier clé et décrocher un succès concret. Associez rigueur et douceur dans vos échanges pour briller pleinement !`,
      };
    }
    if (archetype === 'vital') {
      return {
        subtitle,
        faceReading: `Aujourd’hui, ${name} déborde de vitalité et d’éclat (Vitalité ${metrics.vitalityScore} pts). Votre dynamisme lève les blocages et ouvre la voie à de superbes occasions.`,
        faceHighlights: [
          `Vitalité · ${metrics.vitalityScore} pts : Élan vif et belle assurance`,
          `Visage · ${faceShape} : Présence confiante et engageante`,
          `Traits · ${eyeTilt} & ${noseType} : Dynamique porteuse de réussite`,
        ],
        overallReading: `En ce ${myeongri.dateText} (${myeongri.dayGanji}), la belle vitalité de ${name} (${metrics.vitalityScore} pts) dynamise toute votre journée. L’énergie ${elem} renforce votre signe ${birthInfo.zodiac} et récompense l’initiative. Osez avancer avec enthousiasme !`,
      };
    }
    if (archetype === 'reflective') {
      return {
        subtitle,
        faceReading: `Aujourd’hui, ${name} dégage une expression posée et réfléchie, propice au recentrage et à l’organisation. Prendre le temps de vérifier vos priorités vous offrira un vrai avantage.`,
        faceHighlights: [
          `Expression · ${expr} : Calme intérieur et discernement`,
          `Rythme · Mesure : De courtes pauses nourrissent la clarté`,
          `Équilibre · ${metrics.symmetryScore} pts : Socle stable et sûr`,
        ],
        overallReading: `En ce ${myeongri.dateText} (${myeongri.dayGanji}), l’aura apaisée de ${name} invite à consolider vos acquis sous l’énergie « ${sipshin} ». Sans précipitation, vos choix prudents portent des fruits durables. Accordez-vous une boisson chaude et avancez sereinement !`,
      };
    }
    return {
      subtitle,
      faceReading: `Aujourd’hui, ${name} affiche un visage doux et harmonieux (Sourire ${metrics.smileScore}%, symétrie ${metrics.symmetryScore} pts). Cette sérénité favorise la coopération et fait couler la journée avec aisance.`,
      faceHighlights: [
        `Expression · ${expr} : Relations fluides et harmonie`,
        `Équilibre · ${faceShape} : Présence rassurante et sincère`,
        `Traits · ${eyeTilt} & ${noseType} : Stabilité et beaux progrès`,
      ],
      overallReading: `En ce ${myeongri.dateText} (${myeongri.dayGanji}), la douceur de ${name} s’harmonise avec l’énergie « ${sipshin} ». Votre souplesse attire de précieux soutiens et des avancées sans heurt. Savourez ce bel équilibre !`,
    };
  }

  // Russian (ru)
  const modeLabel = scanMode === 'no-scan' ? 'Прогноз по дате' : 'Лицо и цикл дня';
  const subtitle = `${name} (${genderLabel} · ${birthInfo.zodiac}) | ${myeongri.dateText} · ${modeLabel}`;

  if (scanMode === 'no-scan') {
    const openings = [
      `Сегодня, ${myeongri.dateText}, цикл дня (${myeongri.dayGanji}) наполняет время энергией стихии ${elem}.`,
      `${myeongri.dateText} проходит под знаком ${myeongri.dayGanji}, открывая ясные пути через силу стихии ${elem}.`,
      `В этот день (${myeongri.dateText}) ритм ${myeongri.dayGanji} поддерживает уверенные шаги и точное чутьё.`,
    ];
    return {
      subtitle,
      faceReading: `Сегодня карта рождения (${name}) созвучна энергии «${sipshin}». ${sipshinDesc} Спокойная уверенность поможет приумножить удачу этого дня.`,
      faceHighlights: [
        `Гармония · ${birthInfo.dayGanji} и ${myeongri.dayGanji}: ${harmony}`,
        `Стихии · ${birthElem} и ${elem}: ${myeongri.energySummary}`,
        `Поток дня · ${sipshin}: удачный момент раскрыть свои сильные стороны`,
      ],
      overallReading: `${openings[Math.floor(rand() * openings.length)]} Для вас (${name}) сегодня ярко звучит «${sipshin}»: ${sipshinDesc} Действуйте спокойно и с улыбкой — день принесёт добрые плоды!`,
    };
  }

  if (archetype === 'joyful') {
    return {
      subtitle,
      faceReading: `Сегодня ваше лицо (${name}) озаряет светлая, открытая улыбка (Индекс улыбки ${metrics.smileScore}%). В восточной физиогномике приподнятые уголки губ притягивают доброе расположение людей, союзников и достаток.`,
      faceHighlights: [
        `Мимика · Улыбка ${metrics.smileScore}%: тёплое обаяние, притягивающее удачу`,
        `Взгляд · ${eyeTilt}: открытость и доверие с первых секунд`,
        `Баланс · ${faceShape} (${metrics.symmetryScore} б.): гармоничная и светлая аура`,
      ],
      overallReading: `${myeongri.dateText} (${myeongri.dayGanji}) ваша яркая улыбка (${metrics.smileScore}%) создаёт одну из самых счастливых аур дня. В союзе со стихией ${elem} и потоком «${sipshin}» день особенно благоприятен для тёплых встреч и приятных финансовых новостей. Не теряйте этот светлый настрой!`,
    };
  }
  if (archetype === 'focused') {
    return {
      subtitle,
      faceReading: `Сегодня в чертах вашего лица (${name}) читается чёткая собранность (Концентрация ${metrics.tensionScore}%). Ясный взгляд и спокойная выдержка идеально подходят для сложных задач, экзаменов и ключевых решений.`,
      faceHighlights: [
        `Мимика · ${expr}: точный фокус на главной цели`,
        `Взгляд и тонус · ${eyeTilt} (${metrics.vitalityScore} б.): уверенная решимость`,
        `Зона успеха · ${noseType}: крепкая хватка в практических делах`,
      ],
      overallReading: `${myeongri.dateText} (${myeongri.dayGanji}) ваша собранность идеально совпадает с энергией «${sipshin}». Отличный момент сдвинуть важные дела и добиться ощутимого результата. Добавьте к твёрдости мягкий тон в общении — и день сложится блестяще!`,
    };
  }
  if (archetype === 'vital') {
    return {
      subtitle,
      faceReading: `Сегодня ваше лицо (${name}) наполнено живой энергией и бодростью (Живость ${metrics.vitalityScore} б.). Активный настрой легко пробивает застой и открывает свежие возможности.`,
      faceHighlights: [
        `Тонус · ${metrics.vitalityScore} б.: динамичный напор и смелость`,
        `Овал лица · ${faceShape}: уверенное и яркое впечатление`,
        `Черты · ${eyeTilt} и ${noseType}: сильный импульс к достижениям`,
      ],
      overallReading: `${myeongri.dateText} (${myeongri.dayGanji}) ваша яркая энергия (${metrics.vitalityScore} б.) задаёт победный ритм. Стихия ${elem} усиливает знак ${birthInfo.zodiac} и щедро награждает за инициативу. Смело делайте первый шаг!`,
    };
  }
  if (archetype === 'reflective') {
    return {
      subtitle,
      faceReading: `Сегодня ваше выражение лица (${name}) спокойно и вдумчиво — идеальное состояние для наведения порядка в мыслях и бережного сохранения сил. Без спешки вы заметите самое мудрое решение.`,
      faceHighlights: [
        `Мимика · ${expr}: спокойное осмысление и выдержка`,
        `Ритм дня · Бережный шаг: короткий отдых вернёт ясность`,
        `Баланс · ${metrics.symmetryScore} б.: надёжная основа для роста`,
      ],
      overallReading: `${myeongri.dateText} (${myeongri.dayGanji}) ваш тихий и вдумчивый настрой помогает укрепить тылы в потоке «${sipshin}». Спокойная проверка планов принесёт надёжный результат без лишних рисков. Порадуйте себя чашкой тёплого чая и идите в комфортном ритме!`,
    };
  }
  return {
    subtitle,
    faceReading: `Сегодня ваше лицо (${name}) излучает мягкое спокойствие и гармонию (Улыбка ${metrics.smileScore}%, баланс ${metrics.symmetryScore} б.). Такая ровная аура помогает легко договариваться и вести дела без трений.`,
    faceHighlights: [
      `Мимика · ${expr}: лёгкое согласие и доброжелательность`,
      `Гармония · ${faceShape}: спокойное и надёжное впечатление`,
      `Черты · ${eyeTilt} и ${noseType}: устойчивость и верный прогресс`,
    ],
    overallReading: `${myeongri.dateText} (${myeongri.dayGanji}) ваш мягкий и уравновешенный настрой гармонично сочетается с энергией «${sipshin}». Гибкость и доброта притянут нужных людей и ровное продвижение дел. Доверьтесь спокойному течению этого дня!`,
  };
}

// 로컬 정밀 운세 생성 엔진 (5개 국어 · 수만 가지 이상의 유니크한 조합)
export function generateLocalFortune(
  user: UserProfile,
  metrics: FaceMetrics,
  myeongri: MyeongriDay,
  scanMode: 'camera' | 'photo' | 'no-scan' = 'camera',
  lang: LanguageCode = 'ko'
): FortuneResultData {
  const birthInfo = getUserBirthInfo(user.birthDate, new Date(), lang);
  const name = user.name.trim() || (lang === 'ko' ? '고객' : 'Guest');
  const gender = user.gender || '남성';
  const genderLabel = localizeGender(gender, lang);

  // 시드 구성 (매일 날짜가 바뀌거나, 얼굴 수치/표정이 바뀌면 완전히 새로운 난수열 생성)
  const dateSeed = myeongri.daySeed;
  const userSeed = makeHash(`${name}_${gender}_${user.birthDate}`);

  const faceSeed =
    scanMode === 'no-scan'
      ? 88888881
      : makeHash(
          `${metrics.expression}_s${metrics.smileScore}_t${metrics.tensionScore}_v${metrics.vitalityScore}_c${metrics.charmScore}_sym${metrics.symmetryScore}`
        );

  const totalSeed = dateSeed ^ (userSeed << 1) ^ (faceSeed << 3);
  const rand = createPRNG(totalSeed);

  // 표정 아키타입 판별
  let archetype: ExpressionArchetype = 'calm';
  if (metrics.smileScore >= 65) {
    archetype = 'joyful';
  } else if (metrics.tensionScore >= 45 || (metrics.smileScore < 40 && metrics.vitalityScore >= 60)) {
    archetype = 'focused';
  } else if (metrics.vitalityScore >= 82) {
    archetype = 'vital';
  } else if (metrics.tensionScore >= 60 || metrics.vitalityScore <= 55) {
    archetype = 'reflective';
  } else {
    archetype = 'calm';
  }

  // 1. 타이틀 생성
  let title: string;
  if (lang === 'ko') {
    const JOYFUL_TITLES = [
      '환한 미소가 만복(萬福)을 부르는 대길(大吉)의 날',
      '빛나는 미소로 주변의 귀인을 사로잡는 하루',
      '웃음꽃 속에 뜻밖의 재물과 인연이 깃드는 날',
      '얼굴 가득 화기애애한 서광이 환하게 비추는 날',
      '입꼬리마다 금전과 행운이 풍성하게 담기는 날',
      '보는 이에게도 복을 전하는 눈부신 호감의 하루',
      '미소 하나로 닫힌 문도 활짝 열어젖히는 날',
      '밝은 웃음이 어두운 난관을 단숨에 물리치는 날',
      '사람 복과 재물 복이 미소를 타고 쏟아지는 하루',
      '마음도 얼굴도 활짝 피어 기쁨이 배가되는 날',
      '상서로운 미소가 뜻밖의 횡재수를 부르는 날',
      '매력 넘치는 입매로 행운을 끌어당기는 하루',
    ];
    const FOCUSED_TITLES = [
      '또렷한 눈빛과 깊은 집중으로 큰 결실을 맺는 날',
      '단단한 내면의 기운으로 난관을 돌파하는 하루',
      '침착한 지혜가 빛을 발해 확실한 실속을 챙기는 날',
      '흔들림 없는 집중력으로 목표를 정조준하는 날',
      '날카로운 통찰력으로 숨겨진 기회를 단숨에 낚아채는 날',
      '빈틈없는 결단력과 뚝심으로 승부수를 띄우는 하루',
      '묵직한 카리스마가 주변의 신뢰와 인정을 이끄는 날',
      '철저한 준비와 집중으로 시험과 과제를 압도하는 날',
      '위기를 기회로 바꾸는 냉철한 판단력의 하루',
      '단단한 기운이 새로운 성공의 초석을 다지는 날',
      '깊은 사색과 예리한 감각이 승리를 부르는 날',
      '뚝심 있는 추진력으로 난공불락을 뚫어내는 하루',
    ];
    const CALM_TITLES = [
      '온화한 인품과 평온한 기운이 만사를 순조롭게 이끄는 날',
      '부드러운 조화로움이 뜻밖의 순풍을 만나는 하루',
      '편안한 여유 속에 막혔던 일이 저절로 풀리는 날',
      '따뜻한 배려가 더 큰 귀인과 조력자를 부르는 날',
      '은은한 화합의 기운으로 가정이 평화롭고 일이 번창하는 날',
      '맑은 호수처럼 고요한 심경이 길운을 품는 하루',
      '유연한 처세술로 어려운 매듭도 부드럽게 푸는 날',
      '안정과 조화가 깃들어 실속을 꽉 채우는 날',
      '선한 영향력으로 주변 사람들의 마음을 얻는 하루',
      '순풍에 돛 단 듯 모든 흐름이 순조로운 날',
    ];
    const VITAL_TITLES = [
      '넘치는 활력과 당당한 기운으로 앞길을 활짝 여는 날',
      '역동적인 생기가 새로운 기회의 문을 박차고 나가는 하루',
      '자신감 넘치는 눈빛으로 원하는 목표를 쟁취하는 날',
      '생동하는 에너지로 정체된 흐름을 시원하게 뚫어내는 날',
      '거침없는 추진력으로 승승장구하는 도약의 날',
      '활기찬 기운이 사방으로 뻗어나가 행운을 부르는 하루',
      '젊은 기백과 열정으로 주위를 압도하는 날',
      '생기발랄한 발걸음마다 기분 좋은 성취가 따르는 날',
    ];
    const REFLECTIVE_TITLES = [
      '차분히 내실을 다지며 더 큰 도약을 준비하는 날',
      '서두르지 않는 지혜로 확실한 기반을 닦는 하루',
      '마음의 쉼표 속에 뜻밖의 묘안이 번뜩이는 날',
      '지친 기운을 충전하고 내면의 힘을 기르는 날',
      '신중한 한 걸음이 열 걸음의 전진을 낳는 날',
    ];

    if (scanMode === 'no-scan') {
      const modIdx = Math.floor(rand() * TITLE_MODIFIERS.length);
      const nounIdx = Math.floor(rand() * TITLE_NOUNS.length);
      title = `${TITLE_MODIFIERS[modIdx]} ${TITLE_NOUNS[nounIdx]}`;
    } else if (rand() < 0.9) {
      let pool = CALM_TITLES;
      if (archetype === 'joyful') pool = JOYFUL_TITLES;
      else if (archetype === 'focused') pool = FOCUSED_TITLES;
      else if (archetype === 'vital') pool = VITAL_TITLES;
      else if (archetype === 'reflective') pool = REFLECTIVE_TITLES;
      title = pool[Math.floor(rand() * pool.length)];
    } else {
      const modIdx = Math.floor(rand() * TITLE_MODIFIERS.length);
      const nounIdx = Math.floor(rand() * TITLE_NOUNS.length);
      title = `${TITLE_MODIFIERS[modIdx]} ${TITLE_NOUNS[nounIdx]}`;
    }
  } else {
    const dataPool = FORTUNE_DATA_I18N[lang];
    if (scanMode === 'no-scan') {
      const modIdx = Math.floor(rand() * dataPool.titleModifiers.length);
      const nounIdx = Math.floor(rand() * dataPool.titleNouns.length);
      title = `${dataPool.titleModifiers[modIdx]} ${dataPool.titleNouns[nounIdx]}`;
    } else if (rand() < 0.9) {
      const pool = dataPool.archetypeTitles[archetype];
      title = pool[Math.floor(rand() * pool.length)];
    } else {
      const modIdx = Math.floor(rand() * dataPool.titleModifiers.length);
      const nounIdx = Math.floor(rand() * dataPool.titleNouns.length);
      title = `${dataPool.titleModifiers[modIdx]} ${dataPool.titleNouns[nounIdx]}`;
    }
  }

  // 2. 점수 산출 (언어와 무관하게 동일 시드로 일관성 유지)
  let baseBonus = 0;
  if (birthInfo.relationWithToday.harmonyType === '대길합') baseBonus = 8;
  else if (birthInfo.relationWithToday.harmonyType === '상생') baseBonus = 5;
  else if (birthInfo.relationWithToday.harmonyType === '충돌주의') baseBonus = -2;

  const randScore = (base: number, range: number) =>
    clamp(Math.round(base + baseBonus + rand() * range), 60, 99);

  let businessScore: number;
  let wealthScore: number;
  let loveScore: number;
  let studyScore: number;
  let healthScore: number;

  if (scanMode === 'no-scan') {
    businessScore = randScore(76, 18);
    wealthScore = randScore(74, 20);
    loveScore = randScore(75, 19);
    studyScore = randScore(76, 18);
    healthScore = randScore(75, 17);
  } else if (archetype === 'joyful') {
    loveScore = clamp(Math.round(86 + metrics.smileScore * 0.1 + baseBonus + rand() * 8), 85, 99);
    wealthScore = clamp(Math.round(83 + metrics.smileScore * 0.08 + baseBonus + rand() * 8), 82, 98);
    businessScore = clamp(Math.round(78 + metrics.vitalityScore * 0.12 + rand() * 10), 75, 95);
    healthScore = clamp(Math.round(79 + metrics.vitalityScore * 0.12 + rand() * 8), 76, 96);
    studyScore = clamp(Math.round(75 + rand() * 14), 72, 92);
  } else if (archetype === 'focused') {
    studyScore = clamp(Math.round(88 + metrics.tensionScore * 0.1 + baseBonus + rand() * 7), 87, 99);
    businessScore = clamp(Math.round(85 + metrics.vitalityScore * 0.1 + baseBonus + rand() * 8), 84, 98);
    wealthScore = clamp(Math.round(78 + rand() * 12), 75, 92);
    healthScore = clamp(Math.round(72 + (100 - metrics.tensionScore) * 0.12 + rand() * 10), 70, 88);
    loveScore = clamp(Math.round(70 + rand() * 12), 68, 85);
  } else if (archetype === 'vital') {
    healthScore = clamp(Math.round(88 + metrics.vitalityScore * 0.08 + baseBonus + rand() * 7), 88, 99);
    businessScore = clamp(Math.round(85 + metrics.vitalityScore * 0.08 + baseBonus + rand() * 8), 84, 98);
    studyScore = clamp(Math.round(80 + rand() * 12), 78, 94);
    wealthScore = clamp(Math.round(79 + rand() * 11), 76, 92);
    loveScore = clamp(Math.round(78 + rand() * 12), 75, 92);
  } else if (archetype === 'reflective') {
    studyScore = clamp(Math.round(82 + rand() * 10), 78, 93);
    wealthScore = clamp(Math.round(77 + rand() * 11), 74, 90);
    businessScore = clamp(Math.round(75 + rand() * 12), 72, 89);
    loveScore = clamp(Math.round(74 + rand() * 12), 70, 88);
    healthScore = clamp(Math.round(72 + rand() * 10), 68, 84);
  } else {
    businessScore = clamp(Math.round(80 + baseBonus + rand() * 12), 78, 94);
    wealthScore = clamp(Math.round(80 + baseBonus + rand() * 12), 78, 94);
    loveScore = clamp(Math.round(82 + baseBonus + rand() * 11), 80, 95);
    studyScore = clamp(Math.round(80 + baseBonus + rand() * 11), 78, 93);
    healthScore = clamp(Math.round(80 + baseBonus + rand() * 11), 78, 93);
  }

  const overallScore = Math.round(
    (businessScore + wealthScore + loveScore + studyScore + healthScore) / 5
  );

  // 3 & 4. 서브타이틀, 얼굴/기운 피드백, 종합 운세 풀이
  let subtitle: string;
  let faceReading: string;
  let faceHighlights: string[];
  let overallReading: string;

  if (lang === 'ko') {
    const modeLabel =
      scanMode === 'no-scan' ? '사주 명리 일진 분석' : '실시간 관상 & 명리 일진 분석';
    subtitle = `${name}님 (${gender} · ${birthInfo.zodiac}) | ${myeongri.dateText} ${modeLabel}`;

    if (scanMode === 'no-scan') {
      faceReading = `오늘 ${name}님(${gender}, ${birthInfo.zodiac})의 일진은 사주 명리학의 '${birthInfo.relationWithToday.sipshin}' 기운과 맞물려 있습니다. ${birthInfo.relationWithToday.sipshinDesc} 오늘은 마음의 여유를 갖고 차분하게 중심을 잡을수록 좋은 기운이 배가되는 하루입니다.`;
      faceHighlights = [
        `사주 일진 · ${birthInfo.dayGanji} & 오늘 ${myeongri.dayGanji}: ${birthInfo.relationWithToday.harmonyLabel}의 조화로운 흐름`,
        `오행 에너지 · ${birthInfo.dayElement}과 오늘 ${myeongri.element}: ${myeongri.energySummary}`,
        `명리 십신 · ${birthInfo.relationWithToday.sipshin}: 적극적으로 역량을 펼치기 좋은 기운`,
      ];
    } else if (archetype === 'joyful') {
      faceReading = `오늘 ${name}님의 얼굴 상태는 입꼬리가 시원하게 올라간 '밝고 환한 미소'(미소 지수 ${metrics.smileScore}%)를 띠고 있습니다. 관상학에서 미소 띤 입매는 '복을 담는 그릇'으로 불리며, 보는 사람에게도 편안함과 큰 호감을 선사합니다. 대인관계에서 막힌 벽이 허물어지고 금전과 귀인이 절로 깃드는 길상(吉祥)의 기운입니다.`;
      faceHighlights = [
        `입매 & 표정 · 미소 지수 ${metrics.smileScore}%: 사람과 재물을 끌어당기는 복록의 상`,
        `눈매 · ${metrics.eyeTilt}: 호감과 신뢰를 주는 맑고 밝은 눈빛`,
        `안면 균형 · ${metrics.faceShape} (${metrics.symmetryScore}점): 조화로운 인덕과 안정감`,
      ];
    } else if (archetype === 'focused') {
      faceReading = `오늘 ${name}님의 얼굴에서는 잡념이 사라진 '진지하고 또렷한 집중력'(긴장/집중도 ${metrics.tensionScore}%)이 돋보입니다. 눈매가 또렷하고 눈동자에 총기가 서려 있어, 복잡한 문제나 중요한 승부처를 단숨에 꿰뚫어 볼 수 있는 상입니다. 실속을 챙기고 시험이나 프로젝트를 성공으로 이끄는 강력한 추동력이 살아있습니다.`;
      faceHighlights = [
        `표정 & 집중 · ${metrics.expression} (${metrics.tensionScore}%): 목표를 정조준하는 예리한 통찰력`,
        `눈매 & 활력 · ${metrics.eyeTilt} (활력 ${metrics.vitalityScore}점): 흐트러짐 없는 결단력`,
        `코 기운 · ${metrics.noseType}: 실속과 기회를 꽉 쥐는 당당한 기운`,
      ];
    } else if (archetype === 'vital') {
      faceReading = `오늘 ${name}님의 얼굴에는 넘치는 활력과 생기(눈빛 활력도 ${metrics.vitalityScore}점)가 가득합니다. 얼굴 전반에 환한 혈색과 자신감이 감돌아, 침체되었던 일에 새로운 활로를 열고 적극적으로 기회를 쟁취할 수 있는 당당한 상입니다.`;
      faceHighlights = [
        `활력 지수 · ${metrics.vitalityScore}점: 역동적인 추진력과 강한 실행력`,
        `안면 기운 · ${metrics.faceShape}: 자신감과 친화력이 돋보이는 인상`,
        `눈매 & 코 · ${metrics.eyeTilt} & ${metrics.noseType}: 주도적인 성취운`,
      ];
    } else if (archetype === 'reflective') {
      faceReading = `오늘 ${name}님의 표정은 차분히 생각을 정리하고 내실을 다지는 '차분한 성찰의 상태'입니다. 무리한 확장보다는 자신이 가진 자산과 계획을 꼼꼼히 점검하기에 가장 좋은 날입니다. 따뜻한 차 한 잔과 함께 여유를 가지면 더 큰 행운의 문이 열립니다.`;
      faceHighlights = [
        `표정 상태 · ${metrics.expression}: 차분한 내면 관리와 안정감`,
        `심경 조절 · 여유 추구: 편안한 휴식과 재충전이 길운을 부름`,
        `안면 균형 · ${metrics.symmetryScore}점: 기본에 충실한 실속 관리`,
      ];
    } else {
      faceReading = `오늘 ${name}님의 얼굴 상태는 마음의 그늘이 없는 '온화하고 편안한 인상'(미소 지수 ${metrics.smileScore}%)입니다. 이목구비의 좌우 균형도(${metrics.symmetryScore}점)가 안정적이어서 주변과의 갈등 없이 부드러운 협력을 이끌어내는 화합의 상입니다. 급하게 서두르지 않아도 모든 일이 자연스럽게 순조롭게 풀려나갑니다.`;
      faceHighlights = [
        `표정 상태 · ${metrics.expression}: 원만한 대인관계와 화합`,
        `안면 조화 · ${metrics.faceShape}: 편안함과 신뢰를 주는 인상`,
        `눈빛 & 코 · ${metrics.eyeTilt} & ${metrics.noseType}: 실속과 안정을 다지는 하루`,
      ];
    }

    let ovOp: string;
    let ovDet: string;
    let ovClose: string;

    if (scanMode === 'no-scan') {
      const overallOpenings = [
        `${myeongri.dateText}, 오늘은 60갑자 중 ${myeongri.dayGanji}로 ${myeongri.element} 기운이 활발하게 흐르는 날입니다.`,
        `${myeongri.dateText}, 오늘은 만물이 생동하는 ${myeongri.dayGanji}의 길운이 가득한 날입니다.`,
        `${myeongri.dateText}, 오늘은 중심을 잡고 성취를 이루기에 더없이 좋은 ${myeongri.dayGanji}입니다.`,
        `${myeongri.dateText}, 오늘은 사람과의 신뢰와 뜻밖의 기회가 어우러지는 ${myeongri.dayGanji}입니다.`,
      ];
      ovOp = overallOpenings[Math.floor(rand() * overallOpenings.length)];
      ovDet = `${name}님에게는 오늘 ${birthInfo.relationWithToday.sipshin}의 기운이 깃들어 있어, ${birthInfo.relationWithToday.sipshinDesc}`;
      ovClose = '차분하고 여유로운 마음으로 하루를 채워가면 큰 기쁨이 찾아옵니다.';
    } else if (archetype === 'joyful') {
      ovOp = `${myeongri.dateText}(${myeongri.dayGanji}), 오늘 ${name}님의 얼굴에 번진 환한 미소(미소 지수 ${metrics.smileScore}%)는 만복을 부르는 최고의 관상입니다.`;
      ovDet = `오늘의 ${myeongri.element} 기운과 사주 십신(${birthInfo.relationWithToday.sipshin})이 조화를 이루어, 대인관계에서 큰 호감을 얻고 뜻밖의 금전적 횡재나 귀인을 만나기 매우 유리합니다.`;
      ovClose = '밝은 웃음을 잃지 않고 긍정적인 에너지를 전파할수록 더 큰 재물과 기회가 굴러들어옵니다!';
    } else if (archetype === 'focused') {
      ovOp = `${myeongri.dateText}(${myeongri.dayGanji}), 오늘 ${name}님이 보여주신 날카로운 집중력과 단단한 눈빛은 오늘의 진취적인 일진과 완벽히 부합합니다.`;
      ovDet = `사주 십신인 '${birthInfo.relationWithToday.sipshin}'의 결실을 맺기에 더없이 좋은 날로, 머뭇거리던 일을 단숨에 밀어붙여 기대 이상의 성과를 창출할 수 있습니다.`;
      ovClose = '탁월한 집중력으로 승부를 보되, 대화 시 부드러운 말투를 곁들이면 빈틈없는 완벽한 하루가 됩니다!';
    } else if (archetype === 'vital') {
      ovOp = `${myeongri.dateText}(${myeongri.dayGanji}), 오늘 ${name}님의 넘치는 생기와 당당한 눈빛 활력(${metrics.vitalityScore}점)이 새로운 운을 힘차게 열어젖히고 있습니다.`;
      ovDet = `오늘의 활발한 ${myeongri.element} 에너지와 ${birthInfo.zodiac} 기운이 상승 기류를 타며, 적극적으로 도전하고 발로 뛸수록 값진 수확을 거두게 됩니다.`;
      ovClose = '자신감 넘치는 발걸음으로 오늘의 멋진 주인공이 되어 보세요!';
    } else if (archetype === 'reflective') {
      ovOp = `${myeongri.dateText}(${myeongri.dayGanji}), 오늘 ${name}님의 차분한 표정은 내실을 다지고 에너지를 비축하기에 안성맞춤인 상입니다.`;
      ovDet = `사주 십신 '${birthInfo.relationWithToday.sipshin}'의 흐름 속에서 무리한 확장보다는 자신이 가진 자산과 계획을 꼼꼼히 점검할 때 안전한 결실이 맺어집니다.`;
      ovClose = '따뜻한 차 한 잔과 함께 마음의 여유를 챙기며 한 걸음씩 나아가 보세요!';
    } else {
      ovOp = `${myeongri.dateText}(${myeongri.dayGanji}), 오늘 ${name}님의 온화하고 편안한 표정은 주변에 따뜻한 조화와 화평을 전하는 상입니다.`;
      ovDet = `사주 십신 '${birthInfo.relationWithToday.sipshin}'의 기운과 맞물려 모나지 않고 유연하게 처세할수록 뜻밖의 귀인과 귀한 인연이 절로 다가옵니다.`;
      ovClose = '편안하고 자연스러운 흐름을 믿고 기분 좋은 하루를 누려보세요!';
    }

    overallReading = `${ovOp} ${ovDet} ${ovClose}`;
  } else {
    const loc = buildLocalizedNarratives({
      lang,
      name,
      genderLabel,
      birthInfo,
      myeongri,
      metrics,
      scanMode,
      archetype,
      rand,
    });
    subtitle = loc.subtitle;
    faceReading = loc.faceReading;
    faceHighlights = loc.faceHighlights;
    overallReading = loc.overallReading;
  }

  // 5. 5대 핵심 운세 생성
  const catTitles = CATEGORY_TITLES_I18N[lang];
  const banks =
    lang === 'ko'
      ? {
          business: BUSINESS_BANK,
          wealth: WEALTH_BANK,
          love: LOVE_BANK,
          study: STUDY_BANK,
          health: HEALTH_BANK,
        }
      : FORTUNE_KNOWLEDGE_I18N[lang];

  const bText = composeCategoryText(banks.business, businessScore, rand);
  const wText = composeCategoryText(banks.wealth, wealthScore, rand);
  const lText = composeCategoryText(banks.love, loveScore, rand);
  const sText = composeCategoryText(banks.study, studyScore, rand);
  const hText = composeCategoryText(banks.health, healthScore, rand);

  const categories: FortuneCategory[] = [
    {
      id: 'business',
      title: catTitles.business,
      score: businessScore,
      summary: bText.summary,
      detail: bText.detail,
    },
    {
      id: 'wealth',
      title: catTitles.wealth,
      score: wealthScore,
      summary: wText.summary,
      detail: wText.detail,
    },
    {
      id: 'love',
      title: catTitles.love,
      score: loveScore,
      summary: lText.summary,
      detail: lText.detail,
    },
    {
      id: 'study',
      title: catTitles.study,
      score: studyScore,
      summary: sText.summary,
      detail: sText.detail,
    },
    {
      id: 'health',
      title: catTitles.health,
      score: healthScore,
      summary: hText.summary,
      detail: hText.detail,
    },
  ];

  // 6. 행운의 팁 선정
  const actionsPool = lang === 'ko' ? LUCKY_ACTIONS_300 : FORTUNE_DATA_I18N[lang].luckyActions;
  const cautionsPool = lang === 'ko' ? LUCKY_CAUTIONS_300 : FORTUNE_DATA_I18N[lang].luckyCautions;
  const colorsPool = lang === 'ko' ? LUCKY_COLORS_POOL : FORTUNE_DATA_I18N[lang].luckyColors;

  const actionIdx = Math.floor(rand() * actionsPool.length);
  const cautionIdx = Math.floor(rand() * cautionsPool.length);
  const colorIdx = Math.floor(rand() * colorsPool.length);

  const luckyColorObj = colorsPool[colorIdx];
  const luckyNum1 = Math.floor(rand() * 9) + 1;
  const luckyNum2 = Math.floor(rand() * 39) + 10;

  return {
    user,
    zodiac: birthInfo.zodiac,
    age: birthInfo.age,
    title,
    subtitle,
    overallScore,
    overallReading,
    faceReading,
    faceHighlights,
    categories,
    lucky: {
      color: luckyColorObj.name,
      colorHex: luckyColorObj.hex,
      number: `${luckyNum1}, ${luckyNum2}`,
      action: actionsPool[actionIdx],
      caution: cautionsPool[cautionIdx],
    },
    promptUsed: buildFortunePrompt(user, metrics, myeongri, scanMode, lang),
    source: 'local-engine',
    myeongri,
    metrics,
    scanMode,
    lang,
  };
}

// Gemini API 연동 (설정된 경우)
export async function generateFortune(
  user: UserProfile,
  metrics: FaceMetrics,
  myeongri: MyeongriDay,
  settings: AppSettings,
  scanMode: 'camera' | 'photo' | 'no-scan' = 'camera',
  lang: LanguageCode = 'ko'
): Promise<FortuneResultData> {
  const prompt = buildFortunePrompt(user, metrics, myeongri, scanMode, lang);
  const birthInfo = getUserBirthInfo(user.birthDate, new Date(), lang);
  const name = user.name.trim() || (lang === 'ko' ? '고객' : 'Guest');
  const genderLabel = localizeGender(user.gender, lang);
  const catTitles = CATEGORY_TITLES_I18N[lang];

  if (settings.engine === 'gemini' && settings.geminiApiKey.trim().length > 10) {
    try {
      const model = settings.geminiModel || 'gemini-2.5-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(settings.geminiApiKey.trim())}`;

      const jsonInstruction = `${prompt}

Respond ONLY in valid JSON matching this exact structure (write all text values in ${GEMINI_LANG_INSTRUCTION[lang]}):
{
  "title": "Headline fortune title for ${name}",
  "subtitle": "${name} (${genderLabel} · ${birthInfo.zodiac}) · ${myeongri.dateText}",
  "overallScore": 88,
  "overallReading": "3-sentence overall daily reading",
  "faceReading": "2-sentence friendly interpretation of facial aura or birth energy",
  "faceHighlights": ["Key highlight 1", "Key highlight 2", "Key highlight 3"],
  "categories": [
    { "id": "business", "title": "${catTitles.business}", "score": 88, "summary": "1-line summary", "detail": "3-sentence advice" },
    { "id": "wealth", "title": "${catTitles.wealth}", "score": 85, "summary": "1-line summary", "detail": "3-sentence advice" },
    { "id": "love", "title": "${catTitles.love}", "score": 90, "summary": "1-line summary", "detail": "3-sentence advice" },
    { "id": "study", "title": "${catTitles.study}", "score": 86, "summary": "1-line summary", "detail": "3-sentence advice" },
    { "id": "health", "title": "${catTitles.health}", "score": 84, "summary": "1-line summary", "detail": "3-sentence advice" }
  ],
  "lucky": {
    "color": "Lucky color name",
    "colorHex": "#10b981",
    "number": "7, 21",
    "action": "Practical positive action today",
    "caution": "Gentle thing to watch out for today"
  }
}`;

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: jsonInstruction }] }],
          generationConfig: {
            temperature: 0.88,
            responseMimeType: 'application/json',
          },
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const cleaned = text.replace(/```json|```/g, '').trim();
          const parsed = JSON.parse(cleaned);
          if (parsed?.overallReading && Array.isArray(parsed?.categories)) {
            const fallback = generateLocalFortune(user, metrics, myeongri, scanMode, lang);
            return {
              user,
              zodiac: birthInfo.zodiac,
              age: birthInfo.age,
              title: String(parsed.title || fallback.title),
              subtitle: String(parsed.subtitle || fallback.subtitle),
              overallScore: clamp(Number(parsed.overallScore) || 85, 60, 99),
              overallReading: String(parsed.overallReading),
              faceReading: String(parsed.faceReading || fallback.faceReading),
              faceHighlights: Array.isArray(parsed.faceHighlights)
                ? parsed.faceHighlights.slice(0, 3).map(String)
                : fallback.faceHighlights,
              categories: parsed.categories.slice(0, 5).map((c: FortuneCategory, idx: number) => ({
                id: c.id || fallback.categories[idx]?.id || 'business',
                title: String(c.title || fallback.categories[idx]?.title || ''),
                score: clamp(Number(c.score) || 80, 55, 99),
                summary: String(c.summary || ''),
                detail: String(c.detail || ''),
              })),
              lucky: {
                color: String(parsed.lucky?.color || fallback.lucky.color),
                colorHex: String(parsed.lucky?.colorHex || '#10b981'),
                number: String(parsed.lucky?.number || '3, 17'),
                action: String(parsed.lucky?.action || fallback.lucky.action),
                caution: String(parsed.lucky?.caution || fallback.lucky.caution),
              },
              promptUsed: prompt,
              source: 'gemini-api',
              myeongri,
              metrics,
              scanMode,
              lang,
            };
          }
        }
      }
    } catch (err) {
      console.warn('Gemini API fallback to local engine:', err);
    }
  }

  return generateLocalFortune(user, metrics, myeongri, scanMode, lang);
}
