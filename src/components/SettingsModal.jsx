import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '../context/SettingsContext';
import './SettingsModal.css';

const SettingsModal = ({ isOpen, onClose }) => {
    const { t, toggleLanguage } = useLanguage();
    const { fontFamily, setFontFamily, textColor, setTextColor, soundEnabled, setSoundEnabled, soundProfile, setSoundProfile, fontSize, setFontSize, isPremium } = useSettings();

    if (!isOpen) return null;

    const fonts = ['modern', 'classic', 'mono', 'elegant', 'script'];

    const handleFontChange = (font) => {
        setFontFamily(font);
    };

    return (
        <AnimatePresence>
            <div className="modal-overlay" onClick={onClose}>
                <motion.div
                    className="settings-modal"
                    onClick={(e) => e.stopPropagation()}
                    initial={{ opacity: 0, scale: 0.9, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -20 }}
                >
                    <div className="modal-header">
                        <div className="header-title-group">
                            <span className="premium-star">⭐</span>
                            <h2>{t('settings.full_title')}</h2>
                        </div>
                        <button className="close-btn" onClick={onClose}>✕</button>
                    </div>

                    <div className="modal-body">
                        {/* Tab-like sections for better organization */}
                        <div className="settings-grid-pro">
                            {/* Visual & Typography */}
                            <section className="settings-panel-pro">
                                <h3 className="panel-label">
                                    <span className="icon">👁️</span> {t('settings.appearance.title')}
                                </h3>

                                <div className="pro-control-group">
                                    <label>{t('settings.language.label')}</label>
                                    <button className="pro-toggle-btn" onClick={toggleLanguage}>
                                        {t('settings.language.current')}
                                    </button>
                                </div>

                                <div className="pro-control-group">
                                    <label>{t('settings.font.label')}</label>
                                    <div className="pro-font-grid">
                                        {fonts.map(f => (
                                            <button
                                                key={f}
                                                className={`pro-pill ${fontFamily === f ? 'active' : ''}`}
                                                onClick={() => handleFontChange(f)}
                                            >
                                                {t(`settings.font.${f}`)}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="pro-control-group">
                                    <label>{t('settings.fontSize.label')}</label>
                                    <div className="pro-size-row">
                                        {['small', 'medium', 'large'].map(size => (
                                            <button
                                                key={size}
                                                className={`pro-size-box ${fontSize === size ? 'active' : ''}`}
                                                onClick={() => setFontSize(size)}
                                            >
                                                {size.charAt(0).toUpperCase()}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            {/* Colors & Accents */}
                            <section className="settings-panel-pro">
                                <h3 className="panel-label">
                                    <span className="icon">🎨</span> {t('settings.theme.label')}
                                </h3>

                                <div className="pro-control-group">
                                    <label>{t('settings.colors.label')}</label>
                                    <div className="pro-color-swatches">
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
                                                className={`pro-swatch ${textColor === c.val ? 'active' : ''}`}
                                                style={{ backgroundColor: c.val }}
                                                onClick={() => setTextColor(c.val)}
                                            >
                                                {textColor === c.val && <span className="check">✓</span>}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="pro-control-group">
                                    <label>{t('settings.audio.title')}</label>
                                    <div className="pro-toggle-row">
                                        <span>{soundEnabled ? 'Sonidos ACTIVADOS' : 'Silencio'}</span>
                                        <button
                                            className={`pro-switch-track ${soundEnabled ? 'on' : 'off'}`}
                                            onClick={() => setSoundEnabled(!soundEnabled)}
                                        >
                                            <div className="pro-switch-thumb" />
                                        </button>
                                    </div>
                                </div>

                                {soundEnabled && (
                                    <div className="pro-control-group">
                                        <label>{t('settings.sound.profile')}</label>
                                        <div className="pro-profile-grid">
                                            {['thock', 'clicky', 'bubble', 'typewriter'].map(p => (
                                                <button
                                                    key={p}
                                                    className={`pro-chip ${soundProfile === p ? 'active' : ''}`}
                                                    onClick={() => setSoundProfile(p)}
                                                >
                                                    {p}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </section>
                        </div>

                        <p className="modal-footer-text">
                            {t('settings.footer')}
                        </p>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default SettingsModal;
