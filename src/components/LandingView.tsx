import React, { useRef, useState, useEffect } from 'react';
import {
  Camera,
  ImagePlus,
  ShieldCheck,
  Sparkles,
  Calendar,
  User,
  Users,
  Wand2,
  AlertCircle,
} from 'lucide-react';
import { LanguageCode, MyeongriDay, UserProfile } from '../types/fortune';
import { UI_TEXT } from '../lib/i18n';

interface LandingViewProps {
  lang: LanguageCode;
  myeongri: MyeongriDay;
  user: UserProfile;
  onChangeUser: (next: UserProfile) => void;
  onStartCamera: () => void;
  onUploadPhoto: (file: File) => void;
  onNoScan: () => void;
  isPhotoAnalyzing: boolean;
  photoError: string | null;
}

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: CURRENT_YEAR - 1920 + 1 }, (_, i) => CURRENT_YEAR - i);
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

export const LandingView: React.FC<LandingViewProps> = ({
  lang,
  myeongri,
  user,
  onChangeUser,
  onStartCamera,
  onUploadPhoto,
  onNoScan,
  isPhotoAnalyzing,
  photoError,
}) => {
  const t = UI_TEXT[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [validationErrorKey, setValidationErrorKey] = useState<'name' | 'birth' | null>(null);

  // user.birthDate ("YYYY-MM-DD")를 년, 월, 일로 분해
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedDay, setSelectedDay] = useState('');

  useEffect(() => {
    if (user.birthDate) {
      const parts = user.birthDate.split('-');
      if (parts.length === 3) {
        setSelectedYear(parts[0]);
        setSelectedMonth(String(Number(parts[1])));
        setSelectedDay(String(Number(parts[2])));
      }
    }
  }, [user.birthDate]);

  // 선택된 년/월에 따른 일수 계산 (윤년 등 자동 반영)
  const maxDays =
    selectedYear && selectedMonth
      ? new Date(Number(selectedYear), Number(selectedMonth), 0).getDate()
      : 31;
  const days = Array.from({ length: maxDays }, (_, i) => i + 1);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValidationErrorKey(null);
    onChangeUser({ ...user, name: e.target.value });
  };

  const handleGenderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChangeUser({ ...user, gender: e.target.value as '남성' | '여성' });
  };

  const handleBirthChange = (y: string, m: string, d: string) => {
    setValidationErrorKey(null);
    setSelectedYear(y);
    setSelectedMonth(m);

    // 변경된 월의 최대 일수보다 현재 선택된 일이 크면 보정
    let validDay = d;
    if (y && m && d) {
      const limit = new Date(Number(y), Number(m), 0).getDate();
      if (Number(d) > limit) {
        validDay = String(limit);
      }
    }
    setSelectedDay(validDay);

    if (y && m && validDay) {
      const formatted = `${y}-${String(m).padStart(2, '0')}-${String(validDay).padStart(2, '0')}`;
      onChangeUser({ ...user, birthDate: formatted });
    } else {
      onChangeUser({ ...user, birthDate: '' });
    }
  };

  const validateAndProceed = (action: () => void) => {
    if (!user.name.trim()) {
      setValidationErrorKey('name');
      nameInputRef.current?.focus();
      return;
    }
    if (!selectedYear || !selectedMonth || !selectedDay || !user.birthDate) {
      setValidationErrorKey('birth');
      return;
    }
    setValidationErrorKey(null);
    action();
  };

  const handleStartCameraClick = () => {
    validateAndProceed(onStartCamera);
  };

  const handleUploadPhotoClick = () => {
    validateAndProceed(() => {
      fileInputRef.current?.click();
    });
  };

  const handleNoScanClick = () => {
    validateAndProceed(onNoScan);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadPhoto(file);
      e.target.value = '';
    }
  };

  const validationMessage =
    validationErrorKey === 'name'
      ? t.valNameRequired
      : validationErrorKey === 'birth'
      ? t.valBirthRequired
      : null;

  return (
    <main className="landing-wrap" style={{ gap: 20 }}>
      {/* 상단 날짜 및 헤더 */}
      <div className="landing-hero">
        <div className="day-badge" style={{ marginBottom: 14 }}>
          <Sparkles size={13} style={{ flexShrink: 0 }} />
          <span>{t.todayBadge(myeongri.dateText)}</span>
        </div>

        <h1
          className="hero-title"
          style={{
            fontSize: lang === 'ko' ? 30 : 25.5,
            margin: '0 0 8px',
          }}
        >
          {t.appTitle}
        </h1>
        <p className="hero-sub" style={{ fontSize: 13.5 }}>
          {t.heroSubLine1}
          <br />
          {t.heroSubLine2}
        </p>
        <div className="oriental-divider" aria-hidden="true">
          <span className="oriental-divider-mark" />
        </div>
      </div>

      {/* 정보 입력 및 스캔 시작 카드 */}
      <div className="gold-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* 성명 & 성별 행 (가로 나란히 배치) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(96px, 112px)',
            gap: 8,
          }}
        >
          {/* 성명 입력 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
            <label
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--gold-light)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <User size={15} style={{ flexShrink: 0 }} />
              <span>{t.nameLabel}</span>
            </label>
            <input
              ref={nameInputRef}
              type="text"
              className="input-field"
              placeholder={t.namePlaceholder}
              value={user.name}
              onChange={handleNameChange}
              maxLength={24}
            />
          </div>

          {/* 성별 선택 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
            <label
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--gold-light)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Users size={15} style={{ flexShrink: 0 }} />
              <span>{t.genderLabel}</span>
            </label>
            <select
              className="input-field birth-select"
              value={user.gender || '남성'}
              onChange={handleGenderChange}
              aria-label={t.genderAria}
              style={{ padding: '12px 24px 12px 10px', height: '100%' }}
            >
              <option value="남성">{t.genderMale}</option>
              <option value="여성">{t.genderFemale}</option>
            </select>
          </div>
        </div>

        {/* 생년월일 콤보 박스 (년, 월, 일) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--gold-light)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Calendar size={15} style={{ flexShrink: 0 }} />
            <span>{t.birthDateLabel}</span>
          </label>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(86px, 110px) minmax(72px, 88px) minmax(66px, 82px)',
              gap: 8,
              maxWidth: '100%',
            }}
          >
            {/* 년도 선택 콤보 박스 */}
            <select
              className="input-field birth-select"
              style={{ minWidth: 0 }}
              value={selectedYear}
              onChange={(e) => handleBirthChange(e.target.value, selectedMonth, selectedDay)}
              aria-label={t.yearAria}
            >
              <option value="">{t.yearPlaceholder}</option>
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {t.formatYearOption(y)}
                </option>
              ))}
            </select>

            {/* 월 선택 콤보 박스 */}
            <select
              className="input-field birth-select"
              style={{ minWidth: 0 }}
              value={selectedMonth}
              onChange={(e) => handleBirthChange(selectedYear, e.target.value, selectedDay)}
              aria-label={t.monthAria}
            >
              <option value="">{t.monthPlaceholder}</option>
              {MONTHS.map((m) => (
                <option key={m} value={m}>
                  {t.formatMonthOption(m)}
                </option>
              ))}
            </select>

            {/* 일 선택 콤보 박스 */}
            <select
              className="input-field birth-select"
              style={{ minWidth: 0 }}
              value={selectedDay}
              onChange={(e) => handleBirthChange(selectedYear, selectedMonth, e.target.value)}
              aria-label={t.dayAria}
            >
              <option value="">{t.dayPlaceholder}</option>
              {days.map((d) => (
                <option key={d} value={d}>
                  {t.formatDayOption(d)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 유효성 검사 에러 메시지 */}
        {validationMessage && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              borderRadius: 12,
              padding: '10px 12px',
              fontSize: 13,
              color: '#fca5a5',
            }}
          >
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{validationMessage}</span>
          </div>
        )}

        {photoError && (
          <p
            style={{
              margin: '0',
              fontSize: 12.5,
              color: '#fca5a5',
              textAlign: 'center',
            }}
          >
            {photoError}
          </p>
        )}

        {/* 메인 얼굴 스캔 버튼 */}
        <button
          type="button"
          className="btn-gold"
          onClick={handleStartCameraClick}
          disabled={isPhotoAnalyzing}
          style={{ marginTop: 4, fontSize: lang === 'ko' ? 15.5 : 14, padding: '15px 14px' }}
        >
          <Camera size={19} style={{ flexShrink: 0 }} />
          <span>{t.btnStartScan}</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 8 }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={handleUploadPhotoClick}
            disabled={isPhotoAnalyzing}
            style={{ padding: '12px 8px', fontSize: lang === 'ko' ? 13 : 12.2, lineHeight: 1.28 }}
          >
            <ImagePlus size={15} style={{ flexShrink: 0 }} />
            <span>{isPhotoAnalyzing ? t.btnAnalyzing : t.btnUploadPhoto}</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={handleNoScanClick}
            disabled={isPhotoAnalyzing}
            style={{ padding: '12px 8px', fontSize: lang === 'ko' ? 13 : 12.2, lineHeight: 1.28 }}
          >
            <Wand2 size={15} style={{ flexShrink: 0 }} />
            <span>{t.btnNoScan}</span>
          </button>
        </div>
      </div>

      {/* 하단 보안 안내 */}
      <div
        style={{
          fontSize: 11.6,
          lineHeight: 1.55,
          color: '#cbd5e1',
          textAlign: 'center',
          marginTop: 'auto',
          paddingTop: 10,
          paddingBottom: 4,
        }}
      >
        <div>
          <ShieldCheck
            size={14}
            color="#5bb89a"
            style={{
              display: 'inline-block',
              verticalAlign: '-2.5px',
              marginRight: 5,
            }}
          />
          <span>{t.privacyLine1}</span>
        </div>
        <div>{t.privacyLine2}</div>
      </div>
    </main>
  );
};
