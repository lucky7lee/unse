import { FiveElement, LanguageCode, MyeongriDay } from '../types/fortune';
import { ELEMENT_NAME_I18N } from './i18n';

export const HEAVENLY_STEMS = [
  { kr: '갑', colorKr: '푸른', element: '목(木)' as FiveElement, color: '#34d399', yinYang: '양' },
  { kr: '을', colorKr: '연두빛', element: '목(木)' as FiveElement, color: '#34d399', yinYang: '음' },
  { kr: '병', colorKr: '붉은', element: '화(火)' as FiveElement, color: '#f87171', yinYang: '양' },
  { kr: '정', colorKr: '노을빛', element: '화(火)' as FiveElement, color: '#f87171', yinYang: '음' },
  { kr: '무', colorKr: '황금빛', element: '토(土)' as FiveElement, color: '#fbbf24', yinYang: '양' },
  { kr: '기', colorKr: '따스한 흙빛', element: '토(土)' as FiveElement, color: '#fbbf24', yinYang: '음' },
  { kr: '경', colorKr: '하얀', element: '금(金)' as FiveElement, color: '#e2e8f0', yinYang: '양' },
  { kr: '신', colorKr: '은빛', element: '금(金)' as FiveElement, color: '#e2e8f0', yinYang: '음' },
  { kr: '임', colorKr: '깊은 바다빛', element: '수(水)' as FiveElement, color: '#60a5fa', yinYang: '양' },
  { kr: '계', colorKr: '맑은 물빛', element: '수(水)' as FiveElement, color: '#60a5fa', yinYang: '음' },
];

export const EARTHLY_BRANCHES = [
  { kr: '자', animalKr: '쥐', animalIdx: 4, element: '수(水)' as FiveElement },
  { kr: '축', animalKr: '소', animalIdx: 5, element: '토(土)' as FiveElement },
  { kr: '인', animalKr: '호랑이', animalIdx: 6, element: '목(木)' as FiveElement },
  { kr: '묘', animalKr: '토끼', animalIdx: 7, element: '목(木)' as FiveElement },
  { kr: '진', animalKr: '용', animalIdx: 8, element: '토(土)' as FiveElement },
  { kr: '사', animalKr: '뱀', animalIdx: 9, element: '화(火)' as FiveElement },
  { kr: '오', animalKr: '말', animalIdx: 10, element: '화(火)' as FiveElement },
  { kr: '미', animalKr: '양', animalIdx: 11, element: '토(土)' as FiveElement },
  { kr: '신', animalKr: '원숭이', animalIdx: 0, element: '금(金)' as FiveElement },
  { kr: '유', animalKr: '닭', animalIdx: 1, element: '금(金)' as FiveElement },
  { kr: '술', animalKr: '개', animalIdx: 2, element: '토(土)' as FiveElement },
  { kr: '해', animalKr: '돼지', animalIdx: 3, element: '수(水)' as FiveElement },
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
      summary: '봄 새싹이 땅을 뚫고 힘차게 올라오듯 새로운 시도와 아이디어가 잘 풀리는 날입니다.',
    },
    '화(火)': {
      keyword: '열정과 따뜻한 인기',
      summary: '따스한 햇살처럼 환한 기운이 퍼져서 주변 사람들의 시선과 호감을 얻기 좋은 날입니다.',
    },
    '토(土)': {
      keyword: '든든한 안정과 실속',
      summary: '넓은 대지처럼 차분하게 중심을 잡고 실속과 신뢰를 차곡차곡 쌓아가기 좋은 날입니다.',
    },
    '금(金)': {
      keyword: '명쾌한 결단과 수확',
      summary: '군더더기를 깔끔하게 정리하고 분명한 판단으로 확실한 결과를 손에 쥐는 날입니다.',
    },
    '수(水)': {
      keyword: '유연한 지혜와 순리',
      summary: '흐르는 물처럼 막힌 곳을 부드럽게 돌아가며 지혜롭게 실속을 챙기는 날입니다.',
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

// 정통 60갑자를 한자 없이 누구나 바로 이해할 수 있는 친근한 이름으로 표현 (예: 푸른 호랑이의 날)
function formatFriendlyDayPillar(
  stemIdx: number,
  branchIdx: number,
  lang: LanguageCode
): string {
  const stem = HEAVENLY_STEMS[stemIdx];
  const branch = EARTHLY_BRANCHES[branchIdx];
  if (lang === 'ko') {
    return `${stem.colorKr} ${branch.animalKr}의 날`;
  }
  const elem = ELEMENT_NAME_I18N[lang][stem.element];
  const animal = ZODIAC_I18N[lang][branch.animalIdx];
  if (lang === 'en') return `${elem} ${animal}`;
  if (lang === 'es') return `${animal} de ${elem}`;
  if (lang === 'fr') {
    return /^[aeiouyhàâäéèêëîïôöùûüœæ]/i.test(elem)
      ? `${animal} d’${elem}`
      : `${animal} de ${elem}`;
  }
  return `${elem} · ${animal}`;
}

// 정통 절기(24절기 중 12절입일 근사) 기준 월지 인덱스 계산 (0:인월/2월4일 ~ 11:축월/1월6일)
function getSolarMonthOrder(month: number, day: number): number {
  // 절입일 근사: 소한(1/6), 입춘(2/4), 경칩(3/6), 청명(4/5), 입하(5/6), 망종(6/6),
  // 소서(7/7), 입추(8/8), 백로(9/8), 한로(10/8), 입동(11/7), 대설(12/7)
  const cutoffs = [6, 4, 6, 5, 6, 6, 7, 8, 8, 8, 7, 7];
  const mIdx = month - 1; // 0..11
  let solarMonth = day >= cutoffs[mIdx] ? month : month - 1;
  if (solarMonth <= 0) solarMonth = 12;
  // 인월(2월)=0, 묘월(3월)=1, ..., 자월(12월)=10, 축월(1월)=11
  return (solarMonth + 10) % 12;
}

// 입춘(2월 4일) 기준 정통 사주 연주 연도 보정
function getSajuYear(year: number, month: number, day: number): number {
  if (month < 2 || (month === 2 && day < 4)) {
    return year - 1;
  }
  return year;
}

// 정통 60갑자 일주 인덱스 계산 (1900-01-01 = 갑술일, 인덱스 10)
function getDayGanjiIndex(year: number, month: number, day: number): number {
  const refUtc = Date.UTC(1900, 0, 1);
  const targetUtc = Date.UTC(year, month - 1, day);
  const diffDays = Math.floor((targetUtc - refUtc) / 86_400_000);
  return (((10 + diffDays) % 60) + 60) % 60;
}

export function getMyeongriDay(date: Date = new Date(), lang: LanguageCode = 'ko'): MyeongriDay {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const dayIndex = getDayGanjiIndex(year, month, day);
  const dayStemIdx = dayIndex % 10;
  const dayBranchIdx = dayIndex % 12;
  const dayStemObj = HEAVENLY_STEMS[dayStemIdx];
  const dayBranchObj = EARTHLY_BRANCHES[dayBranchIdx];

  const sajuYear = getSajuYear(year, month, day);
  const yearIndex = (((sajuYear - 4) % 60) + 60) % 60;
  const yearStemObj = HEAVENLY_STEMS[yearIndex % 10];
  const yearBranchObj = EARTHLY_BRANCHES[yearIndex % 12];

  const meta = ELEMENT_META_I18N[lang][dayStemObj.element];
  const isoDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  return {
    dateText: formatDateText(date, lang),
    isoDate,
    yearGanji:
      lang === 'ko'
        ? `${yearStemObj.colorKr} ${yearBranchObj.animalKr}의 해`
        : `${ELEMENT_NAME_I18N[lang][yearStemObj.element]} ${ZODIAC_I18N[lang][yearBranchObj.animalIdx]}`,
    dayGanji: formatFriendlyDayPillar(dayStemIdx, dayBranchIdx, lang),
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
  monthElement: FiveElement; // 절기 월주 오행 (타고난 계절 기운)
  supportElement: FiveElement; // 내 일간을 가장 잘 돕는 행운 오행
  hasHeavenlyUnion: boolean; // 정통 천간합 여부
  hasBranchSixHarmony: boolean; // 정통 지지 육합 여부
  hasBranchThreeHarmony: boolean; // 정통 지지 삼합 여부
  hasBranchClash: boolean; // 정통 지지 육충 여부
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

const ORDER_TO_ELEMENT: FiveElement[] = ['목(木)', '화(火)', '토(土)', '금(金)', '수(水)'];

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

// 어려운 한자어 없이, 실제 역술가가 다정하게 풀어주는 일상 표현으로 십신 기운 설명
const SIPSHIN_I18N: Record<LanguageCode, Record<SipshinKey, { name: string; desc: string }>> = {
  ko: {
    bigyeon: {
      name: '함께 돕는 기운',
      desc: '나와 마음이 딱 맞는 든든한 동료가 곁에 서고, 스스로에 대한 믿음이 쑥쑥 자라는 흐름입니다.',
    },
    geopjae: {
      name: '승부욕과 돌파 기운',
      desc: '선의의 경쟁 속에서 숨겨둔 추진력이 깨어나며, 과감하게 판을 내 편으로 돌릴 수 있는 흐름입니다.',
    },
    siksin: {
      name: '복과 아이디어 기운',
      desc: '기분 좋은 먹을 복과 반짝이는 창의력이 함께 들어와 일상이 부드럽고 풍요롭게 풀리는 흐름입니다.',
    },
    sanggwan: {
      name: '재치와 매력 기운',
      desc: '센스 있는 말솜씨와 남다른 순발력이 돋보여 만나는 사람마다 내 편으로 만들기 좋은 흐름입니다.',
    },
    pyeonjae: {
      name: '뜻밖의 재물 기운',
      desc: '기대하지 않았던 곳에서 알짜 기회나 기분 좋은 수익 소식이 시원하게 열리기 쉬운 흐름입니다.',
    },
    jeongjae: {
      name: '차곡차곡 쌓이는 재물 기운',
      desc: '그동안 땀 흘려 쌓아온 정직한 노력의 대가가 든든하고 분명한 실속으로 돌아오는 흐름입니다.',
    },
    pyeongwan: {
      name: '강한 결단과 추진 기운',
      desc: '복잡하게 얽힌 일도 과감한 결단력과 카리스마로 한 번에 깔끔하게 돌파해 내는 흐름입니다.',
    },
    jeonggwan: {
      name: '신뢰와 인정받는 기운',
      desc: '주변 어른이나 상사, 동료들에게 두터운 믿음을 얻어 이름값과 평판이 높아지는 흐름입니다.',
    },
    pyeonin: {
      name: '번뜩이는 직감 기운',
      desc: '남들이 미처 보지 못한 틈새와 해법을 예리한 감각으로 단번에 알아차리게 되는 흐름입니다.',
    },
    jeongin: {
      name: '귀인의 도움과 배움 기운',
      desc: '고마운 분의 따뜻한 응원과 새로운 배움이 찾아와 마음까지 편안하고 든든해지는 흐름입니다.',
    },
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
    대길합: '찰떡궁합의 날',
    상생: '기운이 쑥쑥 자라는 날',
    상극조율: '균형을 맞추는 날',
    충돌주의: '변화와 전환의 날',
    원만평탄: '잔잔하고 평온한 날',
  },
  en: {
    대길합: 'Grand Harmony',
    상생: 'Synergy Flow',
    상극조율: 'Balanced Shift',
    충돌주의: 'Mindful Turning Point',
    원만평탄: 'Smooth Stability',
  },
  es: {
    대길합: 'Gran Armonía',
    상생: 'Sinergia Plena',
    상극조율: 'Ajuste Positivo',
    충돌주의: 'Giro Prudente',
    원만평탄: 'Flujo Sereno',
  },
  fr: {
    대길합: 'Grande Harmonie',
    상생: 'Synergie Vive',
    상극조율: 'Équilibre Actif',
    충돌주의: 'Tournant Réfléchi',
    원만평탄: 'Flux Paisible',
  },
  ru: {
    대길합: 'Великая гармония',
    상생: 'Синергия дня',
    상극조율: 'Гибкий баланс',
    충돌주의: 'Точка перемен',
    원만평탄: 'Ровный поток',
  },
};

// 정통 지지 육합(Six Harmonies) 테이블: 자축(0-1), 인해(2-11), 묘술(3-10), 진유(4-9), 사신(5-8), 오미(6-7)
function isBranchSixHarmony(a: number, b: number): boolean {
  const pairs: [number, number][] = [
    [0, 1],
    [2, 11],
    [3, 10],
    [4, 9],
    [5, 8],
    [6, 7],
  ];
  return pairs.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
}

// 정통 지지 삼합(Three Harmonies) 테이블: 신자진(8-0-4), 해묘미(11-3-7), 인오술(2-6-10), 사유축(5-9-1)
function isBranchThreeHarmony(a: number, b: number): boolean {
  if (a === b) return false;
  const groups = [
    [8, 0, 4],
    [11, 3, 7],
    [2, 6, 10],
    [5, 9, 1],
  ];
  return groups.some((g) => g.includes(a) && g.includes(b));
}

// 정통 천간합(Heavenly Stem Union): 갑기(0-5), 을경(1-6), 병신(2-7), 정임(3-8), 무계(4-9)
function isHeavenlyStemUnion(a: number, b: number): boolean {
  return Math.abs(a - b) === 5;
}

// 정통 지지 육충(Six Clashes): 자오, 축미, 인신, 묘유, 진술, 사해
function isBranchClash(a: number, b: number): boolean {
  return (a + 6) % 12 === b;
}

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
  const parts = birthDateStr.split('-').map(Number);
  if (
    !birthDateStr ||
    parts.length !== 3 ||
    parts.some((n) => !Number.isFinite(n)) ||
    parts[0] < 1900 ||
    parts[1] < 1 ||
    parts[1] > 12 ||
    parts[2] < 1 ||
    parts[2] > 31
  ) {
    const fallbackSipshin = SIPSHIN_I18N[lang].siksin;
    return {
      zodiac: ZODIAC_I18N[lang][7],
      age: 30,
      ageGroup: '30대',
      formatted: '1995-01-01',
      birthYear: 1995,
      birthMonth: 1,
      birthDay: 1,
      dayGanji: formatFriendlyDayPillar(0, 0, lang),
      dayElement: '목(木)',
      monthElement: '목(木)',
      supportElement: '수(水)',
      hasHeavenlyUnion: false,
      hasBranchSixHarmony: false,
      hasBranchThreeHarmony: false,
      hasBranchClash: false,
      relationWithToday: {
        sipshin: fallbackSipshin.name,
        sipshinDesc: fallbackSipshin.desc,
        harmonyType: '상생',
        harmonyLabel: HARMONY_I18N[lang]['상생'],
      },
    };
  }

  const [y, m, d] = parts;

  // 입춘(2/4) 기준 정통 띠 산출
  const sajuBirthYear = getSajuYear(y, m, d);
  const zodiac = ZODIAC_I18N[lang][((sajuBirthYear % 12) + 12) % 12];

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

  // 정통 사주 일주 (출생일 60갑자)
  const birthDayIndex = getDayGanjiIndex(y, m, d);
  const birthDayStemIdx = birthDayIndex % 10;
  const birthDayBranchIdx = birthDayIndex % 12;
  const birthDayStemObj = HEAVENLY_STEMS[birthDayStemIdx];
  const dayGanji = formatFriendlyDayPillar(birthDayStemIdx, birthDayBranchIdx, lang);
  const dayElement = birthDayStemObj.element;

  // 정통 사주 월주 (절기 + 오호둔법)
  const birthYearStemIdx = (((sajuBirthYear - 4) % 10) + 10) % 10;
  const solarMonthOrder = getSolarMonthOrder(m, d); // 0=인월 .. 11=축월
  const monthBranchIdx = (2 + solarMonthOrder) % 12;
  const monthStemStart = ((birthYearStemIdx % 5) * 2 + 2) % 10;
  const monthStemIdx = (monthStemStart + solarMonthOrder) % 10;
  const monthElement = EARTHLY_BRANCHES[monthBranchIdx].element;
  void monthStemIdx;

  // 나를 가장 잘 돕는 용신 근사(인성: 나를 생하는 오행)
  const supportElement = ORDER_TO_ELEMENT[(ELEMENT_ORDER[dayElement] + 4) % 5];

  // 오늘 날짜 일진 인덱스
  const todayDayIndex = getDayGanjiIndex(
    todayDate.getFullYear(),
    todayDate.getMonth() + 1,
    todayDate.getDate()
  );
  const todayStemIdx = todayDayIndex % 10;
  const todayBranchIdx = todayDayIndex % 12;
  const todayStemObj = HEAVENLY_STEMS[todayStemIdx];

  const sipshinInfo = calculateSipshin(
    dayElement,
    birthDayStemIdx,
    todayStemObj.element,
    todayStemIdx,
    lang
  );

  // 정통 천간합 / 지지 육합 / 삼합 / 육충 판별
  const hasHeavenlyUnion = isHeavenlyStemUnion(birthDayStemIdx, todayStemIdx);
  const hasBranchSixHarmony = isBranchSixHarmony(birthDayBranchIdx, todayBranchIdx);
  const hasBranchThreeHarmony = isBranchThreeHarmony(birthDayBranchIdx, todayBranchIdx);
  const hasBranchClash = isBranchClash(birthDayBranchIdx, todayBranchIdx);

  const elemDiff = (ELEMENT_ORDER[todayStemObj.element] - ELEMENT_ORDER[dayElement] + 5) % 5;

  let harmonyType: HarmonyType;
  if (hasHeavenlyUnion || hasBranchSixHarmony || hasBranchThreeHarmony) {
    harmonyType = '대길합';
  } else if (hasBranchClash) {
    harmonyType = '충돌주의';
  } else if (elemDiff === 4 || elemDiff === 1) {
    // 나를 생하거나(인성) 내가 자연스럽게 펼치는(식상) 상생 흐름
    harmonyType = '상생';
  } else if (elemDiff === 0) {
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
    monthElement,
    supportElement,
    hasHeavenlyUnion,
    hasBranchSixHarmony,
    hasBranchThreeHarmony,
    hasBranchClash,
    relationWithToday: {
      sipshin: sipshinInfo.name,
      sipshinDesc: sipshinInfo.desc,
      harmonyType,
      harmonyLabel: HARMONY_I18N[lang][harmonyType],
    },
  };
}
