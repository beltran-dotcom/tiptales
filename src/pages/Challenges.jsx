import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { challenges as challengesData } from '../data/challenges';
import './Challenges.css';

const Challenges = () => {
    const { t, language } = useLanguage();
    const navigate = useNavigate();

    const [userStats, setUserStats] = useState(() => JSON.parse(localStorage.getItem('tiptales_user_stats') || '{"totalXP":0,"totalWords":0,"completedStories":0,"highestWPM":0}'));
    const [claimedIds, setClaimedIds] = useState(() => JSON.parse(localStorage.getItem('tiptales_claimed_challenges') || '[]'));

    const challenges = challengesData.map(c => {
        let progress = 0;
        let completed = false;

        // Dynamic progress logic
        if (c.id === 1) { // 60 WPM
            progress = Math.min(100, Math.round((userStats.highestWPM / 60) * 100));
            completed = userStats.highestWPM >= 60;
        } else if (c.id === 3) { // 3 stories
            progress = Math.min(100, Math.round((userStats.completedStories / 3) * 100));
            completed = userStats.completedStories >= 3;
        } else if (c.id === 6) { // 1000 words
            progress = Math.min(100, Math.round((userStats.totalWords / 1000) * 100));
            completed = userStats.totalWords >= 1000;
        } else {
            // Keep original if not mapped yet
            progress = c.progress;
            completed = c.completed;
        }

        return {
            ...c,
            progress,
            completed,
            claimed: claimedIds.includes(c.id)
        };
    });

    const handleClaim = (challenge) => {
        const xpMatch = challenge.reward.match(/(\d+)\s*XP/);
        const xpAmount = xpMatch ? parseInt(xpMatch[1], 10) : 0;

        // Update Stats
        const newStats = { ...userStats, totalXP: userStats.totalXP + xpAmount };
        localStorage.setItem('tiptales_user_stats', JSON.stringify(newStats));
        setUserStats(newStats);

        // Update Claimed
        const newClaimed = [...claimedIds, challenge.id];
        localStorage.setItem('tiptales_claimed_challenges', JSON.stringify(newClaimed));
        setClaimedIds(newClaimed);

        alert(`${t('challenges.alert.claimed')} (+${xpAmount} XP)`);
    };

    return (
        <div className="challenges-page container">
            <motion.div
                className="challenges-header"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
            >
                <h1>{t('challenges.title')}</h1>
                <p>{t('challenges.subtitle')}</p>
            </motion.div>

            <div className="daily-grid">
                {challenges.map((challenge, i) => (
                    <motion.div
                        key={challenge.id}
                        className={`challenge-card ${challenge.completed ? 'completed' : ''} ${challenge.claimed ? 'claimed' : ''}`}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <div className="card-top">
                            <span className="reward-tag">🏆 {challenge.reward}</span>
                            <h3>{challenge.title[language]}</h3>
                        </div>
                        <p className="goal-desc">{challenge.goal[language]}</p>

                        {!challenge.claimed && (
                            <div className="progress-bar-sm">
                                <div className="fill" style={{ width: `${challenge.progress}%` }}></div>
                            </div>
                        )}

                        <div className="card-actions">
                            {challenge.completed ? (
                                challenge.claimed ? (
                                    <button className="claimed-btn" disabled>
                                        ✓ {t('challenges.claimed')}
                                    </button>
                                ) : (
                                    <button className="claim-btn pulses" onClick={() => handleClaim(challenge)}>
                                        🎁 {t('challenges.claim')}
                                    </button>
                                )
                            ) : (
                                <button className="start-btn" onClick={() => navigate(`/practice/${challenge.storyId}`)}>
                                    {t('challenges.go')} ({challenge.progress}%)
                                </button>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Challenges;
