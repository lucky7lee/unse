import { useMemo, useState, useCallback, useEffect } from 'react';
import { Settings } from 'lucide-react';
import {
  AppSettings,
  FaceMetrics,
  FortuneResultData,
  LanguageCode,
  UserProfile,
} from './types/fortune';
import { getMyeongriDay } from './lib/myeongri';
import {
  extractFaceMetrics,
  getImageFaceLandmarker,
} from './lib/faceAnalyzer';
import {
  generateFortune,
  generateLocalFortune,
  createNoScanMetrics,
} from './lib/fortuneGenerator';
import {
  LANGUAGE_OPTIONS,
  UI_TEXT,
  detectInitialLanguage,
  saveLanguage,
} from './lib/i18n';
import { LandingView } from './components/LandingView';
import { CameraScanner } from './components/CameraScanner';
import { FortuneResult } from './components/FortuneResult';
import { SettingsModal } from './components/SettingsModal';

type AppStep = 'landing' | 'scanning' | 'generating' | 'result';

const SETTINGS_KEY = 'gwansang_settings_v1';
const USER_PROFILE_KEY = 'gwansang_user_profile_v1';

function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        engine: parsed.engine === 'gemini' ? 'gemini' : 'local',
        geminiApiKey: typeof parsed.geminiApiKey === 'string' ? parsed.geminiApiKey : '',
        geminiModel:
          typeof parsed.geminiModel === 'string' && parsed.geminiModel
            ? parsed.geminiModel
            : 'gemini-2.5-flash',
      };
    }
  } catch {
    // ignore
  }
  return {
    engine: 'local',
    geminiApiKey: '',
    geminiModel: 'gemini-2.5-flash',
  };
}

function loadUserProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(USER_PROFILE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        name: typeof parsed.name === 'string' ? parsed.name : '',
        gender: parsed.gender === '여성' ? '여성' : '남성',
        birthDate: typeof parsed.birthDate === 'string' ? parsed.birthDate : '',
      };
    }
  } catch {
    // ignore
  }
  return {
    name: '',
    gender: '남성',
    birthDate: '',
  };
}

function createImageThumbnail(img: HTMLImageElement): string | undefined {
  const size = 260;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return undefined;
  const minSide = Math.min(img.naturalWidth, img.naturalHeight);
  const sx = (img.naturalWidth - minSide) / 2;
  const sy = (img.naturalHeight - minSide) / 2;
  ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
  return canvas.toDataURL('image/jpeg', 0.85);
}

function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => detectInitialLanguage());
  const [todayKey, setTodayKey] = useState<string>(() => getTodayKey());
  const t = UI_TEXT[lang];
  const myeongri = useMemo(() => {
    void todayKey;
    return getMyeongriDay(new Date(), lang);
  }, [lang, todayKey]);

  // 앱을 자정(날짜 변경) 넘겨 열어두었을 때도 오늘 날짜·운세를 자동 갱신
  useEffect(() => {
    const syncDate = () => {
      const next = getTodayKey();
      setTodayKey((prev) => (prev === next ? prev : next));
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') syncDate();
    };
    window.addEventListener('focus', syncDate);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('focus', syncDate);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const [step, setStep] = useState<AppStep>('landing');
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [user, setUser] = useState<UserProfile>(() => loadUserProfile());
  const [showSettings, setShowSettings] = useState(false);

  const [activeScanMode, setActiveScanMode] = useState<'camera' | 'photo' | 'no-scan'>('camera');
  const [fortune, setFortune] = useState<FortuneResultData | null>(null);
  const [isPhotoAnalyzing, setIsPhotoAnalyzing] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);

  // 문서 언어 및 타이틀 동기화
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_TEXT[lang].appTitle;
  }, [lang]);

  // 언어 변경 핸들러 (결과 화면에서 변경 시 즉시 새 언어로 운세 재렌더링)
  const handleLangChange = (nextLang: LanguageCode) => {
    setLang(nextLang);
    saveLanguage(nextLang);
    setPhotoError(null);

    if (step === 'result' && fortune) {
      const nextMyeongri = getMyeongriDay(new Date(), nextLang);
      const regenerated = generateLocalFortune(
        fortune.user,
        fortune.metrics,
        nextMyeongri,
        fortune.scanMode,
        nextLang
      );
      setFortune(regenerated);
    }
  };

  // 성명 / 성별 / 생년월일 변경 시 localStorage에 저장
  const handleUserChange = (next: UserProfile) => {
    setUser(next);
    try {
      localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleSaveSettings = (next: AppSettings) => {
    setSettings(next);
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const runFortuneGeneration = useCallback(
    async (metrics: FaceMetrics, scanMode: 'camera' | 'photo' | 'no-scan') => {
      setActiveScanMode(scanMode);
      setStep('generating');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      const minDelay = new Promise((r) => setTimeout(r, 1200));
      const [result] = await Promise.all([
        generateFortune(user, metrics, myeongri, settings, scanMode, lang),
        minDelay,
      ]);

      setFortune(result);
      setStep('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [lang, myeongri, settings, user]
  );

  const handleCameraComplete = useCallback(
    (metrics: FaceMetrics) => {
      void runFortuneGeneration(metrics, 'camera');
    },
    [runFortuneGeneration]
  );

  const handleUploadPhoto = useCallback(
    async (file: File) => {
      const curT = UI_TEXT[lang];
      setPhotoError(null);
      setIsPhotoAnalyzing(true);
      const objectUrl = URL.createObjectURL(file);
      try {
        const img = new Image();
        img.src = objectUrl;
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error(curT.errPhotoLoad));
        });

        if (!img.naturalWidth || !img.naturalHeight) {
          throw new Error(curT.errPhotoLoad);
        }

        const landmarker = await getImageFaceLandmarker();
        const result = landmarker.detect(img);

        if (!result.faceLandmarks || result.faceLandmarks.length === 0) {
          setPhotoError(curT.errPhotoNoFace);
          setStep('landing');
          return;
        }

        const thumb = createImageThumbnail(img);
        const metrics = extractFaceMetrics(
          result.faceLandmarks[0],
          result.faceBlendshapes?.[0]?.categories,
          img.naturalWidth,
          img.naturalHeight,
          thumb
        );
        await runFortuneGeneration(metrics, 'photo');
      } catch (err) {
        setPhotoError(err instanceof Error ? err.message : curT.errPhotoAnalyze);
        setStep('landing');
      } finally {
        URL.revokeObjectURL(objectUrl);
        setIsPhotoAnalyzing(false);
      }
    },
    [lang, runFortuneGeneration]
  );

  // 스캔없는 운세 핸들러
  const handleNoScan = useCallback(() => {
    setPhotoError(null);
    const noScanMetrics = createNoScanMetrics();
    void runFortuneGeneration(noScanMetrics, 'no-scan');
  }, [runFortuneGeneration]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  return (
    <div className="app-shell">
      <header className="top-bar">
        <button
          type="button"
          className="brand-pill"
          onClick={() => {
            setPhotoError(null);
            setStep('landing');
          }}
        >
          <span className="brand-seal-stamp" aria-hidden="true">
            <span className="brand-seal-inner" />
          </span>
          <span className="brand-pill-text">{t.appShortTitle}</span>
        </button>

        <div className="top-bar-actions">
          {/* 언어 선택 5개 버튼 (설정 아이콘 바로 왼쪽에 나란히 배치) */}
          <div className="lang-btn-group" role="group" aria-label={t.languageAria}>
            {LANGUAGE_OPTIONS.map((opt) => {
              const isActive = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  className={`lang-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleLangChange(opt.code)}
                  aria-pressed={isActive}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="icon-btn top-settings-btn"
            onClick={() => setShowSettings(true)}
            aria-label={t.settingsAria}
            title={t.settingsAria}
          >
            <Settings size={17} />
          </button>
        </div>
      </header>

      {step === 'landing' && (
        <LandingView
          lang={lang}
          myeongri={myeongri}
          user={user}
          onChangeUser={handleUserChange}
          onStartCamera={() => {
            setPhotoError(null);
            setStep('scanning');
          }}
          onUploadPhoto={handleUploadPhoto}
          onNoScan={handleNoScan}
          isPhotoAnalyzing={isPhotoAnalyzing}
          photoError={photoError}
        />
      )}

      {step === 'scanning' && (
        <CameraScanner
          lang={lang}
          userName={user.name}
          onComplete={handleCameraComplete}
          onCancel={() => setStep('landing')}
          onUploadPhoto={handleUploadPhoto}
          onTryDemo={handleNoScan}
        />
      )}

      {step === 'generating' && (
        <main className="analyzing-view">
          <div className="spinner-oracle" />
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 20,
                color: 'var(--ink-primary)',
                margin: '0 0 8px',
                lineHeight: 1.35,
              }}
            >
              {t.generatingTitle}
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: 13.5,
                lineHeight: 1.6,
                color: 'var(--text-secondary)',
              }}
            >
              {activeScanMode === 'no-scan'
                ? t.generatingDescNoScan(user.name)
                : t.generatingDescScan(user.name)}
              <br />
              {t.generatingDescLine2}
            </p>
          </div>
        </main>
      )}

      {step === 'result' && fortune && (
        <FortuneResult
          lang={lang}
          fortune={fortune}
          onRescan={() => (activeScanMode === 'no-scan' ? handleNoScan() : setStep('scanning'))}
          onGoHome={() => setStep('landing')}
        />
      )}

      {showSettings && (
        <SettingsModal
          lang={lang}
          settings={settings}
          onSave={handleSaveSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
