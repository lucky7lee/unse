import {
  EyeTiltType,
  EyebrowShapeType,
  ExpressionType,
  FaceShapeType,
  FiveElement,
  GenderType,
  LanguageCode,
  NoseType,
} from '../types/fortune';

export const LANG_STORAGE_KEY = 'gwansang_lang_v1';

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string }[] = [
  { code: 'ko', label: '한글' },
  { code: 'en', label: 'ENG' },
  { code: 'es', label: 'ESP' },
  { code: 'fr', label: 'FRA' },
  { code: 'ru', label: 'RUS' },
];

export function isValidLanguageCode(val: unknown): val is LanguageCode {
  return val === 'ko' || val === 'en' || val === 'es' || val === 'fr' || val === 'ru';
}

/**
 * 처음 접속 시 기기 언어에 따른 자동 언어 설정:
 * - 한글(ko) -> ko
 * - 스페인어(es) -> es
 * - 프랑스어(fr) -> fr
 * - 러시아어(ru) -> ru
 * - 그 외 모든 언어 -> en (영어)
 * 사용자가 수동으로 선택한 언어가 localStorage에 있으면 그 값을 우선 사용.
 */
export function detectInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (isValidLanguageCode(saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }

  const rawLang =
    (typeof navigator !== 'undefined' &&
      ((navigator.languages && navigator.languages[0]) || navigator.language)) ||
    '';
  const primary = rawLang.toLowerCase().trim();

  if (primary.startsWith('ko')) return 'ko';
  if (primary.startsWith('es')) return 'es';
  if (primary.startsWith('fr')) return 'fr';
  if (primary.startsWith('ru')) return 'ru';
  return 'en';
}

export function saveLanguage(lang: LanguageCode): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // ignore
  }
}

export type FrontalReasonCode =
  | 'not_found'
  | 'off_center'
  | 'too_far'
  | 'yaw'
  | 'roll'
  | 'pitch'
  | 'ok';

export interface UITranslations {
  appTitle: string;
  appShortTitle: string;
  appDescription: string;
  settingsAria: string;
  languageAria: string;

  // LandingView
  todayBadge: (dateText: string) => string;
  heroSubLine1: string;
  heroSubLine2: string;
  nameLabel: string;
  namePlaceholder: string;
  genderLabel: string;
  genderAria: string;
  genderMale: string;
  genderFemale: string;
  birthDateLabel: string;
  yearPlaceholder: string;
  monthPlaceholder: string;
  dayPlaceholder: string;
  yearAria: string;
  monthAria: string;
  dayAria: string;
  formatYearOption: (y: number) => string;
  formatMonthOption: (m: number) => string;
  formatDayOption: (d: number) => string;
  valNameRequired: string;
  valBirthRequired: string;
  btnStartScan: string;
  btnUploadPhoto: string;
  btnAnalyzing: string;
  btnNoScan: string;
  privacyLine1: string;
  privacyLine2: string;

  // Photo errors
  errPhotoLoad: string;
  errPhotoNoFace: string;
  errPhotoAnalyze: string;

  // CameraScanner
  back: string;
  scanHeader: (name: string) => string;
  switchCameraAria: string;
  preparingModel: string;
  openingCamera: string;
  waitMoment: string;
  waitingFace: string;
  cameraUnsupported: string;
  cameraErrorTitle: string;
  cameraErrorFallback: string;
  takeOrPickPhoto: string;
  tryNoScanFromError: string;
  statusPreparing: string;
  statusScanning: string;
  statusLookFront: string;
  statusSearching: string;
  frontalLocked: string;
  secondsLeft: string;
  guideHold: (sec: number) => string;
  guideAlignCenter: string;
  frontalReasons: Record<FrontalReasonCode, string>;
  liveSmileLabel: string;
  liveVitalityLabel: string;

  // Generating screen
  generatingTitle: string;
  generatingDescNoScan: (name: string) => string;
  generatingDescScan: (name: string) => string;
  generatingDescLine2: string;

  // FortuneResult
  formatUserName: (name: string) => string;
  modeTagSaju: string;
  modeTagFace: string;
  badgeSajuLabel: string;
  badgeFaceLabel: string;
  todayScoreLabel: string;
  outOf100: string;
  overallReadingTitle: string;
  faceCardTitleNoScan: string;
  faceCardTitleScan: string;
  tagDayPillar: (val: string) => string;
  tagElement: (val: string) => string;
  tagEnergy: (val: string) => string;
  tagSmile: (score: number) => string;
  tagFaceShape: (val: string) => string;
  scoreUnit: (score: number) => string;
  luckyTipsTitle: string;
  luckyColorLabel: string;
  luckyNumberLabel: string;
  luckyActionLabel: string;
  luckyCautionLabel: string;
  btnGoHome: string;
  btnRescan: string;
  btnViewAgain: string;

  // Extra Detailed Fortune (Rewarded Ad Button Ready)
  btnExtraFortune: string;
  btnExtraFortuneSub: string;
  extraHeaderTitle: string;
  extraHeaderSub: string;
  extraZodiacTitle: string;
  extraRulingPlanet: (planet: string) => string;
  extraLunarLabel: (phase: string) => string;
  extraFeatureTitleScan: string;
  extraFeatureTitleNoScan: string;
  extraTimeTitle: string;
  extraGoldenTimePrefix: string;
  extraGoldenBadge: string;
  extraCompatTitle: string;
  extraEasternAlliesLabel: string;
  extraWesternAlliesLabel: string;
  extraDirectionLabel: string;
  extraBenefactorLabel: string;
  extraBonusLuckyTitle: string;
  extraLuckyFoodLabel: string;
  extraLuckyItemLabel: string;
  extraMottoLabel: string;

  // SettingsModal
  settingsTitle: string;
  closeAria: string;
  localEngineTitle: string;
  localEngineDesc: string;
  geminiEngineTitle: string;
  geminiEngineDesc: string;
  geminiKeyLabel: string;
  geminiKeyHint: string;
  geminiModelLabel: string;
  saveSettingsBtn: string;
}

const SHORT_MONTHS: Record<LanguageCode, string[]> = {
  ko: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  fr: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
  ru: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
};

export const UI_TEXT: Record<LanguageCode, UITranslations> = {
  ko: {
    appTitle: '매일 관상 운세',
    appShortTitle: '매일 관상 운세',
    appDescription: '오늘의 얼굴 상태와 생년월일로 보는 사업, 재물, 연애, 학업, 건강 운세',
    settingsAria: '설정',
    languageAria: '언어 선택',

    todayBadge: (dateText) => `${dateText} 오늘의 운세`,
    heroSubLine1: '오늘의 얼굴 상태와 생년월일을 확인해',
    heroSubLine2: '사업, 재물, 연애, 학업 운세를 풀어드립니다.',
    nameLabel: '성명 (이름)',
    namePlaceholder: '예: 홍길동',
    genderLabel: '성별',
    genderAria: '성별 선택',
    genderMale: '남성',
    genderFemale: '여성',
    birthDateLabel: '생년월일 선택',
    yearPlaceholder: '년도',
    monthPlaceholder: '월',
    dayPlaceholder: '일',
    yearAria: '태어난 해 선택',
    monthAria: '태어난 월 선택',
    dayAria: '태어난 일 선택',
    formatYearOption: (y) => `${y}년`,
    formatMonthOption: (m) => `${m}월`,
    formatDayOption: (d) => `${d}일`,
    valNameRequired: '성명을 입력해 주세요.',
    valBirthRequired: '생년월일(년, 월, 일)을 모두 선택해 주세요.',
    btnStartScan: '얼굴 스캔하고 오늘 운세 보기',
    btnUploadPhoto: '사진 올리기',
    btnAnalyzing: '분석 중...',
    btnNoScan: '스캔없는 운세',
    privacyLine1: '카메라 영상은 외부로 전송되지 않고',
    privacyLine2: '기기에서만 안전하게 분석됩니다',

    errPhotoLoad: '이미지를 불러올 수 없습니다.',
    errPhotoNoFace: '사진에서 얼굴을 찾지 못했어요. 정면이 잘 나온 사진으로 다시 올려주세요.',
    errPhotoAnalyze: '사진 분석 중 문제가 발생했습니다. 다시 시도해 주세요.',

    back: '뒤로',
    scanHeader: (name) => (name ? `${name}님의 관상 스캔` : '얼굴 관상 스캔'),
    switchCameraAria: '카메라 전환',
    preparingModel: '카메라와 얼굴 인식 모델 준비 중...',
    openingCamera: '스마트폰 카메라와 얼굴 인식 엔진을 여는 중...',
    waitMoment: '잠시만 기다려 주세요 (2~3초 소요)',
    waitingFace: '얼굴 인식 대기 중',
    cameraUnsupported:
      '이 브라우저 환경에서는 카메라를 열 수 없습니다. 사진 업로드 기능을 이용해 주세요.',
    cameraErrorTitle: '카메라를 열 수 없습니다',
    cameraErrorFallback: '카메라 권한이 거부되었거나 카메라를 열 수 없습니다.',
    takeOrPickPhoto: '사진 찍기 / 앨범에서 선택하기',
    tryNoScanFromError: '스캔없는 운세로 보기',
    statusPreparing: '준비 중...',
    statusScanning: '정면 포착 · 스캔 중',
    statusLookFront: '정면을 바라봐 주세요',
    statusSearching: '얼굴을 찾는 중...',
    frontalLocked: '정면 일치',
    secondsLeft: '초 남음',
    guideHold: (sec) => `정면 포착! ${sec}초간 가만히 유지해 주세요 ✨`,
    guideAlignCenter: '화면 중앙 가이드 안에 얼굴을 맞춰주세요',
    frontalReasons: {
      not_found: '얼굴을 찾는 중입니다...',
      off_center: '얼굴을 화면 중앙에 맞춰주세요',
      too_far: '카메라에 조금 더 가까이 다가와 주세요',
      yaw: '고개를 화면 정면으로 똑바로 돌려주세요',
      roll: '고개를 반듯하게 세워주세요',
      pitch: '턱을 너무 들거나 숙이지 말고 정면을 봐주세요',
      ok: '정면 포착 완료! 5초간 유지해 주세요',
    },
    liveSmileLabel: '오늘의 미소 지수',
    liveVitalityLabel: '표정 활력도',

    generatingTitle: '오늘의 운세를 정밀 분석하고 있습니다...',
    generatingDescNoScan: (name) =>
      `${name ? `${name}님의 ` : ''}생년월일과 오늘 들어오는 사주 기운의 조화를 살펴`,
    generatingDescScan: (name) =>
      `${name ? `${name}님의 ` : ''}오늘 스캔된 얼굴 상태와 생년월일을 조합해`,
    generatingDescLine2: '사업, 재물, 연애, 학업, 건강 운세를 풀고 있습니다.',

    formatUserName: (name) => `${name}님`,
    modeTagSaju: '사주',
    modeTagFace: '관상',
    badgeSajuLabel: '사주 기운',
    badgeFaceLabel: '오늘의 관상',
    todayScoreLabel: '오늘 운세',
    outOf100: '100점 만점',
    overallReadingTitle: '오늘의 총운 풀이',
    faceCardTitleNoScan: '오늘의 사주와 타고난 기운 궁합',
    faceCardTitleScan: '오늘 스캔된 얼굴 표정 상태',
    tagDayPillar: (val) => `오늘의 기운 · ${val}`,
    tagElement: (val) => `오행 · ${val}`,
    tagEnergy: (val) => `흐름 · ${val}`,
    tagSmile: (score) => `미소 지수 ${score}%`,
    tagFaceShape: (val) => `얼굴형 · ${val}`,
    scoreUnit: (score) => `${score}점`,
    luckyTipsTitle: '오늘의 행운 팁',
    luckyColorLabel: '행운의 색상',
    luckyNumberLabel: '행운의 숫자',
    luckyActionLabel: '오늘 하면 좋은 일',
    luckyCautionLabel: '오늘 주의할 점',
    btnGoHome: '처음(메인)으로',
    btnRescan: '다시 스캔하기',
    btnViewAgain: '다시 보기',

    btnExtraFortune: '오늘의 추가 상세 운세 보기',
    btnExtraFortuneSub: '별자리 · 부위별 정밀 관상 · 시간대별 운세 · 귀인 · 행운 음식',
    extraHeaderTitle: '오늘의 추가 상세 운세 리포트',
    extraHeaderSub: '서양 별자리 · 정밀 부위 분석 · 시간대별 흐름 · 귀인과 행운 처방',
    extraZodiacTitle: '오늘의 별자리 & 천체 운세',
    extraRulingPlanet: (p) => `수호 행성 · ${p}`,
    extraLunarLabel: (phase) => `오늘의 달 기운 · ${phase}`,
    extraFeatureTitleScan: '부위별 정밀 관상 분석',
    extraFeatureTitleNoScan: '타고난 4대 기질 심층 분석',
    extraTimeTitle: '시간대별 오늘의 행운 흐름',
    extraGoldenTimePrefix: '오늘의 최고 골든 타임',
    extraGoldenBadge: '최고 운세',
    extraCompatTitle: '오늘의 귀인 · 궁합 · 행운 방위',
    extraEasternAlliesLabel: '잘 맞는 띠 궁합',
    extraWesternAlliesLabel: '잘 맞는 별자리 궁합',
    extraDirectionLabel: '오늘의 행운 방위',
    extraBenefactorLabel: '오늘 나에게 힘을 주는 귀인',
    extraBonusLuckyTitle: '오늘의 행운 음식 · 소품 · 한 줄 지혜',
    extraLuckyFoodLabel: '행운을 부르는 음식',
    extraLuckyItemLabel: '행운을 부르는 소품',
    extraMottoLabel: '오늘 마음속에 새길 한 줄 지혜',

    settingsTitle: '운세 생성 엔진 설정',
    closeAria: '닫기',
    localEngineTitle: '내장 관상·사주 엔진 (기본 · API 키 불필요)',
    localEngineDesc: '얼굴 스캔 수치와 오늘의 사주 기운을 조합해 무료로 즉시 운세를 생성합니다.',
    geminiEngineTitle: 'Google Gemini AI 실시간 생성 (선택)',
    geminiEngineDesc: '직접 발급받은 Gemini API 키를 입력하면 매번 새로운 문장의 AI 운세를 생성합니다.',
    geminiKeyLabel: 'Gemini API Key (브라우저 로컬에만 저장됨)',
    geminiKeyHint: 'API 키를 비워두면 내장 사주·관상 엔진으로 자동 분석됩니다.',
    geminiModelLabel: '모델 이름',
    saveSettingsBtn: '설정 저장하기',
  },

  en: {
    appTitle: 'Daily Face Fortune',
    appShortTitle: 'Face Fortune',
    appDescription: "Daily career, wealth, love, and study fortune from your facial aura and birth date",
    settingsAria: 'Settings',
    languageAria: 'Select Language',

    todayBadge: (dateText) => `${dateText} · Daily Fortune`,
    heroSubLine1: "Analyze today's facial aura and your birth date",
    heroSubLine2: 'for career, wealth, love, and study insights.',
    nameLabel: 'Name',
    namePlaceholder: 'e.g. Alex Kim',
    genderLabel: 'Gender',
    genderAria: 'Select Gender',
    genderMale: 'Male',
    genderFemale: 'Female',
    birthDateLabel: 'Date of Birth',
    yearPlaceholder: 'Year',
    monthPlaceholder: 'Month',
    dayPlaceholder: 'Day',
    yearAria: 'Birth Year',
    monthAria: 'Birth Month',
    dayAria: 'Birth Day',
    formatYearOption: (y) => `${y}`,
    formatMonthOption: (m) => SHORT_MONTHS.en[m - 1] || String(m),
    formatDayOption: (d) => `${d}`,
    valNameRequired: 'Please enter your name.',
    valBirthRequired: 'Please select your complete birth date (Year, Month, Day).',
    btnStartScan: "Scan Face & View Today's Fortune",
    btnUploadPhoto: 'Upload Photo',
    btnAnalyzing: 'Analyzing...',
    btnNoScan: 'No-Scan Fortune',
    privacyLine1: 'Camera video is never sent externally',
    privacyLine2: 'and is analyzed safely on your device only',

    errPhotoLoad: 'Unable to load the selected image.',
    errPhotoNoFace: 'No face detected. Please upload a clear front-facing photo.',
    errPhotoAnalyze: 'Something went wrong while analyzing the photo. Please try again.',

    back: 'Back',
    scanHeader: (name) => (name ? `${name}'s Face Scan` : 'Facial Aura Scan'),
    switchCameraAria: 'Switch Camera',
    preparingModel: 'Preparing camera & face AI model...',
    openingCamera: 'Opening camera & face recognition engine...',
    waitMoment: 'Please wait a moment (2–3 sec)',
    waitingFace: 'Waiting for face detection',
    cameraUnsupported:
      'Camera access is unavailable in this browser. Please use Photo Upload instead.',
    cameraErrorTitle: 'Unable to open camera',
    cameraErrorFallback: 'Camera permission was denied or the camera could not start.',
    takeOrPickPhoto: 'Take Photo / Choose from Gallery',
    tryNoScanFromError: 'Continue with No-Scan Fortune',
    statusPreparing: 'Preparing...',
    statusScanning: 'Aligned · Scanning',
    statusLookFront: 'Look straight ahead',
    statusSearching: 'Detecting face...',
    frontalLocked: 'Aligned',
    secondsLeft: 'sec left',
    guideHold: (sec) => `Face aligned! Hold still for ${sec}s ✨`,
    guideAlignCenter: 'Align your face inside the center guide',
    frontalReasons: {
      not_found: 'Looking for your face...',
      off_center: 'Center your face inside the frame',
      too_far: 'Move a little closer to the camera',
      yaw: 'Turn your head straight toward the screen',
      roll: 'Keep your head level and straight',
      pitch: 'Look straight ahead without tilting up or down',
      ok: 'Front aligned! Hold still for 5 seconds',
    },
    liveSmileLabel: 'Smile Index',
    liveVitalityLabel: 'Expression Vitality',

    generatingTitle: "Analyzing today's fortune...",
    generatingDescNoScan: (name) =>
      `Combining ${name ? `${name}'s ` : 'your '}birth chart harmony with today's energy`,
    generatingDescScan: (name) =>
      `Combining ${name ? `${name}'s ` : 'your '}scanned facial aura with your birth date`,
    generatingDescLine2: 'to read your career, wealth, love, study, and health fortune.',

    formatUserName: (name) => name,
    modeTagSaju: 'Birth',
    modeTagFace: 'Face',
    badgeSajuLabel: 'Birth Energy',
    badgeFaceLabel: "Today's Aura",
    todayScoreLabel: 'Score',
    outOf100: 'Out of 100',
    overallReadingTitle: "Today's Overall Reading",
    faceCardTitleNoScan: "Today's Energy & Birth Harmony",
    faceCardTitleScan: "Today's Scanned Facial State",
    tagDayPillar: (val) => `Day · ${val}`,
    tagElement: (val) => `Element · ${val}`,
    tagEnergy: (val) => `Aura · ${val}`,
    tagSmile: (score) => `Smile ${score}%`,
    tagFaceShape: (val) => `Shape · ${val}`,
    scoreUnit: (score) => `${score} pts`,
    luckyTipsTitle: "Today's Lucky Tips",
    luckyColorLabel: 'Lucky Color',
    luckyNumberLabel: 'Lucky Numbers',
    luckyActionLabel: 'Best Action Today',
    luckyCautionLabel: 'What to Watch Out For',
    btnGoHome: 'Home (Main)',
    btnRescan: 'Scan Again',
    btnViewAgain: 'Refresh',

    btnExtraFortune: 'View Extra Detailed Fortune',
    btnExtraFortuneSub: 'Zodiac · Feature Breakdown · Time Flow · Allies · Lucky Food',
    extraHeaderTitle: 'Extra Detailed Fortune Report',
    extraHeaderSub: 'Western Zodiac · Deep Feature Reading · Hourly Flow · Allies & Boosters',
    extraZodiacTitle: "Today's Zodiac & Star Reading",
    extraRulingPlanet: (p) => `Ruler · ${p}`,
    extraLunarLabel: (phase) => `Moon Phase · ${phase}`,
    extraFeatureTitleScan: 'Detailed Feature-by-Feature Face Reading',
    extraFeatureTitleNoScan: 'Deep 4-Pillar Innate Energy Analysis',
    extraTimeTitle: "Today's Time-of-Day Luck Flow",
    extraGoldenTimePrefix: "Today's Golden Peak Window",
    extraGoldenBadge: 'Peak',
    extraCompatTitle: 'Lucky Allies, Matches & Direction',
    extraEasternAlliesLabel: 'Best Eastern Matches',
    extraWesternAlliesLabel: 'Best Zodiac Matches',
    extraDirectionLabel: 'Lucky Direction Today',
    extraBenefactorLabel: 'Who Brings You Luck Today',
    extraBonusLuckyTitle: 'Lucky Food, Charm & Daily Wisdom',
    extraLuckyFoodLabel: 'Lucky Food Today',
    extraLuckyItemLabel: 'Lucky Item Today',
    extraMottoLabel: "Today's Guiding Motto",

    settingsTitle: 'Fortune Engine Settings',
    closeAria: 'Close',
    localEngineTitle: 'Built-in Face & Destiny Engine (Default · No API Key)',
    localEngineDesc: 'Instantly generates daily fortunes for free using facial metrics and Eastern cycles.',
    geminiEngineTitle: 'Google Gemini AI Real-time Generation (Optional)',
    geminiEngineDesc: 'Enter your own Gemini API key to generate bespoke AI-written readings every time.',
    geminiKeyLabel: 'Gemini API Key (Stored locally in your browser)',
    geminiKeyHint: 'If left blank, the built-in fortune engine is used automatically.',
    geminiModelLabel: 'Model Name',
    saveSettingsBtn: 'Save Settings',
  },

  es: {
    appTitle: 'Oráculo Facial Diario',
    appShortTitle: 'Oráculo Facial',
    appDescription: 'Tu fortuna diaria en trabajo, dinero, amor y estudio según tu rostro y fecha de nacimiento',
    settingsAria: 'Configuración',
    languageAria: 'Seleccionar idioma',

    todayBadge: (dateText) => `${dateText} · Fortuna de hoy`,
    heroSubLine1: 'Analiza tu expresión facial de hoy y tu nacimiento',
    heroSubLine2: 'para descubrir tu suerte en trabajo, dinero, amor y estudio.',
    nameLabel: 'Nombre',
    namePlaceholder: 'ej. Carlos',
    genderLabel: 'Género',
    genderAria: 'Seleccionar género',
    genderMale: 'Hombre',
    genderFemale: 'Mujer',
    birthDateLabel: 'Fecha de nacimiento',
    yearPlaceholder: 'Año',
    monthPlaceholder: 'Mes',
    dayPlaceholder: 'Día',
    yearAria: 'Año de nacimiento',
    monthAria: 'Mes de nacimiento',
    dayAria: 'Día de nacimiento',
    formatYearOption: (y) => `${y}`,
    formatMonthOption: (m) => SHORT_MONTHS.es[m - 1] || String(m),
    formatDayOption: (d) => `${d}`,
    valNameRequired: 'Por favor, introduce tu nombre.',
    valBirthRequired: 'Por favor, selecciona tu fecha de nacimiento completa.',
    btnStartScan: 'Escanear rostro y ver mi fortuna',
    btnUploadPhoto: 'Subir foto',
    btnAnalyzing: 'Analizando...',
    btnNoScan: 'Sin escaneo',
    privacyLine1: 'El video de la cámara nunca se envía fuera',
    privacyLine2: 'y se analiza de forma segura solo en tu dispositivo',

    errPhotoLoad: 'No se pudo cargar la imagen seleccionada.',
    errPhotoNoFace: 'No se detectó ningún rostro. Sube una foto frontal bien iluminada.',
    errPhotoAnalyze: 'Ocurrió un problema al analizar la foto. Inténtalo de nuevo.',

    back: 'Atrás',
    scanHeader: (name) => (name ? `Escaneo de ${name}` : 'Escaneo facial'),
    switchCameraAria: 'Cambiar cámara',
    preparingModel: 'Preparando cámara y modelo facial...',
    openingCamera: 'Abriendo cámara y motor de reconocimiento...',
    waitMoment: 'Espera un momento (2–3 seg)',
    waitingFace: 'Esperando rostro',
    cameraUnsupported:
      'La cámara no está disponible en este navegador. Usa la opción Subir foto.',
    cameraErrorTitle: 'No se puede abrir la cámara',
    cameraErrorFallback: 'Se denegó el permiso de cámara o no se pudo iniciar.',
    takeOrPickPhoto: 'Tomar foto / Elegir de la galería',
    tryNoScanFromError: 'Ver fortuna sin escaneo',
    statusPreparing: 'Preparando...',
    statusScanning: 'Alineado · Escaneando',
    statusLookFront: 'Mira de frente',
    statusSearching: 'Buscando rostro...',
    frontalLocked: 'Alineado',
    secondsLeft: 'seg',
    guideHold: (sec) => `¡Rostro alineado! Mantente quieto ${sec}s ✨`,
    guideAlignCenter: 'Alinea tu rostro dentro de la guía central',
    frontalReasons: {
      not_found: 'Buscando tu rostro...',
      off_center: 'Centra tu rostro en la pantalla',
      too_far: 'Acércate un poco más a la cámara',
      yaw: 'Gira el rostro de frente hacia la pantalla',
      roll: 'Mantén la cabeza recta y nivelada',
      pitch: 'Mira al frente sin subir ni bajar la barbilla',
      ok: '¡Frente captado! Mantén la postura 5 segundos',
    },
    liveSmileLabel: 'Índice de sonrisa',
    liveVitalityLabel: 'Vitalidad facial',

    generatingTitle: 'Analizando tu fortuna de hoy...',
    generatingDescNoScan: (name) =>
      `Combinando la carta natal de ${name || 'hoy'} con la energía del día`,
    generatingDescScan: (name) =>
      `Combinando el aura facial de ${name || 'hoy'} con tu fecha de nacimiento`,
    generatingDescLine2: 'para revelar tu suerte en trabajo, dinero, amor, estudio y salud.',

    formatUserName: (name) => name,
    modeTagSaju: 'Destino',
    modeTagFace: 'Rostro',
    badgeSajuLabel: 'Energía Natal',
    badgeFaceLabel: 'Aura Facial',
    todayScoreLabel: 'Puntos',
    outOf100: 'Sobre 100',
    overallReadingTitle: 'Lectura General de Hoy',
    faceCardTitleNoScan: 'Energía del Día y Armonía Natal',
    faceCardTitleScan: 'Estado Facial Escaneado Hoy',
    tagDayPillar: (val) => `Día · ${val}`,
    tagElement: (val) => `Elemento · ${val}`,
    tagEnergy: (val) => `Aura · ${val}`,
    tagSmile: (score) => `Sonrisa ${score}%`,
    tagFaceShape: (val) => `Forma · ${val}`,
    scoreUnit: (score) => `${score} pts`,
    luckyTipsTitle: 'Consejos de Suerte Hoy',
    luckyColorLabel: 'Color de la suerte',
    luckyNumberLabel: 'Números de la suerte',
    luckyActionLabel: 'Mejor acción hoy',
    luckyCautionLabel: 'Qué evitar hoy',
    btnGoHome: 'Inicio',
    btnRescan: 'Escanear de nuevo',
    btnViewAgain: 'Actualizar',

    btnExtraFortune: 'Ver Fortuna Detallada Extra',
    btnExtraFortuneSub: 'Zodiaco · Rasgos · Horarios · Aliados · Comida de Suerte',
    extraHeaderTitle: 'Informe Detallado Extra de Hoy',
    extraHeaderSub: 'Zodiaco · Análisis Profundo · Flujo por Horas · Aliados y Claves',
    extraZodiacTitle: 'Horóscopo Zodiacal y Astros Hoy',
    extraRulingPlanet: (p) => `Planeta · ${p}`,
    extraLunarLabel: (phase) => `Fase lunar · ${phase}`,
    extraFeatureTitleScan: 'Análisis Facial Detallado por Zonas',
    extraFeatureTitleNoScan: 'Análisis Profundo de tus 4 Energías',
    extraTimeTitle: 'Flujo de Suerte por Horarios',
    extraGoldenTimePrefix: 'Tu mejor franja dorada hoy',
    extraGoldenBadge: 'Óptimo',
    extraCompatTitle: 'Aliados, Compatibilidad y Rumbo',
    extraEasternAlliesLabel: 'Signos orientales afines',
    extraWesternAlliesLabel: 'Zodiacos afines',
    extraDirectionLabel: 'Dirección de la suerte',
    extraBenefactorLabel: 'Persona que te trae suerte hoy',
    extraBonusLuckyTitle: 'Comida, Amuleto y Consejo de Hoy',
    extraLuckyFoodLabel: 'Comida de la suerte',
    extraLuckyItemLabel: 'Objeto de la suerte',
    extraMottoLabel: 'Frase guía para tu día',

    settingsTitle: 'Configuración del Motor',
    closeAria: 'Cerrar',
    localEngineTitle: 'Motor Facial y Destino Integrado (Gratis · Sin clave)',
    localEngineDesc: 'Genera tu fortuna diaria al instante combinando rasgos faciales y ciclos orientales.',
    geminiEngineTitle: 'Generación en vivo con Google Gemini AI (Opcional)',
    geminiEngineDesc: 'Introduce tu propia clave API de Gemini para lecturas únicas redactadas por IA.',
    geminiKeyLabel: 'Clave API de Gemini (Guardada solo en tu navegador)',
    geminiKeyHint: 'Si se deja en blanco, se usará automáticamente el motor integrado.',
    geminiModelLabel: 'Nombre del modelo',
    saveSettingsBtn: 'Guardar configuración',
  },

  fr: {
    appTitle: 'Oracle Facial du Jour',
    appShortTitle: 'Oracle Facial',
    appDescription: 'Prévisions du jour en carrière, finances, amour et études selon votre visage et votre date de naissance',
    settingsAria: 'Paramètres',
    languageAria: 'Choisir la langue',

    todayBadge: (dateText) => `${dateText} · Oracle du jour`,
    heroSubLine1: 'Analysez votre expression du jour et votre naissance',
    heroSubLine2: 'pour vos prévisions en carrière, finances, amour et études.',
    nameLabel: 'Prénom',
    namePlaceholder: 'ex. Camille',
    genderLabel: 'Genre',
    genderAria: 'Sélectionner le genre',
    genderMale: 'Homme',
    genderFemale: 'Femme',
    birthDateLabel: 'Date de naissance',
    yearPlaceholder: 'Année',
    monthPlaceholder: 'Mois',
    dayPlaceholder: 'Jour',
    yearAria: 'Année de naissance',
    monthAria: 'Mois de naissance',
    dayAria: 'Jour de naissance',
    formatYearOption: (y) => `${y}`,
    formatMonthOption: (m) => SHORT_MONTHS.fr[m - 1] || String(m),
    formatDayOption: (d) => `${d}`,
    valNameRequired: 'Veuillez saisir votre prénom.',
    valBirthRequired: 'Veuillez sélectionner votre date de naissance complète.',
    btnStartScan: "Scanner mon visage et voir l'oracle",
    btnUploadPhoto: 'Importer photo',
    btnAnalyzing: 'Analyse...',
    btnNoScan: 'Sans scan',
    privacyLine1: "La vidéo n'est jamais envoyée à l'extérieur",
    privacyLine2: 'et est analysée en toute sécurité sur votre appareil',

    errPhotoLoad: "Impossible de charger l'image sélectionnée.",
    errPhotoNoFace: 'Aucun visage détecté. Veuillez choisir une photo de face bien nette.',
    errPhotoAnalyze: "Une erreur s'est produite lors de l'analyse. Veuillez réessayer.",

    back: 'Retour',
    scanHeader: (name) => (name ? `Scan de ${name}` : 'Scan du visage'),
    switchCameraAria: 'Changer de caméra',
    preparingModel: 'Préparation de la caméra et du modèle IA...',
    openingCamera: 'Ouverture de la caméra et du moteur facial...',
    waitMoment: 'Veuillez patienter (2–3 sec)',
    waitingFace: 'En attente du visage',
    cameraUnsupported:
      "La caméra n'est pas disponible sur ce navigateur. Utilisez l'import de photo.",
    cameraErrorTitle: "Impossible d'ouvrir la caméra",
    cameraErrorFallback: "L'accès à la caméra a été refusé ou a échoué.",
    takeOrPickPhoto: 'Prendre une photo / Galerie',
    tryNoScanFromError: "Voir l'oracle sans scan",
    statusPreparing: 'Préparation...',
    statusScanning: 'Aligné · Scan en cours',
    statusLookFront: 'Regardez droit devant',
    statusSearching: 'Recherche du visage...',
    frontalLocked: 'Aligné',
    secondsLeft: 'sec',
    guideHold: (sec) => `Visage aligné ! Restez immobile ${sec}s ✨`,
    guideAlignCenter: 'Placez votre visage dans le guide central',
    frontalReasons: {
      not_found: 'Recherche de votre visage...',
      off_center: 'Centrez votre visage dans le cadre',
      too_far: 'Rapprochez-vous un peu de la caméra',
      yaw: "Tournez la tête bien face à l'écran",
      roll: 'Gardez la tête bien droite',
      pitch: 'Regardez droit devant sans incliner le menton',
      ok: 'Visage capté ! Maintenez 5 secondes',
    },
    liveSmileLabel: 'Indice de sourire',
    liveVitalityLabel: 'Vitalité faciale',

    generatingTitle: 'Analyse de votre oracle du jour...',
    generatingDescNoScan: (name) =>
      `Combinaison du thème natal de ${name || 'ce jour'} avec les énergies du jour`,
    generatingDescScan: (name) =>
      `Combinaison de l'aura faciale de ${name || 'ce jour'} et de votre date de naissance`,
    generatingDescLine2: 'pour lire votre carrière, finances, amour, études et santé.',

    formatUserName: (name) => name,
    modeTagSaju: 'Destin',
    modeTagFace: 'Visage',
    badgeSajuLabel: 'Énergie Natale',
    badgeFaceLabel: 'Aura du Jour',
    todayScoreLabel: 'Score',
    outOf100: 'Sur 100',
    overallReadingTitle: 'Lecture Générale du Jour',
    faceCardTitleNoScan: 'Énergie du Jour & Harmonie Natale',
    faceCardTitleScan: 'État Facial Scanné Aujourd’hui',
    tagDayPillar: (val) => `Jour · ${val}`,
    tagElement: (val) => `Élément · ${val}`,
    tagEnergy: (val) => `Aura · ${val}`,
    tagSmile: (score) => `Sourire ${score}%`,
    tagFaceShape: (val) => `Forme · ${val}`,
    scoreUnit: (score) => `${score} pts`,
    luckyTipsTitle: 'Conseils Chance du Jour',
    luckyColorLabel: 'Couleur porte-bonheur',
    luckyNumberLabel: 'Chiffres porte-bonheur',
    luckyActionLabel: 'Meilleure action du jour',
    luckyCautionLabel: 'Point de vigilance',
    btnGoHome: 'Accueil',
    btnRescan: 'Rescanner',
    btnViewAgain: 'Actualiser',

    btnExtraFortune: "Voir l'Oracle Détaillé Bonus",
    btnExtraFortuneSub: 'Zodiaque · Traits · Horaires · Alliés · Repas Chance',
    extraHeaderTitle: 'Rapport Détaillé Bonus du Jour',
    extraHeaderSub: 'Zodiaque · Lecture Fine · Flux Horaire · Alliés & Conseils',
    extraZodiacTitle: 'Zodiaque & Astres du Jour',
    extraRulingPlanet: (p) => `Planète · ${p}`,
    extraLunarLabel: (phase) => `Phase lunaire · ${phase}`,
    extraFeatureTitleScan: 'Analyse Détaillée par Zone du Visage',
    extraFeatureTitleNoScan: 'Analyse Profonde de vos 4 Énergies',
    extraTimeTitle: 'Flux de Chance selon l’Heure',
    extraGoldenTimePrefix: 'Votre créneau d’or aujourd’hui',
    extraGoldenBadge: 'Top',
    extraCompatTitle: 'Alliés, Affinités & Direction',
    extraEasternAlliesLabel: 'Signes orientaux affines',
    extraWesternAlliesLabel: 'Zodiaques affines',
    extraDirectionLabel: 'Direction porte-bonheur',
    extraBenefactorLabel: 'Qui vous porte chance aujourd’hui',
    extraBonusLuckyTitle: 'Repas, Objet & Sagesse du Jour',
    extraLuckyFoodLabel: 'Repas porte-bonheur',
    extraLuckyItemLabel: 'Objet porte-bonheur',
    extraMottoLabel: 'Phrase guide du jour',

    settingsTitle: 'Paramètres du Moteur',
    closeAria: 'Fermer',
    localEngineTitle: 'Moteur Facial & Destin Intégré (Gratuit · Sans clé)',
    localEngineDesc: 'Génère instantanément votre oracle grâce aux traits du visage et aux cycles orientaux.',
    geminiEngineTitle: 'Génération en direct Google Gemini AI (Optionnel)',
    geminiEngineDesc: 'Saisissez votre clé API Gemini pour des lectures uniques rédigées par IA.',
    geminiKeyLabel: 'Clé API Gemini (Stockée localement dans votre navigateur)',
    geminiKeyHint: 'Si ce champ reste vide, le moteur intégré est utilisé automatiquement.',
    geminiModelLabel: 'Nom du modèle',
    saveSettingsBtn: 'Enregistrer',
  },

  ru: {
    appTitle: 'Гадание по лицу',
    appShortTitle: 'Оракул лица',
    appDescription: 'Ежедневный прогноз карьеры, финансов, любви и учёбы по вашему лицу и дате рождения',
    settingsAria: 'Настройки',
    languageAria: 'Выбрать язык',

    todayBadge: (dateText) => `${dateText} · Прогноз дня`,
    heroSubLine1: 'Анализ вашего лица и даты рождения',
    heroSubLine2: 'для прогноза карьеры, финансов, любви и учёбы.',
    nameLabel: 'Имя',
    namePlaceholder: 'напр. Алексей',
    genderLabel: 'Пол',
    genderAria: 'Выбрать пол',
    genderMale: 'Муж.',
    genderFemale: 'Жен.',
    birthDateLabel: 'Дата рождения',
    yearPlaceholder: 'Год',
    monthPlaceholder: 'Мес.',
    dayPlaceholder: 'День',
    yearAria: 'Год рождения',
    monthAria: 'Месяц рождения',
    dayAria: 'День рождения',
    formatYearOption: (y) => `${y}`,
    formatMonthOption: (m) => SHORT_MONTHS.ru[m - 1] || String(m),
    formatDayOption: (d) => `${d}`,
    valNameRequired: 'Пожалуйста, введите ваше имя.',
    valBirthRequired: 'Пожалуйста, выберите полную дату рождения (год, месяц, день).',
    btnStartScan: 'Сканировать лицо и узнать прогноз',
    btnUploadPhoto: 'Загрузить фото',
    btnAnalyzing: 'Анализ...',
    btnNoScan: 'Без скана',
    privacyLine1: 'Видео с камеры никуда не передаётся',
    privacyLine2: 'и безопасно обрабатывается только на вашем устройстве',

    errPhotoLoad: 'Не удалось загрузить выбранное изображение.',
    errPhotoNoFace: 'Лицо не обнаружено. Загрузите чёткое фото анфас.',
    errPhotoAnalyze: 'Ошибка при анализе фото. Пожалуйста, попробуйте ещё раз.',

    back: 'Назад',
    scanHeader: (name) => (name ? `Скан: ${name}` : 'Сканирование лица'),
    switchCameraAria: 'Сменить камеру',
    preparingModel: 'Подготовка камеры и ИИ-модели...',
    openingCamera: 'Запуск камеры и распознавания лица...',
    waitMoment: 'Пожалуйста, подождите (2–3 сек)',
    waitingFace: 'Ожидание лица',
    cameraUnsupported:
      'Камера недоступна в этом браузере. Воспользуйтесь загрузкой фото.',
    cameraErrorTitle: 'Не удалось открыть камеру',
    cameraErrorFallback: 'Доступ к камере отклонён или камера не запустилась.',
    takeOrPickPhoto: 'Сделать фото / Выбрать из галереи',
    tryNoScanFromError: 'Прогноз без сканирования',
    statusPreparing: 'Подготовка...',
    statusScanning: 'Ровно · Сканирование',
    statusLookFront: 'Смотрите прямо',
    statusSearching: 'Поиск лица...',
    frontalLocked: 'Ровно',
    secondsLeft: 'сек',
    guideHold: (sec) => `Лицо в кадре! Не двигайтесь ${sec} сек ✨`,
    guideAlignCenter: 'Расположите лицо в центре овала',
    frontalReasons: {
      not_found: 'Ищем ваше лицо...',
      off_center: 'Расположите лицо в центре экрана',
      too_far: 'Подвиньтесь немного ближе к камере',
      yaw: 'Поверните голову прямо к экрану',
      roll: 'Держите голову ровно',
      pitch: 'Смотрите прямо, не наклоняя подбородок',
      ok: 'Отлично! Удерживайте 5 секунд',
    },
    liveSmileLabel: 'Индекс улыбки',
    liveVitalityLabel: 'Живость мимики',

    generatingTitle: 'Составляем точный прогноз дня...',
    generatingDescNoScan: (name) =>
      `Сопоставляем дату рождения ${name ? `(${name}) ` : ''}с энергией сегодняшнего дня`,
    generatingDescScan: (name) =>
      `Объединяем данные лица ${name ? `(${name}) ` : ''}с датой вашего рождения`,
    generatingDescLine2: 'для прогноза карьеры, финансов, любви, учёбы и здоровья.',

    formatUserName: (name) => name,
    modeTagSaju: 'Судьба',
    modeTagFace: 'Лицо',
    badgeSajuLabel: 'Энергия судьбы',
    badgeFaceLabel: 'Аура лица',
    todayScoreLabel: 'Балл',
    outOf100: 'Из 100',
    overallReadingTitle: 'Общий прогноз дня',
    faceCardTitleNoScan: 'Энергия дня и гармония судьбы',
    faceCardTitleScan: 'Анализ выражения лица сегодня',
    tagDayPillar: (val) => `День · ${val}`,
    tagElement: (val) => `Стихия · ${val}`,
    tagEnergy: (val) => `Энергия · ${val}`,
    tagSmile: (score) => `Улыбка ${score}%`,
    tagFaceShape: (val) => `Овал · ${val}`,
    scoreUnit: (score) => `${score} б.`,
    luckyTipsTitle: 'Советы удачи на сегодня',
    luckyColorLabel: 'Счастливый цвет',
    luckyNumberLabel: 'Счастливые числа',
    luckyActionLabel: 'Что стоит сделать сегодня',
    luckyCautionLabel: 'На что обратить внимание',
    btnGoHome: 'На главную',
    btnRescan: 'Сканировать снова',
    btnViewAgain: 'Обновить',

    btnExtraFortune: 'Подробный прогноз дня',
    btnExtraFortuneSub: 'Зодиак · Черты лица · Часы удачи · Союзники · Еда удачи',
    extraHeaderTitle: 'Расширенный подробный прогноз',
    extraHeaderSub: 'Знак зодиака · Детали черт · Ритм дня · Союзники и советы',
    extraZodiacTitle: 'Зодиак и звёзды сегодня',
    extraRulingPlanet: (p) => `Планета · ${p}`,
    extraLunarLabel: (phase) => `Фаза Луны · ${phase}`,
    extraFeatureTitleScan: 'Детальный разбор черт лица',
    extraFeatureTitleNoScan: 'Глубокий анализ 4 энергий судьбы',
    extraTimeTitle: 'Ритм удачи по времени суток',
    extraGoldenTimePrefix: 'Ваш золотой час сегодня',
    extraGoldenBadge: 'Пик',
    extraCompatTitle: 'Союзники, совместимость и направление',
    extraEasternAlliesLabel: 'Лучшие восточные знаки',
    extraWesternAlliesLabel: 'Близкие знаки зодиака',
    extraDirectionLabel: 'Счастливое направление',
    extraBenefactorLabel: 'Кто принесёт вам удачу сегодня',
    extraBonusLuckyTitle: 'Еда удачи, талисман и мудрость дня',
    extraLuckyFoodLabel: 'Блюдо на удачу',
    extraLuckyItemLabel: 'Предмет на удачу',
    extraMottoLabel: 'Мудрая фраза на сегодня',

    settingsTitle: 'Настройки движка прогноза',
    closeAria: 'Закрыть',
    localEngineTitle: 'Встроенный движок физиогномики (Бесплатно · Без ключа)',
    localEngineDesc: 'Мгновенно создаёт прогноз по чертам лица и восточным циклам без API.',
    geminiEngineTitle: 'Google Gemini AI в реальном времени (Опционально)',
    geminiEngineDesc: 'Введите свой API-ключ Gemini для генерации уникальных прогнозов ИИ.',
    geminiKeyLabel: 'Ключ Gemini API (хранится только на устройстве)',
    geminiKeyHint: 'Если поле пустое, автоматически используется встроенный расчёт.',
    geminiModelLabel: 'Название модели',
    saveSettingsBtn: 'Сохранить настройки',
  },
};

export function localizeGender(gender: GenderType | undefined, lang: LanguageCode): string {
  const t = UI_TEXT[lang];
  return gender === '여성' ? t.genderFemale : t.genderMale;
}

export const FACE_SHAPE_I18N: Record<LanguageCode, Record<FaceShapeType, string>> = {
  ko: {
    계란형: '계란형',
    둥근형: '둥근형',
    각진형: '각진형',
    긴형: '긴형',
    하트형: '하트형',
    역삼각형: '역삼각형',
  },
  en: {
    계란형: 'Oval',
    둥근형: 'Round',
    각진형: 'Square',
    긴형: 'Oblong',
    하트형: 'Heart',
    역삼각형: 'Diamond',
  },
  es: {
    계란형: 'Ovalado',
    둥근형: 'Redondo',
    각진형: 'Cuadrado',
    긴형: 'Alargado',
    하트형: 'Corazón',
    역삼각형: 'Triángulo inv.',
  },
  fr: {
    계란형: 'Ovale',
    둥근형: 'Rond',
    각진형: 'Carré',
    긴형: 'Allongé',
    하트형: 'Cœur',
    역삼각형: 'Triangle inv.',
  },
  ru: {
    계란형: 'Овальное',
    둥근형: 'Круглое',
    각진형: 'Квадратное',
    긴형: 'Вытянутое',
    하트형: 'Сердцевидное',
    역삼각형: 'Ромбовидное',
  },
};

export const EXPRESSION_I18N: Record<LanguageCode, Record<ExpressionType, string>> = {
  ko: {
    '밝고 환한 미소': '밝고 환한 미소',
    '온화하고 편안한 미소': '온화하고 편안한 미소',
    '차분하고 안정된 표정': '차분하고 안정된 표정',
    '진지하고 또렷한 집중': '진지하고 또렷한 집중',
    '생기 있고 호기심 어린 표정': '생기 있고 호기심 어린 표정',
    '살짝 피곤하거나 굳은 표정': '살짝 피곤하거나 굳은 표정',
  },
  en: {
    '밝고 환한 미소': 'Bright & Radiant Smile',
    '온화하고 편안한 미소': 'Warm & Relaxed Smile',
    '차분하고 안정된 표정': 'Calm & Balanced Expression',
    '진지하고 또렷한 집중': 'Sharp & Focused Look',
    '생기 있고 호기심 어린 표정': 'Lively & Curious Expression',
    '살짝 피곤하거나 굳은 표정': 'Thoughtful & Slightly Tired',
  },
  es: {
    '밝고 환한 미소': 'Sonrisa radiante y alegre',
    '온화하고 편안한 미소': 'Sonrisa cálida y serena',
    '차분하고 안정된 표정': 'Expresión tranquila y estable',
    '진지하고 또렷한 집중': 'Mirada seria y concentrada',
    '생기 있고 호기심 어린 표정': 'Expresión viva y curiosa',
    '살짝 피곤하거나 굳은 표정': 'Expresión reflexiva o cansada',
  },
  fr: {
    '밝고 환한 미소': 'Sourire radieux et lumineux',
    '온화하고 편안한 미소': 'Sourire doux et apaisé',
    '차분하고 안정된 표정': 'Expression calme et équilibrée',
    '진지하고 또렷한 집중': 'Regard sérieux et concentré',
    '생기 있고 호기심 어린 표정': 'Expression vive et curieuse',
    '살짝 피곤하거나 굳은 표정': 'Expression pensive ou fatiguée',
  },
  ru: {
    '밝고 환한 미소': 'Яркая и лучезарная улыбка',
    '온화하고 편안한 미소': 'Тёплая и мягкая улыбка',
    '차분하고 안정된 표정': 'Спокойное и ровное выражение',
    '진지하고 또렷한 집중': 'Серьёзная концентрация',
    '생기 있고 호기심 어린 표정': 'Живое и пытливое выражение',
    '살짝 피곤하거나 굳은 표정': 'Задумчивое или уставшее лицо',
  },
};

export const EYE_TILT_I18N: Record<LanguageCode, Record<EyeTiltType, string>> = {
  ko: {
    '자신감 있고 매력적인 눈매': '자신감 있고 매력적인 눈매',
    '선하고 부드러운 순한 눈매': '선하고 부드러운 순한 눈매',
    '안정되고 편안한 수평 눈매': '안정되고 편안한 수평 눈매',
  },
  en: {
    '자신감 있고 매력적인 눈매': 'Confident, lifted eyes',
    '선하고 부드러운 순한 눈매': 'Gentle, kind eyes',
    '안정되고 편안한 수평 눈매': 'Steady, balanced eyes',
  },
  es: {
    '자신감 있고 매력적인 눈매': 'Mirada segura y magnética',
    '선하고 부드러운 순한 눈매': 'Mirada dulce y amable',
    '안정되고 편안한 수평 눈매': 'Mirada serena y equilibrada',
  },
  fr: {
    '자신감 있고 매력적인 눈매': 'Regard confiant et magnétique',
    '선하고 부드러운 순한 눈매': 'Regard doux et bienveillant',
    '안정되고 편안한 수평 눈매': 'Regard stable et harmonieux',
  },
  ru: {
    '자신감 있고 매력적인 눈매': 'Уверенный выразительный взгляд',
    '선하고 부드러운 순한 눈매': 'Мягкий и добрый взгляд',
    '안정되고 편안한 수평 눈매': 'Спокойный гармоничный взгляд',
  },
};

export const EYEBROW_I18N: Record<LanguageCode, Record<EyebrowShapeType, string>> = {
  ko: {
    '부드러운 아치형 눈썹': '부드러운 아치형 눈썹',
    '반듯하고 곧은 일자 눈썹': '반듯하고 곧은 일자 눈썹',
    '자신감 넘치는 상승형 눈썹': '자신감 넘치는 상승형 눈썹',
    '순하고 원만한 완만 눈썹': '순하고 원만한 완만 눈썹',
  },
  en: {
    '부드러운 아치형 눈썹': 'Graceful arched brows',
    '반듯하고 곧은 일자 눈썹': 'Straight, principled brows',
    '자신감 넘치는 상승형 눈썹': 'Bold ascending brows',
    '순하고 원만한 완만 눈썹': 'Soft, gentle brows',
  },
  es: {
    '부드러운 아치형 눈썹': 'Cejas arqueadas suaves',
    '반듯하고 곧은 일자 눈썹': 'Cejas rectas y firmes',
    '자신감 넘치는 상승형 눈썹': 'Cejas ascendentes seguras',
    '순하고 원만한 완만 눈썹': 'Cejas suaves y armoniosas',
  },
  fr: {
    '부드러운 아치형 눈썹': 'Sourcils arqués doux',
    '반듯하고 곧은 일자 눈썹': 'Sourcils droits et francs',
    '자신감 넘치는 상승형 눈썹': 'Sourcils ascendants assurés',
    '순하고 원만한 완만 눈썹': 'Sourcils doux et sereins',
  },
  ru: {
    '부드러운 아치형 눈썹': 'Мягкие изогнутые брови',
    '반듯하고 곧은 일자 눈썹': 'Прямые решительные брови',
    '자신감 넘치는 상승형 눈썹': 'Уверенные восходящие брови',
    '순하고 원만한 완만 눈썹': 'Плавные гармоничные брови',
  },
};

export const NOSE_TYPE_I18N: Record<LanguageCode, Record<NoseType, string>> = {
  ko: {
    '도톰하고 듬직한 코 (재물 저장형)': '도톰하고 듬직한 코 (재물 저장형)',
    '오똑하고 곧은 코 (명예·실속형)': '오똑하고 곧은 코 (명예·실속형)',
    '균형 잡힌 단정한 코 (안정형)': '균형 잡힌 단정한 코 (안정형)',
  },
  en: {
    '도톰하고 듬직한 코 (재물 저장형)': 'Full, solid nose (Wealth-keeper)',
    '오똑하고 곧은 코 (명예·실속형)': 'Straight, defined nose (Honor & Drive)',
    '균형 잡힌 단정한 코 (안정형)': 'Balanced, neat nose (Steady Harmony)',
  },
  es: {
    '도톰하고 듬직한 코 (재물 저장형)': 'Nariz firme y llena (Prosperidad)',
    '오똑하고 곧은 코 (명예·실속형)': 'Nariz recta y definida (Prestigio)',
    '균형 잡힌 단정한 코 (안정형)': 'Nariz equilibrada (Estabilidad)',
  },
  fr: {
    '도톰하고 듬직한 코 (재물 저장형)': 'Nez plein et solide (Prospérité)',
    '오똑하고 곧은 코 (명예·실속형)': 'Nez droit et affirmé (Prestige)',
    '균형 잡힌 단정한 코 (안정형)': 'Nez harmonieux (Stabilité)',
  },
  ru: {
    '도톰하고 듬직한 코 (재물 저장형)': 'Основательный нос (Хранитель достатка)',
    '오똑하고 곧은 코 (명예·실속형)': 'Прямой чёткий нос (Честь и успех)',
    '균형 잡힌 단정한 코 (안정형)': 'Гармоничный аккуратный нос (Баланс)',
  },
};

export const ELEMENT_NAME_I18N: Record<LanguageCode, Record<FiveElement, string>> = {
  ko: {
    '목(木)': '나무 기운',
    '화(火)': '불 기운',
    '토(土)': '흙 기운',
    '금(金)': '쇠 기운',
    '수(水)': '물 기운',
  },
  en: {
    '목(木)': 'Wood',
    '화(火)': 'Fire',
    '토(土)': 'Earth',
    '금(金)': 'Metal',
    '수(水)': 'Water',
  },
  es: {
    '목(木)': 'Madera',
    '화(火)': 'Fuego',
    '토(土)': 'Tierra',
    '금(金)': 'Metal',
    '수(水)': 'Agua',
  },
  fr: {
    '목(木)': 'Bois',
    '화(火)': 'Feu',
    '토(土)': 'Terre',
    '금(金)': 'Métal',
    '수(水)': 'Eau',
  },
  ru: {
    '목(木)': 'Дерево',
    '화(火)': 'Огонь',
    '토(土)': 'Земля',
    '금(金)': 'Металл',
    '수(水)': 'Вода',
  },
};

export const CATEGORY_TITLES_I18N: Record<
  LanguageCode,
  Record<'business' | 'wealth' | 'love' | 'study' | 'health', string>
> = {
  ko: {
    business: '사업·직장운',
    wealth: '재물·금전운',
    love: '연애·인연운',
    study: '학업·성취운',
    health: '건강·컨디션',
  },
  en: {
    business: 'Career & Work',
    wealth: 'Wealth & Money',
    love: 'Love & Bonds',
    study: 'Study & Growth',
    health: 'Health & Energy',
  },
  es: {
    business: 'Trabajo y Carrera',
    wealth: 'Dinero y Riqueza',
    love: 'Amor y Vínculos',
    study: 'Estudio y Logros',
    health: 'Salud y Energía',
  },
  fr: {
    business: 'Carrière & Travail',
    wealth: 'Finances & Chance',
    love: 'Amour & Liens',
    study: 'Études & Succès',
    health: 'Santé & Énergie',
  },
  ru: {
    business: 'Карьера и работа',
    wealth: 'Финансы и доход',
    love: 'Любовь и связи',
    study: 'Учёба и рост',
    health: 'Здоровье и тонус',
  },
};

export const GEMINI_LANG_INSTRUCTION: Record<LanguageCode, string> = {
  ko: '한국어(자연스럽고 친근한 구어체, 어려운 한자어 없이)',
  en: 'English (warm, natural, encouraging everyday tone)',
  es: 'Spanish / Español (tono cálido, natural y cercano)',
  fr: 'French / Français (ton chaleureux, naturel et bienveillant)',
  ru: 'Russian / Русский (тёплый, естественный и дружелюбный стиль)',
};
