import {
  AppSettings,
  FaceMetrics,
  FortuneCategory,
  FortuneCategoryId,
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
import { FORTUNE_KNOWLEDGE_I18N, NonKoLang } from './fortuneKnowledgeI18n';
import { LUCKY_COLORS_108 } from './luckyColors';
import {
  ExpressionArchetype,
  FORTUNE_TITLES,
  formatJoinedTitle,
} from './fortuneTitles';
import { FORTUNE_TIPS_POOL, pickTipFromGroups } from './fortuneTipsPool';
import { MASTER_VOICE_I18N } from './masterVoiceI18n';

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

// 결정론적 독립 스트림 생성기 (섹션별 고유 솔트 결합 -> 같은 날은 항상 일관되고, 날짜/표정이 바뀌면 완전히 새로워짐)
function makeSaltedStream(baseSeed: number, salt: string): () => number {
  const mixed = (baseSeed ^ Math.imul(makeHash(salt), 2654435761)) >>> 0;
  return createPRNG(mixed);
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

  return `You are a warm, charismatic, deeply insightful physiognomy and destiny master speaking directly to the user in person.
Write EVERY single field of your JSON response strictly in ${GEMINI_LANG_INSTRUCTION[lang]}.
Do NOT use obscure Hanja characters or archaic jargon; speak naturally like a kind, trusted master in everyday life.

[User Profile]
- Name: ${name} (${gender}, age ${birthInfo.age})
- Birth Date: ${birthInfo.formatted} (Zodiac: ${birthInfo.zodiac}, Birth Day Cycle: ${birthInfo.dayGanji})
- Today: ${myeongri.dateText} (Day Cycle: ${myeongri.dayGanji}, Element: ${elemName})
- Harmony with Today: ${birthInfo.relationWithToday.sipshin} (${birthInfo.relationWithToday.harmonyLabel} — ${birthInfo.relationWithToday.sipshinDesc})

${facePart}

Generate today's overall reading, 5 category readings (business, wealth, love, study, health), and lucky tips in JSON format.`;
}

// 4층 조합 카테고리 텍스트 생성기 (opening x masterNote x situation x advice -> 분야별 수만~십수만 조합)
function composeCategoryText(
  bank: CategoryTextBank,
  masterNotes: string[],
  score: number,
  rand: () => number
): { summary: string; detail: string } {
  const opIdx = Math.floor(rand() * bank.openings.length);
  const noteIdx = Math.floor(rand() * masterNotes.length);
  const sitIdx = Math.floor(rand() * bank.situations.length);
  const advIdx = Math.floor(rand() * bank.advices.length);

  const isHigh = score >= 85;
  const sumList = isHigh ? bank.summariesHigh : bank.summariesNormal;
  const sumIdx = Math.floor(rand() * sumList.length);

  const opening = bank.openings[opIdx];
  const masterNote = masterNotes[noteIdx];
  const situation = bank.situations[sitIdx];
  const advice = bank.advices[advIdx];
  const summary = sumList[sumIdx];

  const detail = `${opening} ${masterNote} ${situation} ${advice}`;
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
  const supportElem = ELEMENT_NAME_I18N[lang][birthInfo.supportElement];
  const faceShape = FACE_SHAPE_I18N[lang][metrics.faceShape];
  const expr = EXPRESSION_I18N[lang][metrics.expression];
  const eyeTilt = EYE_TILT_I18N[lang][metrics.eyeTilt];
  const noseType = NOSE_TYPE_I18N[lang][metrics.noseType];
  const sipshin = birthInfo.relationWithToday.sipshin;
  const sipshinDesc = birthInfo.relationWithToday.sipshinDesc;
  const harmony = birthInfo.relationWithToday.harmonyLabel;

  const voice = MASTER_VOICE_I18N[lang];
  const harmonyNotes = voice.sajuHarmonyNotes[birthInfo.relationWithToday.harmonyType];
  const harmonyIdx = Math.floor(rand() * harmonyNotes.length);
  const harmonySentence = harmonyNotes[harmonyIdx];
  const harmonySentenceAlt = harmonyNotes[(harmonyIdx + 1) % harmonyNotes.length];
  const zoneNotes = voice.faceZoneNotes[metrics.samjeong.dominant];
  const zoneSentence = zoneNotes[Math.floor(rand() * zoneNotes.length)];

  if (lang === 'en') {
    const modeLabel = scanMode === 'no-scan' ? 'Birth Cycle Reading' : 'Live Face & Cycle Reading';
    const subtitle = `${name} (${genderLabel} · ${birthInfo.zodiac}) | ${myeongri.dateText} · ${modeLabel}`;

    if (scanMode === 'no-scan') {
      const openings = [
        `On ${myeongri.dateText}, the ${myeongri.dayGanji} cycle brings vibrant ${elem} energy into your day.`,
        `${myeongri.dateText} unfolds under the ${myeongri.dayGanji} rhythm, illuminating fresh paths with ${elem} energy.`,
        `On ${myeongri.dateText}, the ${myeongri.dayGanji} alignment supports steady progress and clear intuition.`,
      ];
      return {
        subtitle,
        faceReading: `Today ${name}'s birth chart aligns with "${sipshin}" energy. ${sipshinDesc} ${harmonySentenceAlt}`,
        faceHighlights: [
          `Day Harmony · ${birthInfo.dayGanji} & ${myeongri.dayGanji}: ${harmony}`,
          `Elements · ${birthElem} meets ${elem} (Helpful Element: ${supportElem})`,
          `Daily Theme · ${sipshin}: A great day to express your natural strengths`,
        ],
        overallReading: `${openings[Math.floor(rand() * openings.length)]} ${harmonySentence} For ${name}, "${sipshin}" energy shines strongly today—move steadily with warm confidence and enjoy the rewarding moments ahead!`,
      };
    }

    if (archetype === 'joyful') {
      return {
        subtitle,
        faceReading: `Today ${name} shows a radiant, uplifting smile (Smile Index ${metrics.smileScore}%). Lifted corners of the mouth invite both goodwill and prosperity naturally. ${zoneSentence}`,
        faceHighlights: [
          `Expression · Smile ${metrics.smileScore}%: Warm charm attracting allies & rewards`,
          `Eyes · ${eyeTilt}: Clear, trustworthy presence that wins people over`,
          `Balance · ${faceShape} (${metrics.symmetryScore} pts): Harmonious, approachable aura`,
        ],
        overallReading: `On ${myeongri.dateText} · ${myeongri.dayGanji}, ${name}'s bright smile (${metrics.smileScore}%) radiates one of the luckiest facial auras possible. ${harmonySentence} Paired with "${sipshin}" energy, warm encounters and pleasant gains are strongly favored today!`,
      };
    }
    if (archetype === 'focused') {
      return {
        subtitle,
        faceReading: `Today ${name}'s face reflects crisp, poised concentration (Focus ${metrics.tensionScore}%). Clear eyes and steady expression signal sharp analytical focus—ideal for cracking tough tasks or key decisions. ${zoneSentence}`,
        faceHighlights: [
          `Expression · ${expr}: Sharp insight focused straight on your target`,
          `Eyes & Vitality · ${eyeTilt} (${metrics.vitalityScore} pts): Calm, decisive clarity`,
          `Prosperity Zone · ${noseType}: Strong grip on practical outcomes`,
        ],
        overallReading: `On ${myeongri.dateText} · ${myeongri.dayGanji}, ${name}'s clear focus aligns powerfully with today's rhythm. ${harmonySentence} Under "${sipshin}" energy, pushing forward on key tasks delivers standout results—add a gentle tone in talks for a winning day!`,
      };
    }
    if (archetype === 'vital') {
      return {
        subtitle,
        faceReading: `Today ${name}'s expression brims with fresh vitality and lively eyes (Vitality ${metrics.vitalityScore} pts). Your energetic presence clears stagnation and opens bold new paths. ${zoneSentence}`,
        faceHighlights: [
          `Vitality · ${metrics.vitalityScore} pts: Dynamic drive and confident execution`,
          `Face Shape · ${faceShape}: Confident, engaging first impression`,
          `Eyes & Nose · ${eyeTilt} & ${noseType}: Active momentum for achievement`,
        ],
        overallReading: `On ${myeongri.dateText} · ${myeongri.dayGanji}, ${name}'s lively vitality (${metrics.vitalityScore} pts) sparks exciting forward motion. ${harmonySentence} Today's ${elem} energy boosts your ${birthInfo.zodiac} spirit—step out boldly!`,
      };
    }
    if (archetype === 'reflective') {
      return {
        subtitle,
        faceReading: `Today ${name}'s face carries a quiet, thoughtful poise suited for recharging and refining your plans. Careful review and gentle self-care unlock smarter rewards today. ${zoneSentence}`,
        faceHighlights: [
          `Expression · ${expr}: Thoughtful calm and careful awareness`,
          `Mindset · Steady Pacing: Short rests bring bright clarity`,
          `Balance · ${metrics.symmetryScore} pts: Grounded, practical foundation`,
        ],
        overallReading: `On ${myeongri.dateText} · ${myeongri.dayGanji}, ${name}'s calm aura invites you to protect your energy and fine-tune what matters most. ${harmonySentence} Enjoy a warm drink, breathe deeply, and move at your own steady pace!`,
      };
    }
    return {
      subtitle,
      faceReading: `Today ${name} shows a calm, welcoming expression (Smile Index ${metrics.smileScore}%) with balanced symmetry (${metrics.symmetryScore} pts). ${zoneSentence}`,
      faceHighlights: [
        `Expression · ${expr}: Smooth rapport and warm cooperation`,
        `Harmony · ${faceShape}: Trustworthy, approachable presence`,
        `Features · ${eyeTilt} & ${noseType}: Steady stability and practical gains`,
      ],
      overallReading: `On ${myeongri.dateText} · ${myeongri.dayGanji}, ${name}'s serene, warm aura brings peaceful balance wherever you go. ${harmonySentence} Trust today's smooth flow and welcome each kind encounter!`,
    };
  }

  if (lang === 'es') {
    const modeLabel = scanMode === 'no-scan' ? 'Lectura Natal' : 'Rostro y Ciclo del Día';
    const subtitle = `${name} (${genderLabel} · ${birthInfo.zodiac}) | ${myeongri.dateText} · ${modeLabel}`;

    if (scanMode === 'no-scan') {
      const openings = [
        `Este ${myeongri.dateText}, el ciclo ${myeongri.dayGanji} llena tu día de energía de ${elem}.`,
        `Hoy, ${myeongri.dateText}, el ritmo de ${myeongri.dayGanji} abre caminos claros con la fuerza de ${elem}.`,
        `En este ${myeongri.dateText}, la armonía de ${myeongri.dayGanji} favorece pasos firmes e intuición lúcida.`,
      ];
      return {
        subtitle,
        faceReading: `Hoy la carta natal de ${name} resuena con la energía de "${sipshin}". ${sipshinDesc} ${harmonySentenceAlt}`,
        faceHighlights: [
          `Armonía · ${birthInfo.dayGanji} y ${myeongri.dayGanji}: ${harmony}`,
          `Elementos · ${birthElem} con ${elem} (Apoyo: ${supportElem})`,
          `Clave del día · ${sipshin}: Ideal para desplegar tu talento natural`,
        ],
        overallReading: `${openings[Math.floor(rand() * openings.length)]} ${harmonySentence} Para ${name}, hoy brilla "${sipshin}": avanza con calma y alegría para recoger los mejores frutos del día.`,
      };
    }

    if (archetype === 'joyful') {
      return {
        subtitle,
        faceReading: `Hoy ${name} luce una sonrisa radiante y abierta (Sonrisa ${metrics.smileScore}%). Una sonrisa viva atrae afecto, acuerdos fluidos y prosperidad natural. ${zoneSentence}`,
        faceHighlights: [
          `Expresión · Sonrisa ${metrics.smileScore}%: Carisma cálido que atrae aliados y suerte`,
          `Mirada · ${eyeTilt}: Presencia luminosa que inspira confianza`,
          `Equilibrio · ${faceShape} (${metrics.symmetryScore} pts): Armonía cercana y magnética`,
        ],
        overallReading: `Este ${myeongri.dateText} · ${myeongri.dayGanji}, la sonrisa de ${name} (${metrics.smileScore}%) irradia una excelente aura de fortuna. ${harmonySentence} Junto a la energía "${sipshin}", se favorecen encuentros felices y gratas ganancias.`,
      };
    }
    if (archetype === 'focused') {
      return {
        subtitle,
        faceReading: `Hoy el rostro de ${name} refleja una concentración firme y nítida (Enfoque ${metrics.tensionScore}%). Tu mirada decidida es ideal para resolver retos complejos o decisiones clave. ${zoneSentence}`,
        faceHighlights: [
          `Expresión · ${expr}: Enfoque claro directo hacia tus objetivos`,
          `Mirada y Vitalidad · ${eyeTilt} (${metrics.vitalityScore} pts): Criterio firme`,
          `Zona de logro · ${noseType}: Capacidad práctica para asegurar resultados`,
        ],
        overallReading: `Este ${myeongri.dateText} · ${myeongri.dayGanji}, la concentración de ${name} encaja de maravilla con la energía "${sipshin}". ${harmonySentence} Combina tu firmeza con un trato amable y tendrás un día redondo.`,
      };
    }
    if (archetype === 'vital') {
      return {
        subtitle,
        faceReading: `Hoy el rostro de ${name} rebosa vitalidad y chispa (Vitalidad ${metrics.vitalityScore} pts). Esa energía activa despeja dudas y te abre oportunidades emocionantes. ${zoneSentence}`,
        faceHighlights: [
          `Vitalidad · ${metrics.vitalityScore} pts: Empuje dinámico y gran iniciativa`,
          `Rostro · ${faceShape}: Impresión segura y muy atractiva`,
          `Rasgos · ${eyeTilt} y ${noseType}: Impulso activo hacia el éxito`,
        ],
        overallReading: `Este ${myeongri.dateText} · ${myeongri.dayGanji}, la vitalidad de ${name} (${metrics.vitalityScore} pts) enciende un ritmo ganador. ${harmonySentence} ¡Da el primer paso con seguridad!`,
      };
    }
    if (archetype === 'reflective') {
      return {
        subtitle,
        faceReading: `Hoy ${name} muestra una expresión serena y reflexiva, perfecta para ordenar ideas y cuidar tus fuerzas. ${zoneSentence}`,
        faceHighlights: [
          `Expresión · ${expr}: Calma interior y mirada prudente`,
          `Ritmo · Pausa sabia: Breves descansos traen claridad`,
          `Equilibrio · ${metrics.symmetryScore} pts: Base firme y bien cuidada`,
        ],
        overallReading: `Este ${myeongri.dateText} · ${myeongri.dayGanji}, el aura serena de ${name} invita a consolidar tus planes bajo la energía "${sipshin}". ${harmonySentence} Disfruta una pausa cálida y avanza a tu ritmo.`,
      };
    }
    return {
      subtitle,
      faceReading: `Hoy ${name} proyecta una expresión amable y equilibrada (Sonrisa ${metrics.smileScore}%, simetría ${metrics.symmetryScore} pts). ${zoneSentence}`,
      faceHighlights: [
        `Expresión · ${expr}: Trato cordial y excelente sintonía`,
        `Armonía · ${faceShape}: Presencia confiable y serena`,
        `Rasgos · ${eyeTilt} y ${noseType}: Estabilidad y resultados constantes`,
      ],
      overallReading: `Este ${myeongri.dateText} · ${myeongri.dayGanji}, el semblante tranquilo de ${name} armoniza con la energía "${sipshin}". ${harmonySentence} ¡Confía en este ritmo sereno y disfruta tu jornada!`,
    };
  }

  if (lang === 'fr') {
    const modeLabel = scanMode === 'no-scan' ? 'Thème du Jour' : 'Visage & Cycle du Jour';
    const subtitle = `${name} (${genderLabel} · ${birthInfo.zodiac}) | ${myeongri.dateText} · ${modeLabel}`;
    const deName = /^[aeiouyhàâäéèêëîïôöùûüœæ]/i.test(name) ? `d’${name}` : `de ${name}`;
    const deElem = /^[aeiouyhàâäéèêëîïôöùûüœæ]/i.test(elem) ? `d’${elem}` : `de ${elem}`;

    if (scanMode === 'no-scan') {
      const openings = [
        `En ce ${myeongri.dateText}, le cycle ${myeongri.dayGanji} diffuse une belle énergie ${deElem}.`,
        `Aujourd’hui, ${myeongri.dateText}, le souffle ${myeongri.dayGanji} éclaire votre route par l’élément ${elem}.`,
        `Ce ${myeongri.dateText}, l’alignement ${myeongri.dayGanji} soutient vos choix avec calme et clarté.`,
      ];
      return {
        subtitle,
        faceReading: `Aujourd’hui, le thème ${deName} s’accorde avec l’énergie « ${sipshin} ». ${sipshinDesc} ${harmonySentenceAlt}`,
        faceHighlights: [
          `Harmonie · ${birthInfo.dayGanji} & ${myeongri.dayGanji} : ${harmony}`,
          `Éléments · ${birthElem} et ${elem} (Soutien : ${supportElem})`,
          `Thème · ${sipshin} : Moment idéal pour exprimer vos atouts`,
        ],
        overallReading: `${openings[Math.floor(rand() * openings.length)]} ${harmonySentence} Pour ${name}, l’influence « ${sipshin} » brille aujourd’hui : gardez le cœur léger et confiant !`,
      };
    }

    if (archetype === 'joyful') {
      return {
        subtitle,
        faceReading: `Aujourd’hui, ${name} rayonne d’un sourire lumineux (Sourire ${metrics.smileScore}%). Un sourire franc attire naturellement la bienveillance, les alliés et la prospérité. ${zoneSentence}`,
        faceHighlights: [
          `Expression · Sourire ${metrics.smileScore}% : Charme chaleureux porteur de chance`,
          `Regard · ${eyeTilt} : Éclat sincère qui inspire confiance`,
          `Équilibre · ${faceShape} (${metrics.symmetryScore} pts) : Aura harmonieuse et ouverte`,
        ],
        overallReading: `En ce ${myeongri.dateText} · ${myeongri.dayGanji}, le sourire radieux ${deName} (${metrics.smileScore}%) appelle une chance remarquable. ${harmonySentence} Gardez cette belle lumière toute la journée !`,
      };
    }
    if (archetype === 'focused') {
      return {
        subtitle,
        faceReading: `Le visage ${deName} exprime aujourd’hui une concentration nette et solide (Focus ${metrics.tensionScore}%). Ce regard assuré est idéal pour relever un défi ou trancher avec justesse. ${zoneSentence}`,
        faceHighlights: [
          `Expression · ${expr} : Lucidité précise tournée vers vos objectifs`,
          `Regard & Tonus · ${eyeTilt} (${metrics.vitalityScore} pts) : Maîtrise calme`,
          `Prospérité · ${noseType} : Sens concret du résultat`,
        ],
        overallReading: `En ce ${myeongri.dateText} · ${myeongri.dayGanji}, la détermination ${deName} s’accorde parfaitement avec l’énergie « ${sipshin} ». ${harmonySentence} Associez rigueur et douceur dans vos échanges pour briller pleinement !`,
      };
    }
    if (archetype === 'vital') {
      return {
        subtitle,
        faceReading: `Aujourd’hui, ${name} déborde de vitalité et d’éclat (Vitalité ${metrics.vitalityScore} pts). Votre dynamisme lève les blocages et ouvre la voie à de superbes occasions. ${zoneSentence}`,
        faceHighlights: [
          `Vitalité · ${metrics.vitalityScore} pts : Élan vif et belle assurance`,
          `Visage · ${faceShape} : Présence confiante et engageante`,
          `Traits · ${eyeTilt} & ${noseType} : Dynamique porteuse de réussite`,
        ],
        overallReading: `En ce ${myeongri.dateText} · ${myeongri.dayGanji}, la belle vitalité ${deName} (${metrics.vitalityScore} pts) dynamise toute votre journée. ${harmonySentence} Osez avancer avec enthousiasme !`,
      };
    }
    if (archetype === 'reflective') {
      return {
        subtitle,
        faceReading: `Aujourd’hui, ${name} dégage une expression posée et réfléchie, propice au recentrage et à l’organisation. ${zoneSentence}`,
        faceHighlights: [
          `Expression · ${expr} : Calme intérieur et discernement`,
          `Rythme · Mesure : De courtes pauses nourrissent la clarté`,
          `Équilibre · ${metrics.symmetryScore} pts : Socle stable et sûr`,
        ],
        overallReading: `En ce ${myeongri.dateText} · ${myeongri.dayGanji}, l’aura apaisée ${deName} invite à consolider vos acquis sous l’énergie « ${sipshin} ». ${harmonySentence} Accordez-vous une boisson chaude et avancez sereinement !`,
      };
    }
    return {
      subtitle,
      faceReading: `Aujourd’hui, ${name} affiche un visage doux et harmonieux (Sourire ${metrics.smileScore}%, symétrie ${metrics.symmetryScore} pts). ${zoneSentence}`,
      faceHighlights: [
        `Expression · ${expr} : Relations fluides et harmonie`,
        `Équilibre · ${faceShape} : Présence rassurante et sincère`,
        `Traits · ${eyeTilt} & ${noseType} : Stabilité et beaux progrès`,
      ],
      overallReading: `En ce ${myeongri.dateText} · ${myeongri.dayGanji}, la douceur ${deName} s’harmonise avec l’énergie « ${sipshin} ». ${harmonySentence} Savourez ce bel équilibre !`,
    };
  }

  // Russian (ru)
  const modeLabel = scanMode === 'no-scan' ? 'Прогноз по дате' : 'Лицо и цикл дня';
  const subtitle = `${name} (${genderLabel} · ${birthInfo.zodiac}) | ${myeongri.dateText} · ${modeLabel}`;

  if (scanMode === 'no-scan') {
    const openings = [
      `Сегодня, ${myeongri.dateText}, цикл дня «${myeongri.dayGanji}» наполняет время энергией стихии ${elem}.`,
      `${myeongri.dateText} проходит под знаком «${myeongri.dayGanji}», открывая ясные пути через силу стихии ${elem}.`,
      `В этот день, ${myeongri.dateText}, ритм «${myeongri.dayGanji}» поддерживает уверенные шаги и точное чутьё.`,
    ];
    return {
      subtitle,
      faceReading: `Сегодня карта рождения (${name}) созвучна энергии «${sipshin}». ${sipshinDesc} ${harmonySentenceAlt}`,
      faceHighlights: [
        `Гармония · ${birthInfo.dayGanji} и ${myeongri.dayGanji}: ${harmony}`,
        `Стихии · ${birthElem} и ${elem} (Поддержка: ${supportElem})`,
        `Поток дня · ${sipshin}: удачный момент раскрыть свои сильные стороны`,
      ],
      overallReading: `${openings[Math.floor(rand() * openings.length)]} ${harmonySentence} Для вас (${name}) сегодня ярко звучит «${sipshin}» — действуйте спокойно и с улыбкой!`,
    };
  }

  if (archetype === 'joyful') {
    return {
      subtitle,
      faceReading: `Сегодня ваше лицо (${name}) озаряет светлая, открытая улыбка (Улыбка ${metrics.smileScore}%). Приподнятые уголки губ притягивают доброе расположение людей, союзников и достаток. ${zoneSentence}`,
      faceHighlights: [
        `Мимика · Улыбка ${metrics.smileScore}%: тёплое обаяние, притягивающее удачу`,
        `Взгляд · ${eyeTilt}: открытость и доверие с первых секунд`,
        `Баланс · ${faceShape} (${metrics.symmetryScore} б.): гармоничная и светлая аура`,
      ],
      overallReading: `${myeongri.dateText}, в день «${myeongri.dayGanji}», ваша яркая улыбка (${metrics.smileScore}%) создаёт одну из самых счастливых аур дня. ${harmonySentence} В потоке «${sipshin}» особенно благоприятны тёплые встречи и приятные новости!`,
    };
  }
  if (archetype === 'focused') {
    return {
      subtitle,
      faceReading: `Сегодня в чертах вашего лица (${name}) читается чёткая собранность (Концентрация ${metrics.tensionScore}%). Ясный взгляд идеально подходит для сложных задач и ключевых решений. ${zoneSentence}`,
      faceHighlights: [
        `Мимика · ${expr}: точный фокус на главной цели`,
        `Взгляд и тонус · ${eyeTilt} (${metrics.vitalityScore} б.): уверенная решимость`,
        `Зона успеха · ${noseType}: крепкая хватка в практических делах`,
      ],
      overallReading: `${myeongri.dateText}, в день «${myeongri.dayGanji}», ваша собранность идеально совпадает с энергией «${sipshin}». ${harmonySentence} Добавьте к твёрдости мягкий тон в общении — и день сложится блестяще!`,
    };
  }
  if (archetype === 'vital') {
    return {
      subtitle,
      faceReading: `Сегодня ваше лицо (${name}) наполнено живой энергией и бодростью (Живость ${metrics.vitalityScore} б.). Активный настрой легко пробивает застой и открывает свежие возможности. ${zoneSentence}`,
      faceHighlights: [
        `Тонус · ${metrics.vitalityScore} б.: динамичный напор и смелость`,
        `Овал лица · ${faceShape}: уверенное и яркое впечатление`,
        `Черты · ${eyeTilt} и ${noseType}: сильный импульс к достижениям`,
      ],
      overallReading: `${myeongri.dateText}, в день «${myeongri.dayGanji}», ваша яркая энергия (${metrics.vitalityScore} б.) задаёт победный ритм. ${harmonySentence} Смело делайте первый шаг!`,
    };
  }
  if (archetype === 'reflective') {
    return {
      subtitle,
      faceReading: `Сегодня ваше выражение лица (${name}) спокойно и вдумчиво — идеальное состояние для наведения порядка в мыслях и бережного сохранения сил. ${zoneSentence}`,
      faceHighlights: [
        `Мимика · ${expr}: спокойное осмысление и выдержка`,
        `Ритм дня · Бережный шаг: короткий отдых вернёт ясность`,
        `Баланс · ${metrics.symmetryScore} б.: надёжная основа для роста`,
      ],
      overallReading: `${myeongri.dateText}, в день «${myeongri.dayGanji}», ваш тихий и вдумчивый настрой помогает укрепить тылы в потоке «${sipshin}». ${harmonySentence} Порадуйте себя чашкой тёплого чая и идите в комфортном ритме!`,
    };
  }
  return {
    subtitle,
    faceReading: `Сегодня ваше лицо (${name}) излучает мягкое спокойствие и гармонию (Улыбка ${metrics.smileScore}%, баланс ${metrics.symmetryScore} б.). ${zoneSentence}`,
    faceHighlights: [
      `Мимика · ${expr}: лёгкое согласие и доброжелательность`,
      `Гармония · ${faceShape}: спокойное и надёжное впечатление`,
      `Черты · ${eyeTilt} и ${noseType}: устойчивость и верный прогресс`,
    ],
    overallReading: `${myeongri.dateText}, в день «${myeongri.dayGanji}», ваш мягкий и уравновешенный настрой гармонично сочетается с энергией «${sipshin}». ${harmonySentence} Доверьтесь спокойному течению этого дня!`,
  };
}

// 로컬 정밀 운세 생성 엔진 (5개 국어 · 정통 사주팔자 & 관상 · 결정론적 PRNG · 수만~거의 무한 조합)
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

  // 결정론적 기준 시드: 오늘 날짜 + 사용자(이름/성별/생년월일) + 실시간 얼굴 수치
  const dateSeed = makeHash(`DATE_${myeongri.isoDate}_${myeongri.daySeed}`);
  const userSeed = makeHash(`USER_${name}_${gender}_${user.birthDate}`);
  const faceSeed =
    scanMode === 'no-scan'
      ? makeHash('MODE_NOSCAN_SAJU_V2')
      : makeHash(
          `FACE_${metrics.expression}_${metrics.faceShape}_${metrics.samjeong.dominant}_s${metrics.smileScore}_t${metrics.tensionScore}_v${metrics.vitalityScore}_c${metrics.charmScore}_sym${metrics.symmetryScore}`
        );

  const baseSeed = (dateSeed ^ Math.imul(userSeed, 2246822519) ^ Math.imul(faceSeed, 3266489917)) >>> 0;

  // 섹션별 독립 결정론적 난수 스트림 (같은 날/같은 표정이면 항상 일관성 100% 보장)
  const randTitle = makeSaltedStream(baseSeed, 'title');
  const randScoreStream = makeSaltedStream(baseSeed, 'scores');
  const randNarrative = makeSaltedStream(baseSeed, 'narrative');
  const randCat: Record<FortuneCategoryId, () => number> = {
    business: makeSaltedStream(baseSeed, 'cat_business'),
    wealth: makeSaltedStream(baseSeed, 'cat_wealth'),
    love: makeSaltedStream(baseSeed, 'cat_love'),
    study: makeSaltedStream(baseSeed, 'cat_study'),
    health: makeSaltedStream(baseSeed, 'cat_health'),
  };
  const randLucky = makeSaltedStream(baseSeed, 'lucky_tips');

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

  // 1. 타이틀 생성 (100 x 100 = 10,000가지 조합 + 표정 특화 타이틀)
  const titlePool = FORTUNE_TITLES[lang];
  let title: string;
  if (scanMode === 'no-scan') {
    const mod = titlePool.modifiers[Math.floor(randTitle() * titlePool.modifiers.length)];
    const noun = titlePool.nouns[Math.floor(randTitle() * titlePool.nouns.length)];
    title = formatJoinedTitle(lang, mod, noun);
  } else if (randTitle() < 0.35) {
    // 35% 표정 특화 직관 타이틀, 65% 10,000가지 조합 타이틀 -> 매일 다채롭게 변화
    const archList = titlePool.archetypes[archetype];
    title = archList[Math.floor(randTitle() * archList.length)];
  } else {
    const mod = titlePool.modifiers[Math.floor(randTitle() * titlePool.modifiers.length)];
    const noun = titlePool.nouns[Math.floor(randTitle() * titlePool.nouns.length)];
    title = formatJoinedTitle(lang, mod, noun);
  }

  // 2. 점수 산출 (정통 사주 천간합·육합·삼합·육충 보정 + 관상 표정 역학)
  let baseBonus = 0;
  if (birthInfo.relationWithToday.harmonyType === '대길합') baseBonus = 8;
  else if (birthInfo.relationWithToday.harmonyType === '상생') baseBonus = 5;
  else if (birthInfo.relationWithToday.harmonyType === '원만평탄') baseBonus = 3;
  else if (birthInfo.relationWithToday.harmonyType === '충돌주의') baseBonus = -2;

  if (birthInfo.hasHeavenlyUnion) baseBonus += 2;

  const randScore = (base: number, range: number) =>
    clamp(Math.round(base + baseBonus + randScoreStream() * range), 62, 99);

  let businessScore: number;
  let wealthScore: number;
  let loveScore: number;
  let studyScore: number;
  let healthScore: number;

  if (scanMode === 'no-scan') {
    businessScore = randScore(75, 18);
    wealthScore = randScore(74, 19);
    loveScore = randScore(75, 18);
    studyScore = randScore(75, 18);
    healthScore = randScore(74, 17);
  } else if (archetype === 'joyful') {
    loveScore = clamp(Math.round(85 + metrics.smileScore * 0.1 + baseBonus + randScoreStream() * 8), 84, 99);
    wealthScore = clamp(Math.round(82 + metrics.smileScore * 0.08 + baseBonus + randScoreStream() * 8), 81, 98);
    businessScore = clamp(Math.round(78 + metrics.vitalityScore * 0.12 + randScoreStream() * 10), 74, 95);
    healthScore = clamp(Math.round(79 + metrics.vitalityScore * 0.12 + randScoreStream() * 8), 75, 96);
    studyScore = clamp(Math.round(75 + randScoreStream() * 14), 72, 92);
  } else if (archetype === 'focused') {
    studyScore = clamp(Math.round(87 + metrics.tensionScore * 0.1 + baseBonus + randScoreStream() * 7), 86, 99);
    businessScore = clamp(Math.round(84 + metrics.vitalityScore * 0.1 + baseBonus + randScoreStream() * 8), 83, 98);
    wealthScore = clamp(Math.round(78 + randScoreStream() * 12), 75, 93);
    healthScore = clamp(Math.round(72 + (100 - metrics.tensionScore) * 0.12 + randScoreStream() * 10), 70, 89);
    loveScore = clamp(Math.round(71 + randScoreStream() * 12), 68, 86);
  } else if (archetype === 'vital') {
    healthScore = clamp(Math.round(87 + metrics.vitalityScore * 0.08 + baseBonus + randScoreStream() * 7), 87, 99);
    businessScore = clamp(Math.round(84 + metrics.vitalityScore * 0.08 + baseBonus + randScoreStream() * 8), 83, 98);
    studyScore = clamp(Math.round(80 + randScoreStream() * 12), 77, 94);
    wealthScore = clamp(Math.round(79 + randScoreStream() * 11), 76, 93);
    loveScore = clamp(Math.round(78 + randScoreStream() * 12), 75, 93);
  } else if (archetype === 'reflective') {
    studyScore = clamp(Math.round(82 + randScoreStream() * 10), 78, 94);
    wealthScore = clamp(Math.round(77 + randScoreStream() * 11), 74, 91);
    businessScore = clamp(Math.round(75 + randScoreStream() * 12), 72, 90);
    loveScore = clamp(Math.round(74 + randScoreStream() * 12), 70, 88);
    healthScore = clamp(Math.round(72 + randScoreStream() * 10), 68, 85);
  } else {
    businessScore = clamp(Math.round(79 + baseBonus + randScoreStream() * 12), 77, 95);
    wealthScore = clamp(Math.round(79 + baseBonus + randScoreStream() * 12), 77, 95);
    loveScore = clamp(Math.round(81 + baseBonus + randScoreStream() * 11), 79, 96);
    studyScore = clamp(Math.round(79 + baseBonus + randScoreStream() * 11), 77, 94);
    healthScore = clamp(Math.round(79 + baseBonus + randScoreStream() * 11), 77, 94);
  }

  const overallScore = Math.round(
    (businessScore + wealthScore + loveScore + studyScore + healthScore) / 5
  );

  // 3 & 4. 관상가·역술가 말투의 종합 운세 & 얼굴/사주 풀이 (어려운 한자어 완전 배제)
  let subtitle: string;
  let faceReading: string;
  let faceHighlights: string[];
  let overallReading: string;

  const voice = MASTER_VOICE_I18N[lang];

  if (lang === 'ko') {
    const modeLabel =
      scanMode === 'no-scan' ? '사주 기운 분석' : '실시간 관상 & 사주 분석';
    subtitle = `${name}님 (${gender} · ${birthInfo.zodiac}) | ${myeongri.dateText} ${modeLabel}`;

    const elemLabel = ELEMENT_NAME_I18N.ko[myeongri.element];
    const birthElemLabel = ELEMENT_NAME_I18N.ko[birthInfo.dayElement];
    const supportElemLabel = ELEMENT_NAME_I18N.ko[birthInfo.supportElement];
    const harmonyNotes = voice.sajuHarmonyNotes[birthInfo.relationWithToday.harmonyType];
    const harmonyIdx = Math.floor(randNarrative() * harmonyNotes.length);
    const harmonySentence = harmonyNotes[harmonyIdx];
    const harmonySentenceAlt = harmonyNotes[(harmonyIdx + 1) % harmonyNotes.length];
    const zoneNotes = voice.faceZoneNotes[metrics.samjeong.dominant];
    const zoneSentence = zoneNotes[Math.floor(randNarrative() * zoneNotes.length)];

    if (scanMode === 'no-scan') {
      faceReading = `오늘 ${name}님(${gender}, ${birthInfo.zodiac})에게는 '${birthInfo.relationWithToday.sipshin}'이 부드럽게 들어와 있습니다. ${birthInfo.relationWithToday.sipshinDesc} ${harmonySentenceAlt}`;
      faceHighlights = [
        `오늘의 조화 · ${birthInfo.dayGanji}과 ${myeongri.dayGanji}: ${birthInfo.relationWithToday.harmonyLabel}`,
        `오행 궁합 · 타고난 ${birthElemLabel}과 오늘의 ${elemLabel} (도움 기운: ${supportElemLabel})`,
        `오늘의 중심 기운 · ${birthInfo.relationWithToday.sipshin}: 마음을 여유롭게 가질수록 복이 커집니다`,
      ];
    } else if (archetype === 'joyful') {
      faceReading = `오늘 ${name}님의 얼굴을 보니 입꼬리가 환하게 올라간 기분 좋은 미소(미소 지수 ${metrics.smileScore}%)가 돋보이네요. 웃는 입매는 예로부터 사람 복과 재물 복을 함께 담는 그릇이라 불립니다. ${zoneSentence}`;
      faceHighlights = [
        `입매와 미소 · 미소 지수 ${metrics.smileScore}%: 사람과 재물을 절로 끌어당기는 복스러운 인상`,
        `눈매 · ${metrics.eyeTilt}: 보는 이에게 믿음과 편안함을 주는 맑은 눈빛`,
        `얼굴 균형 · ${metrics.faceShape} (${metrics.symmetryScore}점): 조화로운 인덕과 안정감`,
      ];
    } else if (archetype === 'focused') {
      faceReading = `오늘 ${name}님의 얼굴에는 잡념 없이 목표를 바라보는 또렷한 집중력(집중도 ${metrics.tensionScore}%)이 서려 있습니다. 눈빛에 힘이 실려 있어 복잡한 일이나 중요한 결정에서 실속을 꽉 잡기 좋은 상이네요. ${zoneSentence}`;
      faceHighlights = [
        `표정과 집중 · ${metrics.expression} (${metrics.tensionScore}%): 핵심을 단번에 짚어내는 예리한 감각`,
        `눈매와 활력 · ${metrics.eyeTilt} (활력 ${metrics.vitalityScore}점): 흔들림 없는 결단력`,
        `코와 재물 그릇 · ${metrics.noseType}: 기회와 실속을 단단히 지켜내는 기운`,
      ];
    } else if (archetype === 'vital') {
      faceReading = `오늘 ${name}님의 얼굴에는 생기와 활력(눈빛 활력 ${metrics.vitalityScore}점)이 맑게 감돌고 있습니다. 얼굴 전체에 밝은 기운이 살아 있어 막혔던 일에 새 숨을 불어넣기 좋은 당당한 인상이네요. ${zoneSentence}`;
      faceHighlights = [
        `활력 지수 · ${metrics.vitalityScore}점: 시원한 추진력과 활기찬 실행력`,
        `얼굴형 · ${metrics.faceShape}: 자신감과 친화력이 돋보이는 인상`,
        `눈빛과 코 · ${metrics.eyeTilt} · ${metrics.noseType}: 주도적으로 성과를 여는 기운`,
      ];
    } else if (archetype === 'reflective') {
      faceReading = `오늘 ${name}님의 표정은 차분히 생각을 가다듬고 내실을 챙기는 고요한 상태입니다. 무리하게 넓히기보다 지금 가진 소중한 것들을 정돈할 때 더 큰 복이 들어오는 상이에요. ${zoneSentence}`;
      faceHighlights = [
        `표정 상태 · ${metrics.expression}: 차분한 내면 정리와 안정감`,
        `오늘의 리듬 · 잠시 숨 고르기: 따뜻한 휴식이 다음 행운을 부릅니다`,
        `얼굴 균형 · ${metrics.symmetryScore}점: 기본을 탄탄히 지키는 실속의 기운`,
      ];
    } else {
      faceReading = `오늘 ${name}님의 얼굴에는 그늘 없이 온화하고 편안한 기운(미소 지수 ${metrics.smileScore}%)이 감돌고 있습니다. 좌우 균형(${metrics.symmetryScore}점)도 안정적이어서 주변과 부드럽게 어우러지며 일이 술술 풀리는 인상이에요. ${zoneSentence}`;
      faceHighlights = [
        `표정 상태 · ${metrics.expression}: 주변과 편하게 어우러지는 화합의 인상`,
        `얼굴 조화 · ${metrics.faceShape}: 처음 만나는 분에게도 믿음을 주는 인상`,
        `눈빛과 코 · ${metrics.eyeTilt} · ${metrics.noseType}: 차분히 실속을 다지는 하루`,
      ];
    }

    const koClosings = [
      '스스로를 믿고 가벼운 미소와 함께 활기차게 하루를 열어 보세요!',
      '따뜻한 말 한마디와 여유로운 발걸음이 오늘의 행운을 두 배로 키워 줄 것입니다.',
      '서두르지 않고 차분히 중심을 잡으면 생각보다 훨씬 큰 보람이 찾아옵니다.',
      '오늘 건넨 작은 친절과 성실함이 기분 좋은 결실로 꼭 되돌아올 거예요!',
    ];
    const closing = koClosings[Math.floor(randNarrative() * koClosings.length)];

    if (scanMode === 'no-scan') {
      overallReading = `${myeongri.dateText}은 '${myeongri.dayGanji}'로 ${elemLabel}이 활발하게 흐르는 날입니다. ${harmonySentence} ${name}님에게는 '${birthInfo.relationWithToday.sipshin}'이 함께하고 있으니 ${closing}`;
    } else if (archetype === 'joyful') {
      overallReading = `${myeongri.dateText}, '${myeongri.dayGanji}'에 ${name}님 얼굴에 피어난 환한 미소(미소 지수 ${metrics.smileScore}%)는 복을 부르는 최고의 표정입니다. ${harmonySentence} '${birthInfo.relationWithToday.sipshin}'까지 더해져 좋은 사람과 기분 좋은 재물 소식이 가까이 와 있으니 ${closing}`;
    } else if (archetype === 'focused') {
      overallReading = `${myeongri.dateText}, '${myeongri.dayGanji}'에 ${name}님의 또렷한 눈빛과 깊은 집중력이 오늘의 흐름과 아주 잘 맞아떨어집니다. ${harmonySentence} '${birthInfo.relationWithToday.sipshin}'을 살려 미뤄둔 일을 깔끔하게 매듭짓되, 대화할 때는 부드러운 미소를 곁들여 보세요!`;
    } else if (archetype === 'vital') {
      overallReading = `${myeongri.dateText}, '${myeongri.dayGanji}'에 ${name}님의 활기찬 생기와 맑은 눈빛(활력 ${metrics.vitalityScore}점)이 새 기회의 문을 힘차게 열고 있습니다. ${harmonySentence} ${closing}`;
    } else if (archetype === 'reflective') {
      overallReading = `${myeongri.dateText}, '${myeongri.dayGanji}'에 ${name}님의 차분한 인상은 잠시 숨을 고르며 알찬 계획을 다듬기에 딱 좋은 기운입니다. ${harmonySentence} 따뜻한 차 한 잔과 함께 여유를 챙기면 오후로 갈수록 기운이 환하게 트입니다.`;
    } else {
      overallReading = `${myeongri.dateText}, '${myeongri.dayGanji}'에 ${name}님의 온화하고 편안한 표정이 주변에 좋은 기운을 전하고 있습니다. ${harmonySentence} '${birthInfo.relationWithToday.sipshin}'의 흐름을 믿고 ${closing}`;
    }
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
      rand: randNarrative,
    });
    subtitle = loc.subtitle;
    faceReading = loc.faceReading;
    faceHighlights = loc.faceHighlights;
    overallReading = loc.overallReading;
  }

  // 5. 5대 핵심 운세 생성 (4층 조합: opening + masterNote + situation + advice)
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

  const bText = composeCategoryText(banks.business, voice.categoryMasterNotes.business, businessScore, randCat.business);
  const wText = composeCategoryText(banks.wealth, voice.categoryMasterNotes.wealth, wealthScore, randCat.wealth);
  const lText = composeCategoryText(banks.love, voice.categoryMasterNotes.love, loveScore, randCat.love);
  const sText = composeCategoryText(banks.study, voice.categoryMasterNotes.study, studyScore, randCat.study);
  const hText = composeCategoryText(banks.health, voice.categoryMasterNotes.health, healthScore, randCat.health);

  const categories: FortuneCategory[] = [
    { id: 'business', title: catTitles.business, score: businessScore, summary: bText.summary, detail: bText.detail },
    { id: 'wealth', title: catTitles.wealth, score: wealthScore, summary: wText.summary, detail: wText.detail },
    { id: 'love', title: catTitles.love, score: loveScore, summary: lText.summary, detail: lText.detail },
    { id: 'study', title: catTitles.study, score: studyScore, summary: sText.summary, detail: sText.detail },
    { id: 'health', title: catTitles.health, score: healthScore, summary: hText.summary, detail: hText.detail },
  ];

  // 6. 행운의 팁 선정:
  // - 행운 색상: 108종 컬러 풀 (60% 확률로 사주 도움 오행 계열에서, 40%는 전체 108종에서 선정)
  // - 행운 행동: 1,000+ 조합 풀 (한국어는 300 기존 큐레이션 + 1,000 신규 조합 = 1,300+)
  // - 주의사항: 1,000+ 조합 풀 (한국어는 300 기존 큐레이션 + 1,000 신규 조합 = 1,300+)
  const alignedColors = LUCKY_COLORS_108.filter((c) => c.element === birthInfo.supportElement);
  const colorPool = randLucky() < 0.6 && alignedColors.length > 0 ? alignedColors : LUCKY_COLORS_108;
  const luckyColorEntry = colorPool[Math.floor(randLucky() * colorPool.length)];

  const tipsPool = FORTUNE_TIPS_POOL[lang];
  let luckyAction: string;
  let luckyCaution: string;

  if (lang === 'ko' && randLucky() < 0.25) {
    luckyAction = LUCKY_ACTIONS_300[Math.floor(randLucky() * LUCKY_ACTIONS_300.length)];
  } else {
    luckyAction = pickTipFromGroups(tipsPool.actionGroups, randLucky);
  }

  if (lang === 'ko' && randLucky() < 0.25) {
    luckyCaution = LUCKY_CAUTIONS_300[Math.floor(randLucky() * LUCKY_CAUTIONS_300.length)];
  } else {
    luckyCaution = pickTipFromGroups(tipsPool.cautionGroups, randLucky);
  }

  const luckyNum1 = Math.floor(randLucky() * 9) + 1;
  const luckyNum2 = Math.floor(randLucky() * 39) + 10;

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
      color: luckyColorEntry.names[lang],
      colorHex: luckyColorEntry.hex,
      number: `${luckyNum1}, ${luckyNum2}`,
      action: luckyAction,
      caution: luckyCaution,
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

Respond ONLY in valid JSON matching this exact structure (write all text values in ${GEMINI_LANG_INSTRUCTION[lang]}, with ZERO Hanja characters or archaic jargon):
{
  "title": "Headline fortune title for ${name}",
  "subtitle": "${name} (${genderLabel} · ${birthInfo.zodiac}) · ${myeongri.dateText}",
  "overallScore": 88,
  "overallReading": "3-sentence warm overall daily reading as spoken by a trusted master",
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

      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 18000);
      let res: Response;
      try {
        res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ parts: [{ text: jsonInstruction }] }],
            generationConfig: {
              temperature: 0.88,
              responseMimeType: 'application/json',
            },
          }),
        });
      } finally {
        window.clearTimeout(timeoutId);
      }

      if (res.ok) {
        const data = await res.json();
        const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const cleaned = text.replace(/```json|```/g, '').trim();
          const parsed = JSON.parse(cleaned);
          if (parsed?.overallReading && Array.isArray(parsed?.categories)) {
            const fallback = generateLocalFortune(user, metrics, myeongri, scanMode, lang);
            const rawHex = String(parsed.lucky?.colorHex || '');
            const validHex = /^#[0-9a-fA-F]{6}$/.test(rawHex) ? rawHex : fallback.lucky.colorHex;
            const mergedCategories = fallback.categories.map((fb, idx) => {
              const found =
                parsed.categories.find((c: FortuneCategory) => c?.id === fb.id) ||
                parsed.categories[idx];
              if (!found) return fb;
              return {
                id: fb.id,
                title: String(found.title || fb.title),
                score: clamp(Number(found.score) || fb.score, 55, 99),
                summary: String(found.summary || fb.summary),
                detail: String(found.detail || fb.detail),
              };
            });
            return {
              user,
              zodiac: birthInfo.zodiac,
              age: birthInfo.age,
              title: String(parsed.title || fallback.title),
              subtitle: String(parsed.subtitle || fallback.subtitle),
              overallScore: clamp(Number(parsed.overallScore) || fallback.overallScore, 60, 99),
              overallReading: String(parsed.overallReading),
              faceReading: String(parsed.faceReading || fallback.faceReading),
              faceHighlights: Array.isArray(parsed.faceHighlights)
                ? parsed.faceHighlights.slice(0, 3).map(String)
                : fallback.faceHighlights,
              categories: mergedCategories,
              lucky: {
                color: String(parsed.lucky?.color || fallback.lucky.color),
                colorHex: validHex,
                number: String(parsed.lucky?.number || fallback.lucky.number),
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
