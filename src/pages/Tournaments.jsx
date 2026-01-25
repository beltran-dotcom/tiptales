import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { stories } from '../data/stories';
import { motion, AnimatePresence } from 'framer-motion';
import './Tournaments.css';

const Tournaments = () => {
    const { t, language } = useLanguage();
    const navigate = useNavigate();
    const [selectedTournament, setSelectedTournament] = useState(null);

    // Filter stories that are tournaments
    const tournamentStories = stories.filter(s => s.category === 'Tournament');

    // Mock Leaderboard Data
    const mockLeaderboard = [
        { rank: 1, user: "SpeedDemon99", time: "1:45", wpm: 120 },
        { rank: 2, user: "TypingMaster", time: "1:52", wpm: 115 },
        { rank: 3, user: "KeyboardWarrior", time: "2:05", wpm: 108 },
        { rank: 4, user: "FastFingers", time: "2:10", wpm: 102 },
        { rank: 5, user: "StormWriter", time: "2:15", wpm: 98 },
    ];

    // Mock Profile Data
    const [selectedUser, setSelectedUser] = useState(null);

    const handleUserClick = (user) => {
        if (user === t('tournaments.you', 'Tú')) return; // Don't open for 'You' in this mock
        setSelectedUser({
            username: user,
            level: Math.floor(Math.random() * 50) + 1,
            matches: Math.floor(Math.random() * 200),
            winRate: Math.floor(Math.random() * 40) + 40 + '%',
            bestWpm: Math.floor(Math.random() * 60) + 80
        });
    };

    return (
        <div className="tournaments-page container">
            <motion.div
                className="page-header"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1>{t('tournaments.title', 'Torneos')}</h1>
                <p>{t('tournaments.subtitle', 'Compite contra otros usuarios y demuestra tu velocidad.')}</p>
            </motion.div>

            <div className="tournaments-grid">
                {tournamentStories.map((story) => (
                    <motion.div
                        key={story.id}
                        className="tournament-card"
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setSelectedTournament(story)}
                    >
                        <div className="tournament-icon">
                            {story.id.includes('time') ? '⚡' :
                                story.id.includes('precision') ? '🎯' :
                                    story.id.includes('marathon') ? '🏃' : '🏆'}
                        </div>
                        <div className="tournament-info">
                            <h3>{story.title[language]}</h3>
                            <p>{story.description[language]}</p>
                            <div className="tournament-badges">
                                <span className={`difficulty-tag ${story.difficulty.toLowerCase()}`}>
                                    {t(`difficulty.${story.difficulty.toLowerCase()}`)}
                                </span>
                                <span className="participants-count">👥 1,234</span>
                            </div>
                        </div>
                        <button className="view-ranking-btn">{t('tournaments.view', 'Ver Ranking')}</button>
                    </motion.div>
                ))}
            </div>

            {/* Ranking Modal */}
            <AnimatePresence>
                {selectedTournament && (
                    <div className="modal-overlay" onClick={() => setSelectedTournament(null)}>
                        <motion.div
                            className="ranking-modal"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="close-modal" onClick={() => setSelectedTournament(null)}>✕</button>

                            <div className="ranking-header">
                                <h2>{selectedTournament.title[language]}</h2>
                                <p>{t('tournaments.top_players', 'Mejores Tiempos')}</p>
                            </div>

                            <div className="leaderboard-table">
                                <div className="table-header">
                                    <span>#</span>
                                    <span>{t('common.user', 'Usuario')}</span>
                                    <span>{t('common.time', 'Tiempo')}</span>
                                    <span>WPM</span>
                                </div>
                                <div className="table-body">
                                    {mockLeaderboard.map((entry) => (
                                        <motion.div
                                            key={entry.rank}
                                            className={`table-row rank-${entry.rank}`}
                                            whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.05)' }}
                                            onClick={() => handleUserClick(entry.user)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <span className="rank-num">{entry.rank}</span>
                                            <span className="user-name">{entry.user}</span>
                                            <span className="time-val">{entry.time}</span>
                                            <span className="wpm-val">{entry.wpm}</span>
                                        </motion.div>
                                    ))}
                                    <div className="table-row user-row">
                                        <span className="rank-num">-</span>
                                        <span className="user-name">{t('tournaments.you', 'Tú')}</span>
                                        <span className="time-val">--:--</span>
                                        <span className="wpm-val">--</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                className="start-tournament-btn"
                                onClick={() => navigate(`/practice/${selectedTournament.id}`, { state: { isTournament: true } })}
                            >
                                {t('tournaments.start', 'EMPEZAR COMPETICIÓN')}
                            </button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* User Profile Preview Modal */}
            <AnimatePresence>
                {selectedUser && (
                    <div className="modal-overlay" style={{ zIndex: 11000 }} onClick={() => setSelectedUser(null)}>
                        <motion.div
                            className="mini-profile-card"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 50 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="close-modal" onClick={() => setSelectedUser(null)}>✕</button>
                            <div className="mini-profile-header">
                                <div className="mini-avatar">{selectedUser.username[0]}</div>
                                <h3>{selectedUser.username}</h3>
                                <span className="level-badge">Lvl {selectedUser.level}</span>
                            </div>
                            <div className="mini-stats-grid">
                                <div className="mini-stat">
                                    <span className="label">Matches</span>
                                    <span className="value">{selectedUser.matches}</span>
                                </div>
                                <div className="mini-stat">
                                    <span className="label">Win Rate</span>
                                    <span className="value">{selectedUser.winRate}</span>
                                </div>
                                <div className="mini-stat">
                                    <span className="label">Best WPM</span>
                                    <span className="value">{selectedUser.bestWpm}</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Tournaments;
