import {
  DeepStrategyItem,
  ExtraFeatureInsight,
  ExtraFortuneData,
  FortuneResultData,
  LanguageCode,
  TimeSlotFortune,
} from '../types/fortune';
import { createPRNG, makeHash } from './fortuneDataPool';
import { getUserBirthInfo } from './myeongri';
import {
  getBestEasternAllies,
  getLuckyDirection,
  getWesternZodiacInfo,
} from './astrology';
import {
  EXTRA_LUCKY_FOODS_100,
  EXTRA_LUCKY_ITEMS_100,
  EXTRA_POOLS_I18N,
} from './extraFortunePools';
import {
  EXTRA_BANKS_I18N,
  FeaturePartId,
  StrategyId,
  TimeSlotId,
} from './extraFortuneBanks';
import {
  ELEMENT_NAME_I18N,
  EYEBROW_I18N,
  EYE_TILT_I18N,
  FACE_SHAPE_I18N,
  NOSE_TYPE_I18N,
} from './i18n';

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function makeSaltedStream(baseSeed: number, salt: string): () => number {
  const mixed = (baseSeed ^ Math.imul(makeHash(salt), 2654435761)) >>> 0;
  return createPRNG(mixed);
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

export function generateExtraFortune(
  fortune: FortuneResultData,
  lang: LanguageCode = fortune.lang
): ExtraFortuneData {
  const { user, metrics, myeongri, scanMode } = fortune;
  const isNoScan = scanMode === 'no-scan';
  const todayDate = new Date(`${myeongri.isoDate}T12:00:00`);
  const birthInfo = getUserBirthInfo(user.birthDate, todayDate, lang);

  // 기본 운세와 동일한 결정론적 기준 시드 (날짜 + 사용자 + 얼굴 수치)
  const name = user.name.trim() || (lang === 'ko' ? '고객' : 'Guest');
  const gender = user.gender || '남성';
  const dateSeed = makeHash(`DATE_${myeongri.isoDate}_${myeongri.daySeed}`);
  const userSeed = makeHash(`USER_${name}_${gender}_${user.birthDate}`);
  const faceSeed = isNoScan
    ? makeHash('MODE_NOSCAN_SAJU_V2')
    : makeHash(
        `FACE_${metrics.expression}_${metrics.faceShape}_${metrics.samjeong.dominant}_s${metrics.smileScore}_t${metrics.tensionScore}_v${metrics.vitalityScore}_c${metrics.charmScore}_sym${metrics.symmetryScore}`
      );
  const baseSeed =
    (dateSeed ^ Math.imul(userSeed, 2246822519) ^ Math.imul(faceSeed, 3266489917)) >>> 0;

  const pools = EXTRA_POOLS_I18N[lang];
  const banks = EXTRA_BANKS_I18N[lang];

  // 1. 서양 별자리 (12궁 + 요일 행성 + 실제 달 위상)
  const randZodiac = makeSaltedStream(baseSeed, 'extra_western_zodiac');
  const western = getWesternZodiacInfo(
    birthInfo.birthMonth,
    birthInfo.birthDay,
    todayDate,
    lang
  );
  const zOp = pick(pools.zodiacOpenings, randZodiac);
  const zTr = pick(pools.zodiacTransits, randZodiac);
  const zAdv = pick(pools.zodiacAdvices, randZodiac);
  const zodiacScore = clamp(
    Math.round(fortune.overallScore - 4 + randZodiac() * 11),
    68,
    99
  );

  // 2. 부위별 정밀 관상 / 사주 4대 기질 상세 리포트
  const partIds: FeaturePartId[] = ['upper', 'eyes', 'nose', 'lower'];
  const elemBirthLabel = ELEMENT_NAME_I18N[lang][birthInfo.dayElement];
  const elemMonthLabel = ELEMENT_NAME_I18N[lang][birthInfo.monthElement];
  const elemSupportLabel = ELEMENT_NAME_I18N[lang][birthInfo.supportElement];

  const featureInsights: ExtraFeatureInsight[] = partIds.map((partId) => {
    const r = makeSaltedStream(baseSeed, `extra_part_${partId}`);
    const b = banks.featureBanks[partId];
    const label = isNoScan
      ? banks.featureLabelsNoScan[partId]
      : banks.featureLabelsScan[partId];

    let tag: string;
    let score: number;

    if (isNoScan) {
      if (partId === 'upper') {
        tag = elemMonthLabel;
        score = clamp(Math.round(76 + r() * 21), 72, 98);
      } else if (partId === 'eyes') {
        tag = birthInfo.zodiac;
        score = clamp(Math.round(77 + r() * 20), 73, 98);
      } else if (partId === 'nose') {
        tag = elemBirthLabel;
        score = clamp(Math.round(76 + r() * 21), 72, 98);
      } else {
        tag = elemSupportLabel;
        score = clamp(Math.round(78 + r() * 19), 74, 98);
      }
    } else {
      if (partId === 'upper') {
        tag = EYEBROW_I18N[lang][metrics.eyebrowShape];
        score = clamp(
          Math.round(metrics.symmetryScore * 0.6 + metrics.vitalityScore * 0.25 + 10 + r() * 10),
          68,
          99
        );
      } else if (partId === 'eyes') {
        tag = EYE_TILT_I18N[lang][metrics.eyeTilt];
        score = clamp(
          Math.round(metrics.vitalityScore * 0.65 + metrics.charmScore * 0.25 + 6 + r() * 10),
          68,
          99
        );
      } else if (partId === 'nose') {
        tag = NOSE_TYPE_I18N[lang][metrics.noseType];
        score = clamp(
          Math.round(metrics.wealthZoneScore * 0.65 + metrics.symmetryScore * 0.25 + 6 + r() * 10),
          68,
          99
        );
      } else {
        tag = `${FACE_SHAPE_I18N[lang][metrics.faceShape]} · ${metrics.smileScore}%`;
        score = clamp(
          Math.round(metrics.smileScore * 0.45 + metrics.charmScore * 0.4 + 14 + r() * 10),
          68,
          99
        );
      }
    }

    const reading = `${pick(b.a, r)} ${pick(b.b, r)} ${pick(b.c, r)}`;
    return { id: partId, label, tag, score, reading };
  });

  // 3. 시간대별 오늘의 행운 타임라인 (아침 / 점심·오후 / 저녁 / 밤)
  const slotIds: TimeSlotId[] = ['morning', 'afternoon', 'evening', 'night'];
  const rawSlots = slotIds.map((slotId) => {
    const r = makeSaltedStream(baseSeed, `extra_slot_${slotId}`);
    const b = banks.timeSlots[slotId];
    const score = clamp(Math.round(72 + r() * 26), 70, 99);
    return {
      id: slotId,
      label: b.label,
      timeRange: b.timeRange,
      score,
      isGolden: false,
      summary: pick(b.summaries, r),
      detail: `${pick(b.openings, r)} ${pick(b.advices, r)}`,
    };
  });

  let bestSlotIdx = 0;
  for (let i = 1; i < rawSlots.length; i++) {
    if (rawSlots[i].score > rawSlots[bestSlotIdx].score) {
      bestSlotIdx = i;
    }
  }
  const timeSlots: TimeSlotFortune[] = rawSlots.map((slot, i) => ({
    ...slot,
    isGolden: i === bestSlotIdx,
  }));
  const goldenSlot = timeSlots[bestSlotIdx];
  const goldenTimeLabel = `${goldenSlot.label} (${goldenSlot.timeRange})`;

  // 4. 오늘의 귀인 & 궁합 & 행운의 방위 (정통 사주 삼합/육합 + 서양 별자리 궁합 + 오행 방위)
  const randCompat = makeSaltedStream(baseSeed, 'extra_compat');
  const bestEasternAllies = getBestEasternAllies(
    birthInfo.birthYear,
    birthInfo.birthMonth,
    birthInfo.birthDay,
    lang
  );
  const luckyDirection = getLuckyDirection(birthInfo.supportElement, lang);
  const rawBenefactor = pick(pools.benefactorTypes, randCompat);
  const benefactorSummary =
    lang === 'ko'
      ? rawBenefactor
      : rawBenefactor.charAt(0).toUpperCase() + rawBenefactor.slice(1);
  const benefactorTip = pick(pools.benefactorContexts, randCompat);

  // 5. 심층 3대 전략 (재물 포인트 / 대화 포인트 / 결정 타이밍)
  const stratIds: StrategyId[] = ['money', 'relation', 'decision'];
  const strategies: DeepStrategyItem[] = stratIds.map((stratId) => {
    const r = makeSaltedStream(baseSeed, `extra_strat_${stratId}`);
    const b = banks.strategies[stratId];
    return {
      id: stratId,
      title: b.title,
      highlight: pick(b.highlights, r),
      detail: `${pick(b.openings, r)} ${pick(b.insights, r)} ${pick(b.advices, r)}`,
    };
  });

  // 6. 행운의 음식(100종, 오행 맞춤 우선) · 행운의 소품(100종) · 오늘의 한 줄 지혜(1,000종)
  const randBonus = makeSaltedStream(baseSeed, 'extra_bonus_lucky');
  const alignedFoods = EXTRA_LUCKY_FOODS_100.filter(
    (f) => f.element === birthInfo.supportElement
  );
  const foodPool =
    randBonus() < 0.6 && alignedFoods.length > 0 ? alignedFoods : EXTRA_LUCKY_FOODS_100;
  const luckyFood = pick(foodPool, randBonus).names[lang];
  const luckyItem = pick(EXTRA_LUCKY_ITEMS_100, randBonus)[lang];
  const motto = `${pick(pools.mottoStarts, randBonus)} ${pick(pools.mottoEnds, randBonus)}`;

  return {
    lang,
    westernZodiac: {
      signName: western.signName,
      symbol: western.symbol,
      dateRange: western.dateRange,
      elementName: western.elementName,
      rulingPlanet: western.rulingPlanet,
      todayPlanet: western.todayPlanet,
      lunarPhase: western.lunarPhase,
      score: zodiacScore,
      reading: `${zOp} ${zTr} ${zAdv}`,
    },
    featureInsights,
    timeSlots,
    goldenTimeLabel,
    compatibility: {
      bestEasternAllies,
      bestWesternAllies: western.compatibleNames,
      luckyDirection,
      benefactorSummary,
      benefactorTip,
    },
    strategies,
    bonusLucky: {
      food: luckyFood,
      item: luckyItem,
      motto,
    },
  };
}
