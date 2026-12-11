import { FiveElement, LanguageCode } from '../types/fortune';

export type WesternSignKey =
  | 'capricorn'
  | 'aquarius'
  | 'pisces'
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius';

export type WesternElementKey = 'fire' | 'earth' | 'air' | 'water';

interface WesternSignMeta {
  key: WesternSignKey;
  symbol: string;
  element: WesternElementKey;
  compatibleSigns: [WesternSignKey, WesternSignKey];
  names: Record<LanguageCode, string>;
  dateRanges: Record<LanguageCode, string>;
  rulers: Record<LanguageCode, string>;
}

const WESTERN_SIGNS: WesternSignMeta[] = [
  {
    key: 'capricorn',
    symbol: '♑',
    element: 'earth',
    compatibleSigns: ['taurus', 'virgo'],
    names: { ko: '염소자리', en: 'Capricorn', es: 'Capricornio', fr: 'Capricorne', ru: 'Козерог' },
    dateRanges: { ko: '12.22 ~ 1.19', en: 'Dec 22 – Jan 19', es: '22 dic – 19 ene', fr: '22 déc. – 19 janv.', ru: '22 дек – 19 янв' },
    rulers: { ko: '토성', en: 'Saturn', es: 'Saturno', fr: 'Saturne', ru: 'Сатурн' },
  },
  {
    key: 'aquarius',
    symbol: '♒',
    element: 'air',
    compatibleSigns: ['gemini', 'libra'],
    names: { ko: '물병자리', en: 'Aquarius', es: 'Acuario', fr: 'Verseau', ru: 'Водолей' },
    dateRanges: { ko: '1.20 ~ 2.18', en: 'Jan 20 – Feb 18', es: '20 ene – 18 feb', fr: '20 janv. – 18 févr.', ru: '20 янв – 18 фев' },
    rulers: { ko: '천왕성', en: 'Uranus', es: 'Urano', fr: 'Uranus', ru: 'Уран' },
  },
  {
    key: 'pisces',
    symbol: '♓',
    element: 'water',
    compatibleSigns: ['cancer', 'scorpio'],
    names: { ko: '물고기자리', en: 'Pisces', es: 'Piscis', fr: 'Poissons', ru: 'Рыбы' },
    dateRanges: { ko: '2.19 ~ 3.20', en: 'Feb 19 – Mar 20', es: '19 feb – 20 mar', fr: '19 févr. – 20 mars', ru: '19 фев – 20 мар' },
    rulers: { ko: '해왕성', en: 'Neptune', es: 'Neptuno', fr: 'Neptune', ru: 'Нептун' },
  },
  {
    key: 'aries',
    symbol: '♈',
    element: 'fire',
    compatibleSigns: ['leo', 'sagittarius'],
    names: { ko: '양자리', en: 'Aries', es: 'Aries', fr: 'Bélier', ru: 'Овен' },
    dateRanges: { ko: '3.21 ~ 4.19', en: 'Mar 21 – Apr 19', es: '21 mar – 19 abr', fr: '21 mars – 19 avr.', ru: '21 мар – 19 апр' },
    rulers: { ko: '화성', en: 'Mars', es: 'Marte', fr: 'Mars', ru: 'Марс' },
  },
  {
    key: 'taurus',
    symbol: '♉',
    element: 'earth',
    compatibleSigns: ['virgo', 'capricorn'],
    names: { ko: '황소자리', en: 'Taurus', es: 'Tauro', fr: 'Taureau', ru: 'Телец' },
    dateRanges: { ko: '4.20 ~ 5.20', en: 'Apr 20 – May 20', es: '20 abr – 20 may', fr: '20 avr. – 20 mai', ru: '20 апр – 20 май' },
    rulers: { ko: '금성', en: 'Venus', es: 'Venus', fr: 'Vénus', ru: 'Венера' },
  },
  {
    key: 'gemini',
    symbol: '♊',
    element: 'air',
    compatibleSigns: ['libra', 'aquarius'],
    names: { ko: '쌍둥이자리', en: 'Gemini', es: 'Géminis', fr: 'Gémeaux', ru: 'Близнецы' },
    dateRanges: { ko: '5.21 ~ 6.21', en: 'May 21 – Jun 21', es: '21 may – 21 jun', fr: '21 mai – 21 juin', ru: '21 май – 21 июн' },
    rulers: { ko: '수성', en: 'Mercury', es: 'Mercurio', fr: 'Mercure', ru: 'Меркурий' },
  },
  {
    key: 'cancer',
    symbol: '♋',
    element: 'water',
    compatibleSigns: ['scorpio', 'pisces'],
    names: { ko: '게자리', en: 'Cancer', es: 'Cáncer', fr: 'Cancer', ru: 'Рак' },
    dateRanges: { ko: '6.22 ~ 7.22', en: 'Jun 22 – Jul 22', es: '22 jun – 22 jul', fr: '22 juin – 22 juil.', ru: '22 июн – 22 июл' },
    rulers: { ko: '달', en: 'Moon', es: 'Luna', fr: 'Lune', ru: 'Луна' },
  },
  {
    key: 'leo',
    symbol: '♌',
    element: 'fire',
    compatibleSigns: ['aries', 'sagittarius'],
    names: { ko: '사자자리', en: 'Leo', es: 'Leo', fr: 'Lion', ru: 'Лев' },
    dateRanges: { ko: '7.23 ~ 8.22', en: 'Jul 23 – Aug 22', es: '23 jul – 22 ago', fr: '23 juil. – 22 août', ru: '23 июл – 22 авг' },
    rulers: { ko: '태양', en: 'Sun', es: 'Sol', fr: 'Soleil', ru: 'Солнце' },
  },
  {
    key: 'virgo',
    symbol: '♍',
    element: 'earth',
    compatibleSigns: ['taurus', 'capricorn'],
    names: { ko: '처녀자리', en: 'Virgo', es: 'Virgo', fr: 'Vierge', ru: 'Дева' },
    dateRanges: { ko: '8.23 ~ 9.22', en: 'Aug 23 – Sep 22', es: '23 ago – 22 sep', fr: '23 août – 22 sept.', ru: '23 авг – 22 сен' },
    rulers: { ko: '수성', en: 'Mercury', es: 'Mercurio', fr: 'Mercure', ru: 'Меркурий' },
  },
  {
    key: 'libra',
    symbol: '♎',
    element: 'air',
    compatibleSigns: ['gemini', 'aquarius'],
    names: { ko: '천칭자리', en: 'Libra', es: 'Libra', fr: 'Balance', ru: 'Весы' },
    dateRanges: { ko: '9.23 ~ 10.22', en: 'Sep 23 – Oct 22', es: '23 sep – 22 oct', fr: '23 sept. – 22 oct.', ru: '23 сен – 22 окт' },
    rulers: { ko: '금성', en: 'Venus', es: 'Venus', fr: 'Vénus', ru: 'Венера' },
  },
  {
    key: 'scorpio',
    symbol: '♏',
    element: 'water',
    compatibleSigns: ['cancer', 'pisces'],
    names: { ko: '전갈자리', en: 'Scorpio', es: 'Escorpio', fr: 'Scorpion', ru: 'Скорпион' },
    dateRanges: { ko: '10.23 ~ 11.21', en: 'Oct 23 – Nov 21', es: '23 oct – 21 nov', fr: '23 oct. – 21 nov.', ru: '23 окт – 21 ноя' },
    rulers: { ko: '명왕성', en: 'Pluto', es: 'Plutón', fr: 'Pluton', ru: 'Плутон' },
  },
  {
    key: 'sagittarius',
    symbol: '♐',
    element: 'fire',
    compatibleSigns: ['aries', 'leo'],
    names: { ko: '사수자리', en: 'Sagittarius', es: 'Sagitario', fr: 'Sagittaire', ru: 'Стрелец' },
    dateRanges: { ko: '11.22 ~ 12.21', en: 'Nov 22 – Dec 21', es: '22 nov – 21 dic', fr: '22 nov. – 21 déc.', ru: '22 ноя – 21 дек' },
    rulers: { ko: '목성', en: 'Jupiter', es: 'Júpiter', fr: 'Jupiter', ru: 'Юпитер' },
  },
];

const WESTERN_ELEMENT_I18N: Record<LanguageCode, Record<WesternElementKey, string>> = {
  ko: { fire: '불의 별자리', earth: '대지의 별자리', air: '바람의 별자리', water: '물의 별자리' },
  en: { fire: 'Fire Sign', earth: 'Earth Sign', air: 'Air Sign', water: 'Water Sign' },
  es: { fire: 'Signo de Fuego', earth: 'Signo de Tierra', air: 'Signo de Aire', water: 'Signo de Agua' },
  fr: { fire: 'Signe de Feu', earth: 'Signe de Terre', air: 'Signe d’Air', water: 'Signe d’Eau' },
  ru: { fire: 'Знак Огня', earth: 'Знак Земли', air: 'Знак Воздуха', water: 'Знак Воды' },
};

// 요일별 정통 점성술 지배 행성 (일=태양, 월=달, 화=화성, 수=수성, 목=목성, 금=금성, 토=토성)
const DAY_PLANETS: Record<LanguageCode, string[]> = {
  ko: ['태양의 날', '달의 날', '화성의 날', '수성의 날', '목성의 날', '금성의 날', '토성의 날'],
  en: ['Sun Day', 'Moon Day', 'Mars Day', 'Mercury Day', 'Jupiter Day', 'Venus Day', 'Saturn Day'],
  es: ['Día del Sol', 'Día de la Luna', 'Día de Marte', 'Día de Mercurio', 'Día de Júpiter', 'Día de Venus', 'Día de Saturno'],
  fr: ['Jour du Soleil', 'Jour de la Lune', 'Jour de Mars', 'Jour de Mercure', 'Jour de Jupiter', 'Jour de Vénus', 'Jour de Saturne'],
  ru: ['День Солнца', 'День Луны', 'День Марса', 'День Меркурия', 'День Юпитера', 'День Венеры', 'День Сатурна'],
};

// 실제 삭망월(29.53058867일) 주기 기반 달의 위상 근사 (2000-01-06 18:14 UTC 신월 기준)
const LUNAR_PHASES: Record<LanguageCode, string[]> = {
  ko: [
    '새로운 시작의 초승달 전야',
    '기운이 차오르는 초승달',
    '추진력이 붙는 상현달',
    '결실이 가까워진 차오르는 달',
    '에너지가 가득 찬 보름달',
    '여유와 감사의 기울어가는 달',
    '정리와 통찰의 하현달',
    '마음을 비우는 그믐달',
  ],
  en: [
    'New Moon (Fresh Seeds)',
    'Waxing Crescent (Rising Hope)',
    'First Quarter (Bold Action)',
    'Waxing Gibbous (Refining Momentum)',
    'Full Moon (Peak Radiance)',
    'Waning Gibbous (Grateful Sharing)',
    'Last Quarter (Clear Release)',
    'Waning Crescent (Deep Renewal)',
  ],
  es: [
    'Luna Nueva (Nuevas Semillas)',
    'Creciente Inicial (Impulso Vivo)',
    'Cuarto Creciente (Acción Firme)',
    'Gibosa Creciente (Cosecha Cercana)',
    'Luna Llena (Plenitud Radiante)',
    'Gibosa Menguante (Gratitud)',
    'Cuarto Menguante (Claridad)',
    'Menguante Final (Renovación)',
  ],
  fr: [
    'Nouvelle Lune (Nouvel Élan)',
    'Premier Croissant (Espoir Vif)',
    'Premier Quartier (Action Décidée)',
    'Lune Gibbeuse Croissante (Essor)',
    'Pleine Lune (Rayonnement Plein)',
    'Gibbeuse Décroissante (Gratitude)',
    'Dernier Quartier (Clarté)',
    'Dernier Croissant (Ressourcement)',
  ],
  ru: [
    'Новолуние (Новые замыслы)',
    'Растущий серп (Свежий рост)',
    'Первая четверть (Смелый шаг)',
    'Растущая Луна (Набор силы)',
    'Полнолуние (Пик энергии)',
    'Убывающая Луна (Благодарность)',
    'Последняя четверть (Ясность)',
    'Стареющая Луна (Обновление)',
  ],
};

export function getLunarPhaseLabel(date: Date, lang: LanguageCode): string {
  const refNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
  const synodicMs = 29.53058867 * 86_400_000;
  const phase = (((date.getTime() - refNewMoon) % synodicMs) + synodicMs) % synodicMs;
  const fraction = phase / synodicMs; // 0..1
  const idx = Math.floor((fraction + 0.0625) * 8) % 8;
  return LUNAR_PHASES[lang][idx];
}

// 정확한 생월·생일 기준 서양 12별자리 산출
export function getWesternZodiacInfo(month: number, day: number, today: Date, lang: LanguageCode) {
  let signKey: WesternSignKey = 'capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) signKey = 'aquarius';
  else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) signKey = 'pisces';
  else if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) signKey = 'aries';
  else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) signKey = 'taurus';
  else if ((month === 5 && day >= 21) || (month === 6 && day <= 21)) signKey = 'gemini';
  else if ((month === 6 && day >= 22) || (month === 7 && day <= 22)) signKey = 'cancer';
  else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) signKey = 'leo';
  else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) signKey = 'virgo';
  else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) signKey = 'libra';
  else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) signKey = 'scorpio';
  else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) signKey = 'sagittarius';
  else signKey = 'capricorn';

  const meta = WESTERN_SIGNS.find((s) => s.key === signKey) || WESTERN_SIGNS[0];
  const compatibleNames = meta.compatibleSigns.map((k) => {
    const target = WESTERN_SIGNS.find((s) => s.key === k)!;
    return `${target.symbol} ${target.names[lang]}`;
  });

  return {
    key: meta.key,
    signName: meta.names[lang],
    symbol: meta.symbol,
    dateRange: meta.dateRanges[lang],
    elementKey: meta.element,
    elementName: WESTERN_ELEMENT_I18N[lang][meta.element],
    rulingPlanet: meta.rulers[lang],
    todayPlanet: DAY_PLANETS[lang][today.getDay()],
    lunarPhase: getLunarPhaseLabel(today, lang),
    compatibleNames,
  };
}

// 정통 사주 삼합(Three Harmonies) + 육합(Six Harmonies) 기준 최고의 띠 궁합 산출
// year % 12: 0=원숭이, 1=닭, 2=개, 3=돼지, 4=쥐, 5=소, 6=호랑이, 7=토끼, 8=용, 9=뱀, 10=말, 11=양
const ZODIAC_ANIMALS_I18N: Record<LanguageCode, string[]> = {
  ko: ['원숭이띠', '닭띠', '개띠', '돼지띠', '쥐띠', '소띠', '호랑이띠', '토끼띠', '용띠', '뱀띠', '말띠', '양띠'],
  en: ['Monkey', 'Rooster', 'Dog', 'Pig', 'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat'],
  es: ['Mono', 'Gallo', 'Perro', 'Cerdo', 'Rata', 'Buey', 'Tigre', 'Conejo', 'Dragón', 'Serpiente', 'Caballo', 'Cabra'],
  fr: ['Singe', 'Coq', 'Chien', 'Cochon', 'Rat', 'Bœuf', 'Tigre', 'Lapin', 'Dragon', 'Serpent', 'Cheval', 'Chèvre'],
  ru: ['Обезьяна', 'Петух', 'Собака', 'Свинья', 'Крыса', 'Бык', 'Тигр', 'Кролик', 'Дракон', 'Змея', 'Лошадь', 'Коза'],
};

const EASTERN_ALLIES_MAP: Record<number, [number, number, number]> = {
  0: [4, 8, 9], // 원숭이 -> 쥐·용(삼합), 뱀(육합)
  1: [9, 5, 8], // 닭 -> 뱀·소(삼합), 용(육합)
  2: [6, 10, 7], // 개 -> 호랑이·말(삼합), 토끼(육합)
  3: [7, 11, 6], // 돼지 -> 토끼·양(삼합), 호랑이(육합)
  4: [0, 8, 5], // 쥐 -> 원숭이·용(삼합), 소(육합)
  5: [9, 1, 4], // 소 -> 뱀·닭(삼합), 쥐(육합)
  6: [10, 2, 3], // 호랑이 -> 말·개(삼합), 돼지(육합)
  7: [3, 11, 2], // 토끼 -> 돼지·양(삼합), 개(육합)
  8: [0, 4, 1], // 용 -> 원숭이·쥐(삼합), 닭(육합)
  9: [1, 5, 0], // 뱀 -> 닭·소(삼합), 원숭이(육합)
  10: [6, 2, 11], // 말 -> 호랑이·개(삼합), 양(육합)
  11: [3, 7, 10], // 양 -> 돼지·토끼(삼합), 말(육합)
};

export function getBestEasternAllies(birthYear: number, birthMonth: number, birthDay: number, lang: LanguageCode): string[] {
  const sajuYear = birthMonth < 2 || (birthMonth === 2 && birthDay < 4) ? birthYear - 1 : birthYear;
  const idx = ((sajuYear % 12) + 12) % 12;
  const allyIndices = EASTERN_ALLIES_MAP[idx] || [4, 8, 5];
  return allyIndices.map((i) => ZODIAC_ANIMALS_I18N[lang][i]);
}

// 정통 오행 방위(동=목, 남=화, 중앙·남서=토, 서=금, 북=수)
const ELEMENT_DIRECTION_I18N: Record<LanguageCode, Record<FiveElement, string>> = {
  ko: {
    '목(木)': '동쪽 · 동남쪽 (새로운 기운이 트이는 방향)',
    '화(火)': '남쪽 (따뜻한 인기와 활력이 모이는 방향)',
    '토(土)': '남서쪽 · 북동쪽 (마음과 재물이 안정되는 방향)',
    '금(金)': '서쪽 · 북서쪽 (결실과 실속이 맺히는 방향)',
    '수(水)': '북쪽 (지혜와 맑은 생각이 열리는 방향)',
  },
  en: {
    '목(木)': 'East & Southeast (Direction of fresh growth)',
    '화(火)': 'South (Direction of warm charisma & energy)',
    '토(土)': 'Southwest & Northeast (Direction of steady abundance)',
    '금(金)': 'West & Northwest (Direction of clear results)',
    '수(水)': 'North (Direction of calm wisdom & insight)',
  },
  es: {
    '목(木)': 'Este y Sureste (Rumbo de nuevos comienzos)',
    '화(火)': 'Sur (Rumbo de carisma y vitalidad)',
    '토(土)': 'Suroeste y Noreste (Rumbo de estabilidad)',
    '금(金)': 'Oeste y Noroeste (Rumbo de logros concretos)',
    '수(水)': 'Norte (Rumbo de sabiduría y calma)',
  },
  fr: {
    '목(木)': 'Est & Sud-Est (Direction du renouveau)',
    '화(火)': 'Sud (Direction du rayonnement et de l’élan)',
    '토(土)': 'Sud-Ouest & Nord-Est (Direction de la stabilité)',
    '금(金)': 'Ouest & Nord-Ouest (Direction des résultats)',
    '수(水)': 'Nord (Direction de la sagesse et de la clarté)',
  },
  ru: {
    '목(木)': 'Восток и юго-восток (Направление роста и старта)',
    '화(火)': 'Юг (Направление тепла и яркой харизмы)',
    '토(土)': 'Юго-запад и северо-восток (Направление достатка)',
    '금(金)': 'Запад и северо-запад (Направление чёткого итога)',
    '수(水)': 'Север (Направление мудрости и спокойствия)',
  },
};

export function getLuckyDirection(supportElement: FiveElement, lang: LanguageCode): string {
  return ELEMENT_DIRECTION_I18N[lang][supportElement];
}
