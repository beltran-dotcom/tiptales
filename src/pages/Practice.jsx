import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { useTypingEngine } from '../hooks/useTypingEngine';
import { stories } from '../data/stories';
import { motion, AnimatePresence } from 'framer-motion';
import Bookmark from '../components/Bookmark';
import './Practice.css';

const Char = React.memo(({ char, index, userInputLength }) => {
    let className = 'char';
    if (index < userInputLength) {
        className += ' correct';
    } else if (index === userInputLength) {
        className += ' active';
    } else {
        className += ' pending';
    }
    return (
        <span className={className}>
            {char}
        </span>
    );
}, (prevProps, nextProps) => {
    const prevStatus = prevProps.index < prevProps.userInputLength ? 'c' : (prevProps.index === prevProps.userInputLength ? 'a' : 'p');
    const nextStatus = nextProps.index < nextProps.userInputLength ? 'c' : (nextProps.index === nextProps.userInputLength ? 'a' : 'p');
    return prevStatus === nextStatus && prevProps.char === nextProps.char;
});

const Practice = () => {
    const { storyId } = useParams();
    const { language, t } = useLanguage();
    const {
        expressMode, setExpressMode, expressOptions, setExpressOptions,
        textColor, setTextColor, soundEnabled, setSoundEnabled,
        soundProfile, setSoundProfile, isPremium
    } = useSettings();
    const navigate = useNavigate();
    const location = useLocation();
    const containerRef = useRef(null);
    const audioCtx = useRef(null);
    const isTypingRef = useRef(false);

    const playTypingSound = useCallback(() => {
        if (!soundEnabled) return;
        try {
            if (!audioCtx.current) {
                audioCtx.current = new (window.AudioContext || window.webkitAudioContext)();
            }
            const ctx = audioCtx.current;
            const time = ctx.currentTime;

            if (soundProfile === 'thock') {
                const osc1 = ctx.createOscillator();
                const osc2 = ctx.createOscillator();
                const gain = ctx.createGain();
                osc1.type = 'sine';
                osc1.frequency.setValueAtTime(120 + Math.random() * 15, time);
                osc1.frequency.exponentialRampToValueAtTime(30, time + 0.15);
                osc2.type = 'triangle';
                osc2.frequency.setValueAtTime(240, time);
                osc2.frequency.exponentialRampToValueAtTime(60, time + 0.1);
                gain.gain.setValueAtTime(0.15, time);
                gain.gain.exponentialRampToValueAtTime(0.01, time + 0.15);
                osc1.connect(gain);
                osc2.connect(gain);
                gain.connect(ctx.destination);
                osc1.start(); osc2.start();
                osc1.stop(time + 0.15); osc2.stop(time + 0.1);
            } else if (soundProfile === 'clicky') {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                const filter = ctx.createBiquadFilter();
                osc.type = 'square';
                osc.frequency.setValueAtTime(1200 + Math.random() * 200, time);
                osc.frequency.exponentialRampToValueAtTime(100, time + 0.04);
                filter.type = 'highpass';
                filter.frequency.setValueAtTime(800, time);
                gain.gain.setValueAtTime(0.08, time);
                gain.gain.exponentialRampToValueAtTime(0.01, time + 0.04);
                osc.connect(filter);
                filter.connect(gain);
                gain.connect(ctx.destination);
                osc.start(); osc.stop(time + 0.04);
            } else if (soundProfile === 'bubble') {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(600 + Math.random() * 100, time);
                osc.frequency.exponentialRampToValueAtTime(800, time + 0.05);
                osc.frequency.exponentialRampToValueAtTime(400, time + 0.12);
                gain.gain.setValueAtTime(0.12, time);
                gain.gain.exponentialRampToValueAtTime(0.01, time + 0.12);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(); osc.stop(time + 0.12);
            } else if (soundProfile === 'typewriter') {
                const noise = ctx.createBufferSource();
                const bufferSize = ctx.sampleRate * 0.08;
                const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
                const data = buffer.getChannelData(0);
                for (let i = 0; i < bufferSize; i++) {
                    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
                }
                const filter = ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(1500 + Math.random() * 800, time);
                filter.Q.setValueAtTime(3, time);
                const gain = ctx.createGain();
                gain.gain.setValueAtTime(0.15, time);
                gain.gain.exponentialRampToValueAtTime(0.01, time + 0.08);
                noise.buffer = buffer;
                noise.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
                noise.start(); noise.stop(time + 0.08);
            }
        } catch (e) {
            console.error('Audio Error:', e);
        }
    }, [soundEnabled, soundProfile]);

    const [pageIndex, setPageIndex] = useState(0);
    const [completeStats, setCompleteStats] = useState({ wpm: 0, accuracy: 0 });
    const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);
    const [showBookmark, setShowBookmark] = useState(false);

    const story = stories.find(s => s.id === storyId);
    const storyPages = story ? story.content[language] : [];

    useEffect(() => {
        const progressKey = `tiptales_progress_${storyId}`;
        const saved = localStorage.getItem(progressKey);

        // Handle explicit restart signal from navigation
        if (location.state?.restart) {
            localStorage.removeItem(progressKey);
            setPageIndex(0);
            return;
        }

        if (saved) {
            const progress = JSON.parse(saved);
            if (progress.pageIndex > 0) {
                setPageIndex(progress.pageIndex);
                setShowBookmark(true);
                // Ensure the bookmark is dismissed after 4 seconds
                const timer = setTimeout(() => {
                    setShowBookmark(false);
                }, 4000);
                return () => clearTimeout(timer);
            }
        }
    }, [storyId, location.state]);

    const rawPageText = storyPages[pageIndex] || "";

    const processedText = useMemo(() => {
        let text = rawPageText.replace(/^(Capítulo|Chapter|Registro|Log|Día|Day|Caso|Case)\s+\d+[:—]?\s*/i, "");
        text = text.replace(/\s*\(?(Página|Page)\s+\d+\s+(de|of)\s+\d+\)?\s*$/i, "");
        if (expressMode) {
            if (expressOptions.accents) text = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            if (expressOptions.caps) text = text.toLowerCase();
            if (expressOptions.punctuation) {
                text = text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()¡¿?]/g, "");
                text = text.replace(/\s{2,}/g, " ");
            }
        }
        return text;
    }, [rawPageText, expressMode, expressOptions]);

    const { userInput, wpm, accuracy, isFinished, reset, softReset, handleKeyDown } = useTypingEngine(processedText);
    const isTournament = location.state?.isTournament || story?.category === 'Tournament';
    const [elapsedTime, setElapsedTime] = useState(0);

    useEffect(() => {
        let interval;
        if (isTournament && !isFinished) {
            interval = setInterval(() => setElapsedTime(prev => prev + 1), 1000);
        }
        return () => clearInterval(interval);
    }, [isTournament, isFinished]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    useEffect(() => { reset(); }, [pageIndex, reset]);

    // FOCUS MGMT: Maintain focus on the practice container even after state changes
    useEffect(() => {
        const focusContainer = () => {
            if (containerRef.current && !isTypingRef.current) {
                containerRef.current.focus();
            }
        };
        focusContainer();
        // Fallback for async updates
        const timeout = setTimeout(focusContainer, 50);
        return () => clearTimeout(timeout);
    }, [
        textColor, soundEnabled, soundProfile,
        expressMode, expressOptions, pageIndex,
        showSettingsDropdown
    ]);

    useEffect(() => {
        if (isFinished) {
            // Update stats on page completion
            const wordsCount = processedText.split(' ').length;
            const xpGained = Math.round((wordsCount * accuracy) / 100);

            const statsKey = 'tiptales_user_stats';
            const currentStats = JSON.parse(localStorage.getItem(statsKey) || '{"totalXP":0,"totalWords":0,"completedStories":0,"highestWPM":0}');

            currentStats.totalXP += xpGained;
            currentStats.totalWords += wordsCount;
            if (wpm > currentStats.highestWPM) currentStats.highestWPM = wpm;

            localStorage.setItem(statsKey, JSON.stringify(currentStats));

            if (pageIndex < storyPages.length - 1) {
                const timeout = setTimeout(() => {
                    setPageIndex(prev => prev + 1);
                    softReset();
                }, 800);
                return () => clearTimeout(timeout);
            } else {
                // Story fully complete
                currentStats.completedStories += 1;
                localStorage.setItem(statsKey, JSON.stringify(currentStats));
                setCompleteStats({ wpm, accuracy, time: formatTime(elapsedTime) });
            }
        }
    }, [isFinished, pageIndex, storyPages.length, elapsedTime, wpm, accuracy, softReset, processedText]);

    useEffect(() => {
        if (pageIndex > 0) {
            localStorage.setItem(`tiptales_progress_${storyId}`, JSON.stringify({ pageIndex, lastRead: new Date().toISOString() }));
        }
        if (completeStats.wpm > 0) {
            localStorage.removeItem(`tiptales_progress_${storyId}`);
            localStorage.setItem(`tiptales_completed_${storyId}`, 'true');
        }
    }, [pageIndex, storyId, completeStats]);

    if (!story) return <div className="container">{t('practice.not_found')}</div>;

    const isStoryComplete = isFinished && pageIndex === storyPages.length - 1;
    const pageProgress = Math.min(100, (userInput.length / processedText.length) * 100);
    const totalProgress = ((pageIndex) / storyPages.length) * 100;

    const onKeyDownWrapper = (e) => {
        if (showSettingsDropdown) return; // Ignore typing if settings are open
        isTypingRef.current = true;
        if (e.key.length === 1 || e.key === 'Backspace' || e.key === ' ') {
            playTypingSound();
        }
        handleKeyDown(e);
        setTimeout(() => { isTypingRef.current = false; }, 100);
    };

    return (
        <div
            className={`practice-page ${showSettingsDropdown ? 'settings-open' : ''}`}
            style={{ '--text-highlight-color': textColor }}
            onKeyDown={onKeyDownWrapper}
            tabIndex={0}
            ref={containerRef}
            role="button"
        >
            <div className="practice-header-wrapper">
                <div className="practice-header container">
                    <div className="header-left">
                        <button className="back-btn-styled" onClick={() => navigate('/stories')}>
                            <span className="icon">←</span> {t('nav.stories')}
                        </button>
                        <div className="story-info">
                            <span className="story-title">{story.title[language]}</span>
                            <span className="page-indicator">Pg. {pageIndex + 1}/{storyPages.length}</span>
                        </div>
                    </div>

                    <div className="header-center">
                        {isTournament ? (
                            <div className="tournament-timer">⏱️ {formatTime(elapsedTime)}</div>
                        ) : (
                            <div className="progress-mini">
                                <div className="progress-mini-bar">
                                    <div className="progress-mini-fill" style={{ width: `${totalProgress}%` }}></div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="header-right">
                        <div className="main-settings-group">
                            <div className="quick-gear-group">
                                <button
                                    className={`lightning-btn ${expressMode ? 'active' : ''}`}
                                    onClick={() => setExpressMode(!expressMode)}
                                    title="Alternar Modo Exprés"
                                >
                                    ⚡
                                </button>
                                <button
                                    className={`pro-settings-trigger ${showSettingsDropdown ? 'active' : ''}`}
                                    onClick={() => setShowSettingsDropdown(!showSettingsDropdown)}
                                >
                                    <span className="icon">⚙️</span>
                                    <span className="label text-mobile-hide">{t('nav.settings', 'Ajustes')}</span>
                                </button>
                            </div>

                            <AnimatePresence>
                                {showSettingsDropdown && (
                                    <>
                                        <div className="settings-overlay-click" onClick={() => setShowSettingsDropdown(false)} />
                                        <motion.div
                                            className="pro-practice-settings modern-panel"
                                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                        >
                                            <div className="settings-section">
                                                <h4>{t('settings.colors.label')}</h4>
                                                <div className="color-grid-pro">
                                                    {['#22c55e', '#60a5fa', '#f472b6', '#fbbf24', '#a78bfa', '#f87171'].map(val => (
                                                        <button
                                                            key={val}
                                                            className={`color-dot ${textColor === val ? 'active' : ''}`}
                                                            style={{ backgroundColor: val }}
                                                            onClick={(e) => { e.stopPropagation(); setTextColor(val); }}
                                                        />
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="settings-section">
                                                <h4>{t('settings.sound.label')}</h4>
                                                <div className="sound-toggle-row">
                                                    <button
                                                        className={`sound-main-toggle ${soundEnabled ? 'active' : ''}`}
                                                        onClick={() => setSoundEnabled(!soundEnabled)}
                                                    >
                                                        {soundEnabled ? '🔊 ON' : '🔇 OFF'}
                                                    </button>
                                                    {soundEnabled && (
                                                        <select
                                                            value={soundProfile}
                                                            onChange={(e) => setSoundProfile(e.target.value)}
                                                            className="pro-select"
                                                        >
                                                            <option value="thock">Thock</option>
                                                            <option value="clicky">Clicky</option>
                                                            <option value="bubble">Bubble</option>
                                                            <option value="typewriter">Typewriter</option>
                                                        </select>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="settings-section">
                                                <div className="express-header-pro">
                                                    <h4>Modo Exprés</h4>
                                                    <div className={`pro-switch ${expressMode ? 'on' : 'off'}`} onClick={() => setExpressMode(!expressMode)}>
                                                        <div className="pro-switch-thumb">{expressMode && '⚡'}</div>
                                                    </div>
                                                </div>
                                                {expressMode && (
                                                    <div className="express-sub-options">
                                                        {['accents', 'punctuation', 'caps'].map(opt => (
                                                            <label key={opt} className="pro-checkbox">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={expressOptions[opt]}
                                                                    onChange={() => setExpressOptions(prev => ({ ...prev, [opt]: !prev[opt] }))}
                                                                />
                                                                <span>{t(`stories.express.options.${opt}`)}</span>
                                                            </label>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="stats-compact text-mobile-hide">
                            <div className="stat-pill">
                                <span className="label">WPM</span>
                                <span className="value">{wpm}</span>
                            </div>
                        </div>

                        <button className="restart-btn" onClick={() => { setPageIndex(0); reset(); }} title={t('practice.restart')}>↻</button>
                    </div>
                </div>
            </div>

            <div className="page-progress-container container">
                <div className="progress-bar-3d">
                    <div className="progress-fill" style={{ width: `${pageProgress}%` }}></div>
                </div>
            </div>

            <div className="typing-area container">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={pageIndex + (expressMode ? '-exp' : '')}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="story-container"
                    >
                        {!isTournament && <Bookmark show={showBookmark} />}
                        <div className="story-text">
                            {processedText.split('').map((char, index) => (
                                <Char key={index} char={char} index={index} userInputLength={userInput.length} />
                            ))}
                        </div>
                        <div className="book-page-footer">
                            <span className="book-line"></span>
                            <span className="page-number">Página {pageIndex + 1} / {storyPages.length}</span>
                            <span className="book-line"></span>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            <AnimatePresence>
                {isStoryComplete && (
                    <motion.div className="completion-modal" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                        <div className="modal-content">
                            <h2>{t('practice.finished.title')}</h2>
                            <div className="final-stats">
                                <div className="stat-row"><span>Velocidad</span><strong>{completeStats.wpm} WPM</strong></div>
                                <div className="stat-row"><span>Precisión</span><strong>{completeStats.accuracy}%</strong></div>
                                {isTournament && (
                                    <div className="stat-row"><span>Tiempo</span><strong style={{ color: '#ffd700' }}>{completeStats.time}</strong></div>
                                )}
                            </div>
                            <div className="modal-actions">
                                <button onClick={() => { setPageIndex(0); reset(); }}>Volver a jugar</button>
                                <button onClick={() => navigate('/stories')}>Más historias</button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Practice;
