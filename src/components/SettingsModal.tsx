import React, { useState, useEffect } from 'react';
import { X, Sparkles, KeyRound, Cpu } from 'lucide-react';
import { AppSettings, LanguageCode } from '../types/fortune';
import { UI_TEXT } from '../lib/i18n';

interface SettingsModalProps {
  lang: LanguageCode;
  settings: AppSettings;
  onSave: (next: AppSettings) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  lang,
  settings,
  onSave,
  onClose,
}) => {
  const t = UI_TEXT[lang];
  const [engine, setEngine] = useState<'local' | 'gemini'>(settings.engine);
  const [geminiApiKey, setGeminiApiKey] = useState(settings.geminiApiKey);
  const [geminiModel, setGeminiModel] = useState(
    settings.geminiModel || 'gemini-2.5-flash'
  );

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      engine,
      geminiApiKey: geminiApiKey.trim(),
      geminiModel: geminiModel.trim() || 'gemini-2.5-flash',
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form
        className="modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSave}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <Sparkles size={18} color="#b5332a" style={{ flexShrink: 0 }} />
            <strong id="settings-modal-title" style={{ fontSize: 16, fontFamily: 'var(--font-serif)', color: 'var(--ink-primary)' }}>{t.settingsTitle}</strong>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label={t.closeAria}
            style={{ flexShrink: 0 }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
              padding: 12,
              borderRadius: 14,
              border:
                engine === 'local'
                  ? '1.5px solid var(--vermilion)'
                  : '1px solid var(--border-paper)',
              background:
                engine === 'local' ? 'rgba(181, 51, 42, 0.06)' : '#faf6ed',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="engine"
              checked={engine === 'local'}
              onChange={() => setEngine('local')}
              style={{ marginTop: 3 }}
            />
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 6,
                  fontWeight: 600,
                  fontSize: 13.5,
                  lineHeight: 1.38,
                }}
              >
                <Cpu size={14} color="#b5332a" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{t.localEngineTitle}</span>
              </div>
              <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {t.localEngineDesc}
              </p>
            </div>
          </label>

          <label
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
              padding: 12,
              borderRadius: 14,
              border:
                engine === 'gemini'
                  ? '1.5px solid var(--vermilion)'
                  : '1px solid var(--border-paper)',
              background:
                engine === 'gemini' ? 'rgba(181, 51, 42, 0.06)' : '#faf6ed',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="engine"
              checked={engine === 'gemini'}
              onChange={() => setEngine('gemini')}
              style={{ marginTop: 3 }}
            />
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 6,
                  fontWeight: 600,
                  fontSize: 13.5,
                  lineHeight: 1.38,
                }}
              >
                <KeyRound size={14} color="#b5332a" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{t.geminiEngineTitle}</span>
              </div>
              <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {t.geminiEngineDesc}
              </p>
            </div>
          </label>
        </div>

        {engine === 'gemini' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <label
                style={{
                  fontSize: 12,
                  color: 'var(--text-secondary)',
                  display: 'block',
                  marginBottom: 6,
                }}
              >
                {t.geminiKeyLabel}
              </label>
              <input
                type="password"
                className="input-field"
                placeholder="AIzaSy..."
                value={geminiApiKey}
                onChange={(e) => setGeminiApiKey(e.target.value)}
                autoComplete="off"
              />
              {geminiApiKey.trim().length <= 10 && (
                <p style={{ margin: '6px 0 0', fontSize: 11.5, color: '#8a621c', lineHeight: 1.4 }}>
                  {t.geminiKeyHint}
                </p>
              )}
            </div>

            <div>
              <label
                style={{
                  fontSize: 12,
                  color: 'var(--text-secondary)',
                  display: 'block',
                  marginBottom: 6,
                }}
              >
                {t.geminiModelLabel}
              </label>
              <input
                type="text"
                className="input-field"
                value={geminiModel}
                onChange={(e) => setGeminiModel(e.target.value)}
              />
            </div>
          </div>
        )}

        <button type="submit" className="btn-gold">
          {t.saveSettingsBtn}
        </button>
      </form>
    </div>
  );
};
