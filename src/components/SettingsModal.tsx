import React, { useState } from 'react';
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
            <Sparkles size={18} color="#f8e5ae" style={{ flexShrink: 0 }} />
            <strong style={{ fontSize: 16, fontFamily: 'var(--font-serif)', color: 'var(--gold-light)' }}>{t.settingsTitle}</strong>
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
                  ? '1px solid var(--gold-main)'
                  : '1px solid var(--border-subtle)',
              background:
                engine === 'local' ? 'rgba(217, 181, 92, 0.12)' : 'rgba(255,248,232,0.03)',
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
                  alignItems: 'center',
                  gap: 6,
                  fontWeight: 600,
                  fontSize: 14,
                  lineHeight: 1.35,
                }}
              >
                <Cpu size={14} color="#fae49e" style={{ flexShrink: 0 }} />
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
                  ? '1px solid var(--gold-main)'
                  : '1px solid var(--border-subtle)',
              background:
                engine === 'gemini' ? 'rgba(217, 181, 92, 0.12)' : 'rgba(255,248,232,0.03)',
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
                  alignItems: 'center',
                  gap: 6,
                  fontWeight: 600,
                  fontSize: 14,
                  lineHeight: 1.35,
                }}
              >
                <KeyRound size={14} color="#fae49e" style={{ flexShrink: 0 }} />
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
              />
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
