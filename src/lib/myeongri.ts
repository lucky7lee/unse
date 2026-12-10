import { FiveElement, LanguageCode, MyeongriDay } from '../types/fortune';
import { ELEMENT_NAME_I18N } from './i18n';

export const HEAVENLY_STEMS = [
  { kr: '갑', hanja: '甲', element: '목(木)' as FiveElement, color: '#34d399', yinYang: '양' },
  { kr: '을', hanja: '乙', element: '목(木)' as FiveElement, color: '#34d399', yinYang: '음' },
  { kr: '병', hanja: '丙', element: '화(火)' as FiveElement, color: '#f87171', yinYang: '양' },
  { kr: '정', hanja: '丁', element: '화(火)' as FiveElement, color: '#f87171', yinYang: '음' },
  { kr: '무', hanja: '戊', element: '토(土)' as FiveElement, color: '#fbbf24', yinYang: '양' },
  { kr: '기', hanja: '己', element: '토(土)' as FiveElement, color: '#fbbf24', yinYang: '음' },
  { kr: '경', hanja: '庚', element: '금(金)' as FiveElement, color: '#e2e8f0', yinYang: '양' },
  { kr: '신', hanja: '辛', element: '금(金)' as FiveElement, color: '#e2e8f0', yinYang: '음' },
  { kr: '임', hanja: '壬', element: '수(水)' as FiveElement, color: '#60a5fa', yinYang: '양' },
  { kr: '계', hanja: '癸', element: '수(水)' as FiveElement, color: '#60a5fa', yinYang: '음' },
];

export const EARTHLY_BRANCHES = [
  { kr: '자', hanja: '子', animalIdx: 4, element: '수(水)' as FiveElement },
  { kr: '축', hanja: '丑', animalIdx: 5, element: '토(土)' as FiveElement },
  { kr: '인', hanja: '寅', animalIdx: 6, element: '목(木)' as FiveElement },
  { kr: '묘', hanja: '卯', animalIdx: 7, element: '목(木)' as FiveElement },
  { kr: '진', hanja: '辰', animalIdx: 8, element: '토(土)' as FiveElement },
  { kr: '사', hanja: '巳', animalIdx: 9, element: '화(火)' as FiveElement },
  { kr: '오', hanja: '午', animalIdx: 10, element: '화(火)' as FiveElement },
  { kr: '미', hanja: '未', animalIdx: 11, element: '토(土)' as FiveElement },
  { kr: '신', hanja: '申', animalIdx: 0, element: '금(金)' as FiveElement },
  { kr: '유', hanja: '酉', animalIdx: 1, element: '금(金)' as FiveElement },
  { kr: '술', hanja: '戌', animalIdx: 2, element: '토(土)' as FiveElement },
  { kr: '해', hanja: '亥', animalIdx: 3, element: '수(水)' as FiveElement },
];

const WEEKDAYS_I18N: Record<LanguageCode, string[]> = {
  ko: ['일', '월', '화', '수', '목', '금', '토'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  es: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
  fr: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
  ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
};

const MONTHS_SHORT: Record<LanguageCode, string[]> = {
  ko: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  ru: ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
};

// year % 12 index: 0=Monkey, 1=Rooster, 2=Dog, 3=Pig, 4=Rat, 5=Ox, 6=Tiger, 7=Rabbit, 8=Dragon, 9=Snake, 10=Horse, 11=Goat
const ZODIAC_I18N: Record<LanguageCode, string[]> = {
  ko: ['원숭이띠', '닭띠', '개띠', '돼지띠', '쥐띠', '소띠', '호랑이띠', '토끼띠', '용띠', '뱀띠', '말띠', '양띠'],
  en: ['Monkey', 'Rooster', 'Dog', 'Pig', 'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat'],
  es: ['Mono', 'Gallo', 'Perro', 'Cerdo', 'Rata', 'Buey', 'Tigre', 'Conejo', 'Dragón', 'Serpiente', 'Caballo', 'Cabra'],
  fr: ['Singe', 'Coq', 'Chien', 'Cochon', 'Rat', 'Bœuf', 'Tigre', 'Lapin', 'Dragon', 'Serpent', 'Cheval', 'Chèvre'],
  ru: ['Обезьяна', 'Петух', 'Собака', 'Свинья', 'Крыса', 'Бык', 'Тигр', 'Кролик', 'Дракон', 'Змея', 'Лошадь', 'Коза'],
};

const ELEMENT_META_I18N: Record<
  LanguageCode,
  Record<FiveElement, { keyword: string; summary: string }>
> = {
  ko: {
    '목(木)': {
      keyword: '새로운 시작과 도약',
      summary: '새싹이 힘차게 땅을 뚫고 솟아오르듯 추진력과 아이디어가 반짝이는 날입니다.',
    },
    '화(火)': {
      keyword: '열정과 활기찬 발산',
      summary: '태양처럼 따뜻한 기운이 주변을 비추며 많은 사람들의 관심과 호감을 얻는 날입니다.',
    },
    '토(土)': {
      keyword: '안정과 듬직한 실속',
      summary: '대지처럼 단단하게 중심을 잡고 실속과 신뢰를 두텁게 다지기 좋은 날입니다.',
    },
    '금(金)': {
      keyword: '명쾌한 결단과 결실',
      summary: '날카롭고 정확한 판단으로 군더더기를 없애고 확실한 결과를 손에 쥐는 날입니다.',
    },
    '수(水)': {
      keyword: '유연한 지혜와 흐름',
      summary: '흐르는 물처럼 유연하게 장애물을 넘어서며 지혜롭게 이득을 챙기는 날입니다.',
    },
  },
  en: {
    '목(木)': {
      keyword: 'Fresh Starts & Growth',
      summary: 'Like a fresh sprout breaking ground, today sparks bold momentum and creative ideas.',
    },
    '화(火)': {
      keyword: 'Passion & Warm Radiance',
      summary: 'Warm, sunlit energy surrounds you today, naturally drawing admiration and goodwill.',
    },
    '토(土)': {
      keyword: 'Stability & Solid Gains',
      summary: 'Grounded and dependable energy helps you build lasting trust and practical rewards.',
    },
    '금(金)': {
      keyword: 'Sharp Clarity & Harvest',
      summary: 'Clear judgment cuts away distractions so you can claim decisive, tangible results.',
    },
    '수(水)': {
      keyword: 'Fluid Wisdom & Flow',
      summary: 'Like flowing water, flexible thinking turns obstacles into effortless advantages.',
    },
  },
  es: {
    '목(木)': {
      keyword: 'Nuevos Comienzos e Impulso',
      summary: 'Como un brote que emerge con fuerza, hoy brillan tus ideas nuevas y tu iniciativa.',
    },
    '화(火)': {
      keyword: 'Pasión y Vitalidad',
      summary: 'Una energía cálida y radiante te rodea, atrayendo simpatía y buenas miradas.',
    },
    '토(土)': {
      keyword: 'Estabilidad y Solidez',
      summary: 'Un día firme para consolidar tu base, ganar confianza y asegurar logros reales.',
    },
    '금(金)': {
      keyword: 'Claridad y Determinación',
      summary: 'Tu criterio agudo elimina lo innecesario y te acerca a resultados concretos.',
    },
    '수(水)': {
      keyword: 'Sabiduría Flexible y Fluidez',
      summary: 'Como el agua en movimiento, tu adaptabilidad convierte retos en oportunidades.',
    },
  },
  fr: {
    '목(木)': {
      keyword: 'Élan et Renouveau',
      summary: 'Tel un bourgeon plein de vie, la journée favorise les idées neuves et l’initiative.',
    },
    '화(火)': {
      keyword: 'Passion et Rayonnement',
      summary: 'Une énergie solaire réchauffe votre entourage et attire naturellement la sympathie.',
    },
    '토(土)': {
      keyword: 'Stabilité et Ancrage',
      summary: 'Une journée solide pour bâtir la confiance et récolter des résultats concrets.',
    },
    '금(金)': {
      keyword: 'Clarté et Décision',
      summary: 'Votre discernement tranche avec précision et mène vers des résultats tangibles.',
    },
    '수(水)': {
      keyword: 'Sagesse Fluide et Intuition',
      summary: 'Comme l’eau qui contourne l’obstacle, votre souplesse crée de belles ouvertures.',
    },
  },
  ru: {
    '목(木)': {
      keyword: 'Новые начинания и рост',
      summary: 'Энергия обновления наполняет день смелыми идеями и сильным импульсом вперёд.',
    },
    '화(火)': {
      keyword: 'Страсть и яркая энергия',
      summary: 'Тёплая солнечная аура притягивает симпатию, внимание и живую поддержку людей.',
    },
    '토(土)': {
      keyword: 'Устойчивость и основательность',
      summary: 'Надёжная энергия земли помогает укрепить доверие и получить реальную выгоду.',
    },
    '금(金)': {
      keyword: 'Чёткие решения и результат',
      summary: 'Ясный ум отсекает всё лишнее и ведёт к точным, ощутимым достижениям.',
    },
    '수(水)': {
      keyword: 'Гибкая мудрость и поток',
      summary: 'Подобно воде, гибкость и интуиция мягко обходят преграды и приносят пользу.',
    },
  },
};

export function formatDateText(date: Date, lang: LanguageCode): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = WEEKDAYS_I18N[lang][date.getDay()];

  if (lang === 'ko') {
    return `${year}년 ${month}월 ${day}일 (${weekday})`;
  }
  const mName = MONTHS_SHORT[lang][month - 1];
  if (lang === 'en') {
    return `${mName} ${day}, ${year} (${weekday})`;
  }
  return `${day} ${mName} ${year} (${weekday})`;
}

function formatDayPillar(
  stemElement: FiveElement,
  branchAnimalIdx: number,
  stemKr: string,
  branchKr: string,
  lang: LanguageCode
): string {
  if (lang === 'ko') {
    return `${stemKr}${branchKr}일`;
  }
  const elem = ELEMENT_NAME_I18N[lang][stemElement];
  const animal = ZODIAC_I18N[lang][branchAnimalIdx];
  if (lang === 'en') return `${elem} ${animal}`;
  if (lang === 'es') return `${animal} de ${elem}`;
  if (lang === 'fr') return `${animal} de ${elem}`;
  return `${elem} · ${animal}`;
}

export function getMyeongriDay(date: Date = new Date(), lang: LanguageCode = 'ko'): MyeongriDay {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  // 1900-01-01 = 갑술일 (60갑자 인덱스 10) 기준
  const refUtc = Date.UTC(1900, 0, 1);
  const targetUtc = Date.UTC(year, date.getMonth(), day);
  const diffDays = Math.floor((targetUtc - refUtc) / 86_400_000);
  const dayIndex = (((10 + diffDays) % 60) + 60) % 60;

  const dayStemObj = HEAVENLY_STEMS[dayIndex % 10];
  const dayBranchObj = EARTHLY_BRANCHES[dayIndex % 12];

  const yearIndex = (((year - 4) % 60) + 60) % 60;
  const yearStemObj = HEAVENLY_STEMS[yearIndex % 10];
  const yearBranchObj = EARTHLY_BRANCHES[yearIndex % 12];

  const meta = ELEMENT_META_I18N[lang][dayStemObj.element];
  const isoDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  return {
    dateText: formatDateText(date, lang),
    isoDate,
    yearGanji:
      lang === 'ko'
        ? `${yearStemObj.kr}${yearBranchObj.kr}년`
        : `${ELEMENT_NAME_I18N[lang][yearStemObj.element]} ${ZODIAC_I18N[lang][yearBranchObj.animalIdx]}`,
    dayGanji: formatDayPillar(
      dayStemObj.element,
      dayBranchObj.animalIdx,
      dayStemObj.kr,
      dayBranchObj.kr,
      lang
    ),
    dayStem: dayStemObj.kr,
    dayBranch: dayBranchObj.kr,
    element: dayStemObj.element,
    elementColor: dayStemObj.color,
    elementKeyword: meta.keyword,
    energySummary: meta.summary,
    daySeed: year * 10000 + month * 100 + day,
  };
}

export type AgeGroup = '10대' | '20대' | '30대' | '40대' | '50대' | '60대이상';
export type HarmonyType = '대길합' | '상생' | '상극조율' | '충돌주의' | '원만평탄';

export interface UserBirthInfo {
  zodiac: string;
  age: number;
  ageGroup: AgeGroup;
  formatted: string;
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  dayGanji: string;
  dayElement: FiveElement;
  relationWithToday: {
    sipshin: string;
    sipshinDesc: string;
    harmonyType: HarmonyType;
    harmonyLabel: string;
  };
}

// 오행 인덱스: 0:목, 1:화, 2:토, 3:금, 4:수
const ELEMENT_ORDER: Record<FiveElement, number> = {
  '목(木)': 0,
  '화(火)': 1,
  '토(土)': 2,
  '금(金)': 3,
  '수(水)': 4,
};

type SipshinKey =
  | 'bigyeon'
  | 'geopjae'
  | 'siksin'
  | 'sanggwan'
  | 'pyeonjae'
  | 'jeongjae'
  | 'pyeongwan'
  | 'jeonggwan'
  | 'pyeonin'
  | 'jeongin';

const SIPSHIN_I18N: Record<LanguageCode, Record<SipshinKey, { name: string; desc: string }>> = {
  ko: {
    bigyeon: { name: '비견(比肩)', desc: '나와 뜻을 함께하는 든든한 동료와 강력한 자신감이 솟는 기운' },
    geopjae: { name: '겁재(劫財)', desc: '치열한 경쟁 속에서 남다른 승부욕과 추진력으로 판을 뒤집는 기운' },
    siksin: { name: '식신(食神)', desc: '창의적인 아이디어와 풍성한 식복, 즐거운 일들이 자연스럽게 풀리는 기운' },
    sanggwan: { name: '상관(傷官)', desc: '톡톡 튀는 순발력과 매력적인 말솜씨로 주변을 사로잡는 기운' },
    pyeonjae: { name: '편재(偏財)', desc: '뜻밖의 쏠쏠한 기회와 알짜 수익이 시원하게 열리는 재물 기운' },
    jeongjae: { name: '정재(正財)', desc: '차곡차곡 실속이 쌓이고 정직한 노력의 대가가 분명하게 돌아오는 재물 기운' },
    pyeongwan: { name: '편관(偏官)', desc: '과감한 결단력과 카리스마로 복잡한 난제를 한 방에 돌파하는 기운' },
    jeonggwan: { name: '정관(正官)', desc: '윗사람과 동료들에게 두터운 신뢰를 얻고 명예와 인정을 받는 기운' },
    pyeonin: { name: '편인(偏印)', desc: '예리한 직관과 남다른 안목으로 숨겨진 해법을 기막히게 찾아내는 기운' },
    jeongin: { name: '정인(正印)', desc: '귀인의 따뜻한 도움과 배움, 편안한 마음의 안식을 얻는 기운' },
  },
  en: {
    bigyeon: { name: 'Kindred Drive', desc: 'Strong self-confidence and supportive allies who share your wavelength.' },
    geopjae: { name: 'Bold Rivalry', desc: 'Fierce determination and competitive drive that turns challenges into victories.' },
    siksin: { name: 'Abundant Muse', desc: 'Creative inspiration, joyful moments, and smooth, abundant flow.' },
    sanggwan: { name: 'Spark of Wit', desc: 'Quick wit and magnetic expression that win attention effortlessly.' },
    pyeonjae: { name: 'Windfall Fortune', desc: 'Unexpected opportunities and lively financial openings coming your way.' },
    jeongjae: { name: 'Steady Harvest', desc: 'Consistent effort pays off clearly with reliable, tangible rewards.' },
    pyeongwan: { name: 'Decisive Power', desc: 'Bold leadership and charisma that cut straight through tough obstacles.' },
    jeonggwan: { name: 'Honor & Trust', desc: 'Deep respect, recognition, and well-earned trust from peers and leaders.' },
    pyeonin: { name: 'Sharp Intuition', desc: 'Keen insight that uncovers clever, unconventional solutions.' },
    jeongin: { name: 'Mentor Grace', desc: 'Warm guidance, learning breakthroughs, and calm inner peace.' },
  },
  es: {
    bigyeon: { name: 'Impulso Afín', desc: 'Firme confianza en ti y aliados que comparten tu misma visión.' },
    geopjae: { name: 'Espíritu Competitivo', desc: 'Audacia y empuje para destacar y girar la balanza a tu favor.' },
    siksin: { name: 'Musa de Abundancia', desc: 'Ideas creativas, momentos gratos y prosperidad que fluye con naturalidad.' },
    sanggwan: { name: 'Chispa Creativa', desc: 'Ingenio ágil y elocuencia magnética que cautivan a quienes te rodean.' },
    pyeonjae: { name: 'Suerte Inesperada', desc: 'Oportunidades sorprendentes y ganancias dinámicas que se abren hoy.' },
    jeongjae: { name: 'Cosecha Firme', desc: 'Tu constancia rinde frutos claros y estabilidad financiera sólida.' },
    pyeongwan: { name: 'Fuerza Decisiva', desc: 'Carisma y determinación para superar de un golpe retos complejos.' },
    jeonggwan: { name: 'Honor y Confianza', desc: 'Reconocimiento merecido y confianza sólida de colegas y superiores.' },
    pyeonin: { name: 'Intuición Aguda', desc: 'Perspicacia especial para descubrir soluciones ocultas con rapidez.' },
    jeongin: { name: 'Gracia y Apoyo', desc: 'Ayuda cálida de mentores, aprendizaje valioso y paz interior.' },
  },
  fr: {
    bigyeon: { name: 'Élan Solidaire', desc: 'Confiance affirmée et alliés précieux partageant votre vision.' },
    geopjae: { name: 'Audace Conquérante', desc: 'Détermination vive qui transforme chaque défi en victoire.' },
    siksin: { name: 'Souffle d’Abondance', desc: 'Créativité inspirée, plaisirs simples et réussite toute en douceur.' },
    sanggwan: { name: 'Éclat d’Esprit', desc: 'Vivacité d’esprit et charme expressif qui captivent l’entourage.' },
    pyeonjae: { name: 'Opportunité Vive', desc: 'Ouvertures inattendues et belles occasions financières en perspective.' },
    jeongjae: { name: 'Récolte Sûre', desc: 'Vos efforts réguliers portent des fruits tangibles et durables.' },
    pyeongwan: { name: 'Force Décisive', desc: 'Charisme et audace capables de franchir les obstacles complexes.' },
    jeonggwan: { name: 'Estime & Prestige', desc: 'Confiance solide et belle reconnaissance de vos pairs et supérieurs.' },
    pyeonin: { name: 'Intuition Vive', desc: 'Regard perspicace révélant des solutions originales et efficaces.' },
    jeongin: { name: 'Soutien Bienveillant', desc: 'Aide précieuse, apprentissages enrichissants et sérénité intérieure.' },
  },
  ru: {
    bigyeon: { name: 'Сила единомышленников', desc: 'Уверенность в себе и надёжная поддержка людей на одной волне с вами.' },
    geopjae: { name: 'Азарт прорыва', desc: 'Смелость и напор, помогающие переломить сложную ситуацию в свою пользу.' },
    siksin: { name: 'Поток изобилия', desc: 'Творческое вдохновение, приятные события и лёгкое течение дел.' },
    sanggwan: { name: 'Искра остроумия', desc: 'Яркая харизма и находчивость, мгновенно привлекающие симпатию.' },
    pyeonjae: { name: 'Удачный шанс', desc: 'Неожиданные выгодные возможности и приятные финансовые открытия.' },
    jeongjae: { name: 'Надёжный урожай', desc: 'Честный труд приносит ясные, ощутимые и стабильные плоды.' },
    pyeongwan: { name: 'Воля лидера', desc: 'Решительность и внутренняя сила для быстрого решения трудных задач.' },
    jeonggwan: { name: 'Признание и честь', desc: 'Глубокое доверие, уважение коллег и заслуженное признание.' },
    pyeonin: { name: 'Острая интуиция', desc: 'Тонкое чутьё, помогающее найти нестандартный и верный выход.' },
    jeongin: { name: 'Мудрая поддержка', desc: 'Тёплая помощь наставников, полезные знания и душевный покой.' },
  },
};

const HARMONY_I18N: Record<LanguageCode, Record<HarmonyType, string>> = {
  ko: {
    대길합: '대길합',
    상생: '상생',
    상극조율: '상극조율',
    충돌주의: '충돌주의',
    원만평탄: '원만평탄',
  },
  en: {
    대길합: 'Grand Harmony',
    상생: 'Synergy Flow',
    상극조율: 'Balanced Shift',
    충돌주의: 'Mindful Balance',
    원만평탄: 'Smooth Stability',
  },
  es: {
    대길합: 'Gran Armonía',
    상생: 'Sinergia Plena',
    상극조율: 'Ajuste Positivo',
    충돌주의: 'Calma Prudente',
    원만평탄: 'Flujo Sereno',
  },
  fr: {
    대길합: 'Grande Harmonie',
    상생: 'Synergie Vive',
    상극조율: 'Équilibre Actif',
    충돌주의: 'Prudence Sereine',
    원만평탄: 'Flux Paisible',
  },
  ru: {
    대길합: 'Великая гармония',
    상생: 'Синергия дня',
    상극조율: 'Гибкий баланс',
    충돌주의: 'Осмотрительность',
    원만평탄: 'Ровный поток',
  },
};

function calculateSipshin(
  myElement: FiveElement,
  myStemIdx: number,
  todayElement: FiveElement,
  todayStemIdx: number,
  lang: LanguageCode
): { name: string; desc: string } {
  const me = ELEMENT_ORDER[myElement];
  const target = ELEMENT_ORDER[todayElement];
  const sameYinYang = myStemIdx % 2 === todayStemIdx % 2;
  const diff = (target - me + 5) % 5;

  let key: SipshinKey;
  if (diff === 0) key = sameYinYang ? 'bigyeon' : 'geopjae';
  else if (diff === 1) key = sameYinYang ? 'siksin' : 'sanggwan';
  else if (diff === 2) key = sameYinYang ? 'pyeonjae' : 'jeongjae';
  else if (diff === 3) key = sameYinYang ? 'pyeongwan' : 'jeonggwan';
  else key = sameYinYang ? 'pyeonin' : 'jeongin';

  return SIPSHIN_I18N[lang][key];
}

export function getUserBirthInfo(
  birthDateStr: string,
  todayDate: Date = new Date(),
  lang: LanguageCode = 'ko'
): UserBirthInfo {
  if (!birthDateStr) {
    const fallbackSipshin = SIPSHIN_I18N[lang].siksin;
    return {
      zodiac: ZODIAC_I18N[lang][7],
      age: 30,
      ageGroup: '30대',
      formatted: birthDateStr || '1995-01-01',
      birthYear: 1995,
      birthMonth: 1,
      birthDay: 1,
      dayGanji: formatDayPillar('목(木)', 4, '갑', '자', lang),
      dayElement: '목(木)',
      relationWithToday: {
        sipshin: fallbackSipshin.name,
        sipshinDesc: fallbackSipshin.desc,
        harmonyType: '상생',
        harmonyLabel: HARMONY_I18N[lang]['상생'],
      },
    };
  }

  const parts = birthDateStr.split('-').map(Number);
  const [y, m, d] = parts;
  const zodiac = ZODIAC_I18N[lang][((y % 12) + 12) % 12];

  let age = todayDate.getFullYear() - y;
  const mDiff = todayDate.getMonth() + 1 - m;
  if (mDiff < 0 || (mDiff === 0 && todayDate.getDate() < d)) {
    age--;
  }
  age = Math.max(0, age);

  let ageGroup: AgeGroup = '30대';
  if (age < 20) ageGroup = '10대';
  else if (age < 30) ageGroup = '20대';
  else if (age < 40) ageGroup = '30대';
  else if (age < 50) ageGroup = '40대';
  else if (age < 60) ageGroup = '50대';
  else ageGroup = '60대이상';

  const refUtc = Date.UTC(1900, 0, 1);
  const targetUtc = Date.UTC(y, m - 1, d);
  const diffDays = Math.floor((targetUtc - refUtc) / 86_400_000);
  const birthDayIndex = (((10 + diffDays) % 60) + 60) % 60;

  const birthDayStemObj = HEAVENLY_STEMS[birthDayIndex % 10];
  const birthDayBranchObj = EARTHLY_BRANCHES[birthDayIndex % 12];
  const dayGanji = formatDayPillar(
    birthDayStemObj.element,
    birthDayBranchObj.animalIdx,
    birthDayStemObj.kr,
    birthDayBranchObj.kr,
    lang
  );
  const dayElement = birthDayStemObj.element;

  const todayTargetUtc = Date.UTC(
    todayDate.getFullYear(),
    todayDate.getMonth(),
    todayDate.getDate()
  );
  const todayDiffDays = Math.floor((todayTargetUtc - refUtc) / 86_400_000);
  const todayDayIndex = (((10 + todayDiffDays) % 60) + 60) % 60;
  const todayStemObj = HEAVENLY_STEMS[todayDayIndex % 10];

  const sipshinInfo = calculateSipshin(
    dayElement,
    birthDayIndex % 10,
    todayStemObj.element,
    todayDayIndex % 10,
    lang
  );

  let harmonyType: HarmonyType = '상생';
  const diffBranch = Math.abs((birthDayIndex % 12) - (todayDayIndex % 12));
  if (diffBranch === 6) {
    harmonyType = '충돌주의';
  } else if (diffBranch === 4 || diffBranch === 8) {
    harmonyType = '대길합';
  } else if (diffBranch === 1 || diffBranch === 2) {
    harmonyType = '원만평탄';
  } else {
    harmonyType = '상극조율';
  }

  const formatted =
    lang === 'ko'
      ? `${y}년 ${m}월 ${d}일생`
      : `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  return {
    zodiac,
    age,
    ageGroup,
    formatted,
    birthYear: y,
    birthMonth: m,
    birthDay: d,
    dayGanji,
    dayElement,
    relationWithToday: {
      sipshin: sipshinInfo.name,
      sipshinDesc: sipshinInfo.desc,
      harmonyType,
      harmonyLabel: HARMONY_I18N[lang][harmonyType],
    },
  };
}
