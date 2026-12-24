import React from 'react';
import {
  Clock,
  Compass,
  Crown,
  Eye,
  Gem,
  MessageCircleHeart,
  MoonStar,
  Quote,
  Scale,
  Sparkles,
  Sun,
  Sunset,
  Moon,
  Users,
  Utensils,
  Wallet,
} from 'lucide-react';
import { ExtraFortuneData, LanguageCode } from '../types/fortune';
import { UI_TEXT } from '../lib/i18n';

interface ExtraFortuneSectionProps {
  lang: LanguageCode;
  extra: ExtraFortuneData;
  isNoScan: boolean;
}

const TIME_ICONS: Record<string, React.ReactNode> = {
  morning: <Sun size={15} color="#b77e22" />,
  afternoon: <Sparkles size={15} color="#2f5f8f" />,
  evening: <Sunset size={15} color="#b84b65" />,
  night: <Moon size={15} color="#6b529e" />,
};

const STRATEGY_ICONS: Record<string, React.ReactNode> = {
  money: <Wallet size={17} color="#b77e22" />,
  relation: <MessageCircleHeart size={17} color="#b84b65" />,
  decision: <Scale size={17} color="#2b6e5e" />,
};

const STRATEGY_COLORS: Record<string, string> = {
  money: '#b77e22',
  relation: '#b84b65',
  decision: '#2b6e5e',
};

const PART_COLORS: Record<string, string> = {
  upper: '#6b529e',
  eyes: '#2f5f8f',
  nose: '#b77e22',
  lower: '#b84b65',
};

export const ExtraFortuneSection: React.FC<ExtraFortuneSectionProps> = ({
  lang,
  extra,
  isNoScan,
}) => {
  const t = UI_TEXT[lang];
  const { westernZodiac, featureInsights, timeSlots, goldenTimeLabel, compatibility, strategies, bonusLucky } =
    extra;

  return (
    <div className="extra-fortune-wrap result-card-enter">
      {/* 상단 프리미엄 디바이더 헤더 */}
      <div className="extra-section-banner">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <Crown size={16} color="#fae49e" style={{ flexShrink: 0 }} />
          <strong>{t.extraHeaderTitle}</strong>
        </div>
        <span>{t.extraHeaderSub}</span>
      </div>

      {/* 1. 부위별 정밀 관상 / 사주 4대 기질 심층 리포트 */}
      <section className="extra-card">
        <div className="extra-card-head">
          <div className="extra-card-title" style={{ color: '#2f5f8f' }}>
            <Eye size={17} style={{ flexShrink: 0 }} />
            <span>{isNoScan ? t.extraFeatureTitleNoScan : t.extraFeatureTitleScan}</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {featureInsights.map((part) => {
            const color = PART_COLORS[part.id] || '#fbbf24';
            return (
              <div key={part.id} className="extra-sub-box">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <strong
                    style={{
                      fontSize: 'calc(13.8px * var(--fortune-font-scale, 1))',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {part.label}
                  </strong>
                  <span style={{ fontSize: 12, fontWeight: 700, color }}>
                    {t.scoreUnit(part.score)}
                  </span>
                </div>

                <div className="cat-bar-track" style={{ margin: '2px 0' }} aria-hidden="true">
                  <div
                    className="cat-bar-fill"
                    style={{
                      width: `${Math.min(100, Math.max(12, part.score))}%`,
                      background: `linear-gradient(90deg, ${color}88, ${color})`,
                    }}
                  />
                </div>

                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 600,
                    color: '#7a591a',
                  }}
                >
                  ✦ {part.tag}
                </span>

                <p
                  style={{
                    margin: 0,
                    fontSize: 'calc(13px * var(--fortune-font-scale, 1))',
                    lineHeight: 1.62,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {part.reading}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. 시간대별 오늘의 행운 타임라인 (골든 타임 강조) */}
      <section className="extra-card">
        <div className="extra-card-head">
          <div className="extra-card-title" style={{ color: '#b77e22' }}>
            <Clock size={17} style={{ flexShrink: 0 }} />
            <span>{t.extraTimeTitle}</span>
          </div>
        </div>

        <div className="golden-time-banner">
          <Sparkles size={14} color="#b5332a" style={{ flexShrink: 0 }} />
          <span>
            {t.extraGoldenTimePrefix}: <strong>{goldenTimeLabel}</strong>
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {timeSlots.map((slot) => (
            <div
              key={slot.id}
              className={`extra-sub-box ${slot.isGolden ? 'is-golden-slot' : ''}`}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  {TIME_ICONS[slot.id]}
                  <strong
                    style={{
                      fontSize: 'calc(13.8px * var(--fortune-font-scale, 1))',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {slot.label}
                  </strong>
                  <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                    {slot.timeRange}
                  </span>
                  {slot.isGolden && (
                    <span className="golden-pill-tag">{t.extraGoldenBadge}</span>
                  )}
                </div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: slot.isGolden ? '#b5332a' : '#8a621c',
                  }}
                >
                  {t.scoreUnit(slot.score)}
                </span>
              </div>

              <strong
                style={{
                  fontSize: 'calc(13.2px * var(--fortune-font-scale, 1))',
                  color: '#6b4b12',
                  lineHeight: 1.45,
                }}
              >
                {slot.summary}
              </strong>
              <p
                style={{
                  margin: 0,
                  fontSize: 'calc(12.8px * var(--fortune-font-scale, 1))',
                  lineHeight: 1.6,
                  color: 'var(--text-secondary)',
                }}
              >
                {slot.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 오늘의 귀인 · 띠/별자리 궁합 · 행운의 방위 */}
      <section className="extra-card">
        <div className="extra-card-head">
          <div className="extra-card-title" style={{ color: '#b84b65' }}>
            <Users size={17} style={{ flexShrink: 0 }} />
            <span>{t.extraCompatTitle}</span>
          </div>
        </div>

        <div className="lucky-grid">
          <div className="lucky-box">
            <span>{t.extraEasternAlliesLabel}</span>
            <strong style={{ lineHeight: 1.4, display: 'block' }}>
              {compatibility.bestEasternAllies.join(' · ')}
            </strong>
          </div>
          <div className="lucky-box">
            <span>{t.extraWesternAlliesLabel}</span>
            <strong style={{ lineHeight: 1.4, display: 'block' }}>
              {compatibility.bestWesternAllies.join(' · ')}
            </strong>
          </div>
          <div className="lucky-box" style={{ gridColumn: '1 / -1' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Compass size={12} color="#b5332a" />
              {t.extraDirectionLabel}
            </span>
            <strong
              style={{
                fontSize: 'calc(13.3px * var(--fortune-font-scale, 1))',
                lineHeight: 1.45,
                display: 'block',
              }}
            >
              {compatibility.luckyDirection}
            </strong>
          </div>
          <div className="lucky-box" style={{ gridColumn: '1 / -1' }}>
            <span>{t.extraBenefactorLabel}</span>
            <strong
              style={{
                color: '#8f241d',
                fontSize: 'calc(13.8px * var(--fortune-font-scale, 1))',
                lineHeight: 1.45,
                display: 'block',
                marginBottom: 4,
              }}
            >
              {compatibility.benefactorSummary}
            </strong>
            <p
              style={{
                margin: 0,
                fontSize: 'calc(12.8px * var(--fortune-font-scale, 1))',
                lineHeight: 1.58,
                color: 'var(--text-secondary)',
              }}
            >
              {compatibility.benefactorTip}
            </p>
          </div>
        </div>
      </section>

      {/* 5. 심층 3대 전략 (재물 포인트 / 대화 포인트 / 결정 타이밍) */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {strategies.map((item) => {
          const color = STRATEGY_COLORS[item.id] || '#fbbf24';
          return (
            <article key={item.id} className="extra-card">
              <div className="extra-card-title" style={{ color }}>
                {STRATEGY_ICONS[item.id]}
                <span>{item.title}</span>
              </div>
              <strong
                style={{
                  fontSize: 'calc(14px * var(--fortune-font-scale, 1))',
                  color: 'var(--ink-primary)',
                  lineHeight: 1.45,
                }}
              >
                {item.highlight}
              </strong>
              <p
                style={{
                  margin: 0,
                  fontSize: 'calc(13.2px * var(--fortune-font-scale, 1))',
                  lineHeight: 1.65,
                  color: 'var(--text-secondary)',
                }}
              >
                {item.detail}
              </p>
            </article>
          );
        })}
      </section>

      {/* 6. 행운 음식 · 행운 소품 · 오늘의 한 줄 지혜 */}
      <section className="extra-card extra-motto-card">
        <div className="extra-card-title" style={{ color: '#8a621c' }}>
          <Gem size={17} style={{ flexShrink: 0 }} />
          <span>{t.extraBonusLuckyTitle}</span>
        </div>

        <div className="lucky-grid">
          <div className="lucky-box">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Utensils size={11} color="#2b6e5e" />
              {t.extraLuckyFoodLabel}
            </span>
            <strong
              style={{
                fontSize: 'calc(13.2px * var(--fortune-font-scale, 1))',
                lineHeight: 1.4,
                display: 'block',
              }}
            >
              {bonusLucky.food}
            </strong>
          </div>
          <div className="lucky-box">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Gem size={11} color="#6b529e" />
              {t.extraLuckyItemLabel}
            </span>
            <strong
              style={{
                fontSize: 'calc(13.2px * var(--fortune-font-scale, 1))',
                lineHeight: 1.4,
                display: 'block',
              }}
            >
              {bonusLucky.item}
            </strong>
          </div>
        </div>

        <div className="extra-motto-box">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              fontSize: 11.5,
              fontWeight: 700,
              color: 'var(--vermilion)',
              letterSpacing: '0.03em',
            }}
          >
            <Quote size={13} />
            <span>{t.extraMottoLabel}</span>
          </div>
          <p
            style={{
              margin: '2px 0 0',
              fontFamily: 'var(--font-serif)',
              fontSize: 'calc(15.2px * var(--fortune-font-scale, 1))',
              lineHeight: 1.68,
              color: 'var(--ink-primary)',
              textAlign: 'center',
            }}
          >
            “{bonusLucky.motto}”
          </p>
        </div>
      </section>

      {/* 6. 서양 별자리(12궁) & 천체 운세 */}
      <section className="extra-card">
        <div className="extra-card-head">
          <div className="extra-card-title" style={{ color: '#6b529e' }}>
            <MoonStar size={17} style={{ flexShrink: 0 }} />
            <span>{t.extraZodiacTitle}</span>
          </div>
          <span className="cat-score-pill" style={{ color: '#6b529e', flexShrink: 0 }}>
            {t.scoreUnit(westernZodiac.score)}
          </span>
        </div>

        <div className="zodiac-hero-row">
          <div className="zodiac-symbol-badge" aria-hidden="true">
            {westernZodiac.symbol}
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
              <strong
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'calc(17px * var(--fortune-font-scale, 1))',
                  color: 'var(--ink-primary)',
                }}
              >
                {westernZodiac.signName}
              </strong>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                {westernZodiac.dateRange}
              </span>
            </div>
            <div className="tag-row" style={{ marginTop: 6 }}>
              <span className="tag-pill">{westernZodiac.elementName}</span>
              <span className="tag-pill">{t.extraRulingPlanet(westernZodiac.rulingPlanet)}</span>
              <span className="tag-pill">{westernZodiac.todayPlanet}</span>
            </div>
          </div>
        </div>

        <div className="extra-lunar-pill">
          <Moon size={13} color="#b5332a" style={{ flexShrink: 0 }} />
          <span>{t.extraLunarLabel(westernZodiac.lunarPhase)}</span>
        </div>

        <p
          style={{
            margin: 0,
            fontSize: 'calc(13.5px * var(--fortune-font-scale, 1))',
            lineHeight: 1.68,
            color: 'var(--text-secondary)',
          }}
        >
          {westernZodiac.reading}
        </p>
      </section>
    </div>
  );
};
