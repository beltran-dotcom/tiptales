import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { motion } from 'framer-motion';
import './Settings.css';

const Settings = () => {
    const { t, language, setLanguage } = useLanguage();
    const { fontFamily, setFontFamily, textColor, setTextColor, soundEnabled, setSoundEnabled, isPremium } = useSettings();

    const fonts = ['modern', 'classic', 'mono', 'elegant', 'script'];

    const handleFontChange = (font) => {
        if (font !== 'modern' && !isPremium) {
            alert(t('premium.subtitle'));
            return;
        }
        setFontFamily(font);
    };

    return (
        <div className="settings-page container">
            <h1>{t('settings.full_title')}</h1>

            <div className="settings-card">
                <div className="setting-item">
                    <div className="setting-info">
                        <h3>{t('settings.language.label')}</h3>
                        <p>{t('settings.language.desc')}</p>
                    </div>
                    <div className="language-buttons">
                        <button
                            className={`lang-btn ${language === 'es' ? 'active' : ''}`}
                            onClick={() => setLanguage('es')}
                        >
                            🇪🇸 Español
                        </button>
                        <button
                            className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                            onClick={() => setLanguage('en')}
                        >
                            🇬🇧 English
                        </button>
                    </div>
                </div>

                <div className="setting-item font-block">
                    <div className="setting-info">
                        <h3>{t('settings.font.label')}</h3>
                        <p>{t('settings.font.desc')}</p>
                    </div>
                    <div className="font-options">
                        {fonts.map(f => (
                            <button
                                key={f}
                                className={`font-btn ${fontFamily === f ? 'active' : ''} ${f !== 'modern' && !isPremium ? 'locked' : ''}`}
                                onClick={() => handleFontChange(f)}
                            >
                                {t(`settings.font.${f}`)}
                                {f !== 'modern' && !isPremium && <span className="lock">💎</span>}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="setting-item">
                    <div className="setting-info">
                        <h3>{t('settings.sound.label')}</h3>
                        <p>{t('settings.sound.desc')}</p>
                    </div>
                    <label className="switch">
                        <input
                            type="checkbox"
                            checked={soundEnabled}
                            onChange={(e) => setSoundEnabled(e.target.checked)}
                        />
                        <span className="slider round"></span>
                    </label>
                </div>

                <div className="setting-item">
                    <div className="setting-info">
                        <h3>{t('settings.size.label')}</h3>
                        <p>{t('settings.size.desc')}</p>
                    </div>
                    <div className="range-controls">
                        <span>A-</span>
                        <input type="range" min="1" max="5" defaultValue="3" />
                        <span>A+</span>
                    </div>
                </div>

                <div className="setting-item">
                    <div className="setting-info">
                        <h3>{t('settings.colors.label')}</h3>
                        <p>{t('settings.colors.desc')}</p>
                    </div>
                    <div className="color-options">
                        {[
                            { name: 'green', val: '#22c55e' },
                            { name: 'blue', val: '#60a5fa' },
                            { name: 'pink', val: '#f472b6' },
                            { name: 'amber', val: '#fbbf24' },
                            { name: 'violet', val: '#a78bfa' },
                            { name: 'red', val: '#f87171' }
                        ].map(c => (
                            <button
                                key={c.name}
                                className={`color-btn ${textColor === c.val ? 'active' : ''} ${c.name !== 'green' && !isPremium ? 'locked' : ''}`}
                                style={{ backgroundColor: c.val }}
                                onClick={() => {
                                    if (c.name !== 'green' && !isPremium) {
                                        alert(t('premium.subtitle'));
                                        return;
                                    }
                                    setTextColor(c.val);
                                }}
                            >
                                {c.name !== 'green' && !isPremium && <span className="lock-small">💎</span>}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="setting-item">
                    <div className="setting-info">
                        <h3>{t('settings.theme.label')}</h3>
                        <p>{t('settings.theme.desc')}</p>
                    </div>
                    <div className="theme-options">
                        <div className="theme-circle active" style={{ background: '#6366f1' }}></div>
                        <div className="theme-circle" style={{ background: '#ec4899' }}></div>
                        <div className="theme-circle" style={{ background: '#10b981' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
