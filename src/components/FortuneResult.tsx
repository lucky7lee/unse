import React, { useState, useRef, useMemo, useEffect } from 'react';
import {
  RotateCcw,
  Briefcase,
  Coins,
  Heart,
  GraduationCap,
  Smile,
  Sparkles,
  Activity,
  Home,
  Compass,
  Crown,
  ChevronRight,
} from 'lucide-react';
import { FortuneCategory, FortuneResultData, LanguageCode } from '../types/fortune';
import {
  ELEMENT_NAME_I18N,
  EXPRESSION_I18N,
  FACE_SHAPE_I18N,
  UI_TEXT,
  localizeGender,
} from '../lib/i18n';
import { generateExtraFortune } from '../lib/extraFortuneGenerator';
import { ExtraFortuneSection } from './ExtraFortuneSection';

interface FortuneResultProps {
  lang: LanguageCode;
  fortune: FortuneResultData;
  onRescan: () => void;
  onGoHome: () => void;
}

const CATEGORY_ICONS: Record<FortuneCategory['id'], React.ReactNode> = {
  business: <Briefcase size={18} color="#2f5f8f" />,
  wealth: <Coins size={18} color="#b77e22" />,
  love: <Heart size={18} color="#b84b65" />,
  study: <GraduationCap size={18} color="#6b529e" />,
  health: <Activity size={18} color="#2b6e5e" />,
};

const CATEGORY_COLORS: Record<FortuneCategory['id'], string> = {
  business: '#2f5f8f',
  wealth: '#b77e22',
  love: '#b84b65',
  study: '#6b529e',
  health: '#2b6e5e',
};

const METER_LABELS_I18N: Record<LanguageCode, { smile: string; vitality: string; balance: string }> = {
  ko: { smile: '미소', vitality: '활력', balance: '균형' },
  en: { smile: 'Smile', vitality: 'Vitality', balance: 'Balance' },
  es: { smile: 'Sonrisa', vitality: 'Vitalidad', balance: 'Armonía' },
  fr: { smile: 'Sourire', vitality: 'Vitalité', balance: 'Équilibre' },
  ru: { smile: 'Улыбка', vitality: 'Тонус', balance: 'Баланс' },
};

export const FortuneResult: React.FC<FortuneResultProps> = ({
  lang,
  fortune,
  onRescan,
  onGoHome,
}) => {
  const t = UI_TEXT[lang];
  const { user, zodiac, metrics, myeongri, scanMode } = fortune;
  const isNoScan = scanMode === 'no-scan';

  // 두 손가락 핀치 줌(Pinch-to-zoom) 글자 크기 동적 조절 상태 (안내 UI 없이 제스처로만 동작)
  const [fontScale, setFontScale] = useState<number>(1.0);
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartScaleRef = useRef<number>(1.0);

  // 추가 상세 운세 열림 상태 (향후 AdMob 보상형 광고 완료 콜백 연결 지점)
  const [showExtra, setShowExtra] = useState<boolean>(false);
  const extraAnchorRef = useRef<HTMLDivElement>(null);

  // 새로운 스캔/조회 시 추가 상세 운세 버튼 초기화 (단순 언어 전환 시에는 열림 상태 유지)
  useEffect(() => {
    setShowExtra(false);
  }, [metrics.capturedAt, scanMode]);

  const extraFortune = useMemo(
    () => (showExtra ? generateExtraFortune(fortune, lang) : null),
    [showExtra, fortune, lang]
  );

  const handleOpenExtraFortune = () => {
    // TODO: 향후 AdMob 보상형 광고 연동 시, 광고 시청 완료(onUserEarnedReward) 콜백 안에서 setShowExtra(true) 호출
    setShowExtra(true);
    window.setTimeout(() => {
      extraAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      pinchStartDistRef.current = dist;
      pinchStartScaleRef.current = fontScale;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartDistRef.current !== null && pinchStartDistRef.current > 10) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const ratio = dist / pinchStartDistRef.current;
      // 0.85배(85%)부터 1.7배(170%)까지 유연하게 글자 크기 확대/축소
      const nextScale = Math.min(1.7, Math.max(0.85, pinchStartScaleRef.current * ratio));
      setFontScale(Number(nextScale.toFixed(2)));
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length < 2) {
      pinchStartDistRef.current = null;
    }
  };

  const localizedElement = ELEMENT_NAME_I18N[lang][myeongri.element];
  const localizedFaceShape = FACE_SHAPE_I18N[lang][metrics.faceShape];
  const localizedExpression = EXPRESSION_I18N[lang][metrics.expression];

  return (
    <main
      className="result-wrap"
      style={
        {
          gap: 14,
          '--fortune-font-scale': fontScale,
        } as React.CSSProperties
      }
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. 상단 사용자 프로필 & 오늘 운세 메인 카드 */}
      <section
        className="gold-card"
        style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '18px 16px' }}
      >
        {/* 상단 프로필 및 일진 바 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            borderBottom: '1px solid #e7dcc7',
            paddingBottom: 10,
            gap: 8,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 6,
              fontSize: 13,
              color: 'var(--ink-primary)',
            }}
          >
            <Sparkles size={14} color="#b5332a" style={{ flexShrink: 0 }} />
            <strong style={{ fontSize: 14.5, color: 'var(--ink-primary)' }}>
              {t.formatUserName(user.name)}
            </strong>
            <span style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
              ({localizeGender(user.gender, lang)} · {zodiac})
            </span>
          </div>

          <span className="oriental-date-seal">
            {myeongri.dateText} · {isNoScan ? t.modeTagSaju : t.modeTagFace}
          </span>
        </div>

        {/* 중앙 비주얼: 사진(또는 사주엠블럼) & 종합 점수 듀얼 배치 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
            padding: '4px 0 8px',
          }}
        >
          {/* 얼굴 스냅샷 또는 사주 엠블럼 (금박 이중 링 메달리온) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div className="face-medallion-ring">
              {!isNoScan && metrics.snapshotDataUrl ? (
                <img
                  src={metrics.snapshotDataUrl}
                  alt={t.badgeFaceLabel}
                  style={{
                    width: 74,
                    height: 74,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid var(--gold-main)',
                    display: 'block',
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 74,
                    height: 74,
                    borderRadius: '50%',
                    background:
                      'radial-gradient(circle, #fbf3e2, #efe2c8)',
                    border: '2px solid var(--gold-main)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Compass size={30} color="#b5332a" />
                </div>
              )}
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-secondary)' }}>
              {isNoScan ? t.badgeSajuLabel : t.badgeFaceLabel}
            </span>
          </div>

          {/* 중앙 연결 장식선 */}
          <div
            style={{
              width: 1,
              height: 52,
              background:
                'linear-gradient(180deg, rgba(183, 137, 50, 0.08), rgba(183, 137, 50, 0.45), rgba(183, 137, 50, 0.08))',
            }}
          />

          {/* 종합 점수 SVG 원형 프로그레스 게이지 */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div className="score-gauge-wrap">
              <svg width="82" height="82" viewBox="0 0 82 82" className="score-gauge-svg">
                <defs>
                  <linearGradient id="scoreRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c94338" />
                    <stop offset="55%" stopColor="#b5332a" />
                    <stop offset="100%" stopColor="#c49435" />
                  </linearGradient>
                </defs>
                <circle
                  cx="41"
                  cy="41"
                  r="35"
                  fill="#fffdf8"
                  stroke="#e7dac2"
                  strokeWidth="5.5"
                />
                <circle
                  cx="41"
                  cy="41"
                  r="35"
                  fill="none"
                  stroke="url(#scoreRingGrad)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 35}
                  strokeDashoffset={
                    2 * Math.PI * 35 * (1 - Math.min(100, Math.max(0, fortune.overallScore)) / 100)
                  }
                  transform="rotate(-90 41 41)"
                />
              </svg>
              <div className="score-gauge-inner">
                <span
                  style={{
                    fontSize: 27,
                    fontWeight: 800,
                    color: '#b5332a',
                    lineHeight: 1,
                  }}
                >
                  {fortune.overallScore}
                </span>
                <span
                  style={{
                    fontSize: 9.5,
                    color: 'var(--ink-secondary)',
                    marginTop: 2,
                    fontWeight: 600,
                  }}
                >
                  {t.todayScoreLabel}
                </span>
              </div>
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-secondary)' }}>{t.outOf100}</span>
          </div>
        </div>

        {/* 타이틀 (중앙 집중 레이아웃) */}
        <div style={{ textAlign: 'center', padding: '0 4px 2px' }}>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: `calc(${lang === 'ko' ? 21 : 19.5}px * var(--fortune-font-scale, 1))`,
              lineHeight: 1.38,
              color: 'var(--ink-primary)',
              margin: 0,
            }}
          >
            {fortune.title}
          </h1>
        </div>

        {/* 총운 분석 내용 박스 */}
        <div className="oriental-reading-box">
          <div
            style={{
              fontSize: 11.8,
              fontWeight: 700,
              color: 'var(--vermilion)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              letterSpacing: '0.02em',
            }}
          >
            <span>✦</span>
            <span>{t.overallReadingTitle}</span>
          </div>
          <p
            style={{
              margin: 0,
              fontSize: 'calc(13.8px * var(--fortune-font-scale, 1))',
              lineHeight: 1.72,
              color: 'var(--ink-primary)',
            }}
          >
            {fortune.overallReading}
          </p>
        </div>
      </section>

      {/* 2. 오늘 얼굴 표정 또는 사주 기운 상태 요약 카드 */}
      <section className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {isNoScan ? (
            <Compass size={16} color="#b5332a" style={{ flexShrink: 0 }} />
          ) : (
            <Smile size={16} color="#b5332a" style={{ flexShrink: 0 }} />
          )}
          <strong
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 15.5,
              letterSpacing: '0.02em',
              color: 'var(--ink-primary)',
            }}
          >
            {isNoScan ? t.faceCardTitleNoScan : t.faceCardTitleScan}
          </strong>
        </div>

        <div className="tag-row">
          {isNoScan ? (
            <>
              <span className="tag-pill">{t.tagDayPillar(myeongri.dayGanji)}</span>
              <span className="tag-pill">{t.tagElement(localizedElement)}</span>
              <span className="tag-pill">{t.tagEnergy(myeongri.elementKeyword)}</span>
            </>
          ) : (
            <>
              <span className="tag-pill">{t.tagSmile(metrics.smileScore)}</span>
              <span className="tag-pill">{t.tagFaceShape(localizedFaceShape)}</span>
              <span className="tag-pill">{localizedExpression}</span>
            </>
          )}
        </div>

        {/* 얼굴 스캔 시 3대 관상 지수 시각 바 (미소 · 활력 · 균형) */}
        {!isNoScan && (
          <div className="physiognomy-meter-grid">
            <div className="physiognomy-meter-item">
              <div className="physiognomy-meter-head">
                <span>{METER_LABELS_I18N[lang].smile}</span>
                <strong style={{ color: '#b77e22' }}>{metrics.smileScore}%</strong>
              </div>
              <div className="physiognomy-meter-track">
                <div
                  className="physiognomy-meter-fill"
                  style={{
                    width: `${Math.min(100, Math.max(8, metrics.smileScore))}%`,
                    background: 'linear-gradient(90deg, #c99430, #dfa941)',
                  }}
                />
              </div>
            </div>
            <div className="physiognomy-meter-item">
              <div className="physiognomy-meter-head">
                <span>{METER_LABELS_I18N[lang].vitality}</span>
                <strong style={{ color: '#2b6e5e' }}>{metrics.vitalityScore}%</strong>
              </div>
              <div className="physiognomy-meter-track">
                <div
                  className="physiognomy-meter-fill"
                  style={{
                    width: `${Math.min(100, Math.max(8, metrics.vitalityScore))}%`,
                    background: 'linear-gradient(90deg, #2b6e5e, #489784)',
                  }}
                />
              </div>
            </div>
            <div className="physiognomy-meter-item">
              <div className="physiognomy-meter-head">
                <span>{METER_LABELS_I18N[lang].balance}</span>
                <strong style={{ color: '#2f5f8f' }}>{metrics.symmetryScore}%</strong>
              </div>
              <div className="physiognomy-meter-track">
                <div
                  className="physiognomy-meter-fill"
                  style={{
                    width: `${Math.min(100, Math.max(8, metrics.symmetryScore))}%`,
                    background: 'linear-gradient(90deg, #2f5f8f, #5284b5)',
                  }}
                />
              </div>
            </div>
          </div>
        )}

        <p
          style={{
            margin: 0,
            fontSize: 'calc(13.5px * var(--fortune-font-scale, 1))',
            lineHeight: 1.62,
            color: 'var(--text-secondary)',
          }}
        >
          {fortune.faceReading}
        </p>

        {fortune.faceHighlights && fortune.faceHighlights.length > 0 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              background: 'var(--bg-parchment)',
              border: '1px solid #e4d7be',
              borderRadius: 12,
              padding: '10px 12px',
              marginTop: 2,
            }}
          >
            {fortune.faceHighlights.map((hl, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 6,
                  fontSize: 'calc(12.6px * var(--fortune-font-scale, 1))',
                  lineHeight: 1.52,
                  color: '#4f3f26',
                }}
              >
                <span style={{ color: '#b5332a' }}>✦</span>
                <span>{hl}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. 5대 핵심 운세 (사업, 재물, 연애, 학업, 건강) */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {fortune.categories.map((cat) => {
          const icon = CATEGORY_ICONS[cat.id] || <Sparkles size={18} />;
          const color = CATEGORY_COLORS[cat.id] || '#fbbf24';

          return (
            <article
              className="cat-card result-card-enter"
              key={cat.id}
              style={{ borderLeft: `3px solid ${color}` }}
            >
              <div className="cat-head">
                <div className="cat-title" style={{ color }}>
                  {icon}
                  <span>{cat.title}</span>
                </div>
                <span className="cat-score-pill" style={{ color, flexShrink: 0 }}>
                  {t.scoreUnit(cat.score)}
                </span>
              </div>
              <div className="cat-bar-track" aria-hidden="true">
                <div
                  className="cat-bar-fill"
                  style={{
                    width: `${Math.min(100, Math.max(10, cat.score))}%`,
                    background: `linear-gradient(90deg, ${color}88, ${color})`,
                  }}
                />
              </div>
              <strong
                style={{
                  fontSize: 'calc(14.2px * var(--fortune-font-scale, 1))',
                  color: 'var(--ink-primary)',
                  lineHeight: 1.45,
                }}
              >
                {cat.summary}
              </strong>
              <p
                style={{
                  margin: 0,
                  fontSize: 'calc(13.5px * var(--fortune-font-scale, 1))',
                  lineHeight: 1.65,
                  color: 'var(--text-secondary)',
                }}
              >
                {cat.detail}
              </p>
            </article>
          );
        })}
      </section>

      {/* 4. 오늘의 행운 팁 */}
      <section className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={16} color="#b5332a" style={{ flexShrink: 0 }} />
          <strong
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 15.5,
              letterSpacing: '0.02em',
              color: 'var(--ink-primary)',
            }}
          >
            {t.luckyTipsTitle}
          </strong>
        </div>

        <div className="lucky-grid">
          <div className="lucky-box">
            <span>{t.luckyColorLabel}</span>
            <strong
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                lineHeight: 1.35,
              }}
            >
              <i
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: fortune.lucky.colorHex,
                  boxShadow: `0 0 0 2px rgba(31, 27, 23, 0.14)`,
                  border: '1.5px solid #ffffff',
                  display: 'inline-block',
                  flexShrink: 0,
                }}
              />
              <span>{fortune.lucky.color}</span>
            </strong>
          </div>
          <div className="lucky-box">
            <span>{t.luckyNumberLabel}</span>
            <strong>{fortune.lucky.number}</strong>
          </div>
          <div className="lucky-box lucky-box-action" style={{ gridColumn: '1 / -1' }}>
            <span>{t.luckyActionLabel}</span>
            <strong
              style={{
                fontSize: 'calc(13.5px * var(--fortune-font-scale, 1))',
                lineHeight: 1.5,
                display: 'block',
              }}
            >
              {fortune.lucky.action}
            </strong>
          </div>
          <div className="lucky-box lucky-box-caution" style={{ gridColumn: '1 / -1' }}>
            <span>{t.luckyCautionLabel}</span>
            <strong
              style={{
                color: '#9e261d',
                fontSize: 'calc(13.5px * var(--fortune-font-scale, 1))',
                lineHeight: 1.5,
                display: 'block',
              }}
            >
              {fortune.lucky.caution}
            </strong>
          </div>
        </div>
      </section>

      {/* 5. 추가 상세 운세 섹션 또는 눈에 띄는 열기 버튼 (향후 AdMob 보상형 광고 버튼 영역) */}
      <div ref={extraAnchorRef} style={{ scrollMarginTop: 72 }}>
        {!showExtra ? (
          <button
            type="button"
            className="btn-extra-fortune"
            onClick={handleOpenExtraFortune}
          >
            <div className="btn-extra-top">
              <Crown size={19} color="#fef08a" style={{ flexShrink: 0 }} />
              <span>{t.btnExtraFortune}</span>
              <ChevronRight size={18} color="#fef08a" style={{ flexShrink: 0 }} />
            </div>
            <span className="btn-extra-sub">{t.btnExtraFortuneSub}</span>
          </button>
        ) : (
          extraFortune && (
            <ExtraFortuneSection lang={lang} extra={extraFortune} isNoScan={isNoScan} />
          )
        )}
      </div>

      {/* 6. 하단 버튼 (처음(메인)으로 / 다시 스캔하기) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 10, marginTop: 4 }}>
        <button
          type="button"
          className="btn-gold"
          onClick={onGoHome}
          style={{ padding: '14px 10px', fontSize: lang === 'ko' ? 14 : 13, lineHeight: 1.25 }}
        >
          <Home size={16} style={{ flexShrink: 0 }} />
          <span>{t.btnGoHome}</span>
        </button>

        <button
          type="button"
          className="btn-secondary"
          onClick={onRescan}
          style={{ padding: '14px 10px', fontSize: lang === 'ko' ? 14 : 13, lineHeight: 1.25 }}
        >
          <RotateCcw size={16} style={{ flexShrink: 0 }} />
          <span>{isNoScan ? t.btnViewAgain : t.btnRescan}</span>
        </button>
      </div>
    </main>
  );
};
