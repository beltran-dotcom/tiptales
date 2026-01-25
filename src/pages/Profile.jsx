import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import {
    User, Book, Zap, Target, Award, Clock,
    TrendingUp, Calendar, ChevronRight
} from 'lucide-react';
import './Profile.css';

const Profile = () => {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState('overview');

    // Get Real Data from LocalStorage
    const storedStats = JSON.parse(localStorage.getItem('tiptales_user_stats') || '{"totalXP":0,"totalWords":0,"completedStories":0,"highestWPM":0}');

    // Dynamic level calculation (1000 XP per level)
    const level = Math.floor(storedStats.totalXP / 1000) + 1;
    const currentLevelXP = storedStats.totalXP % 1000;
    const nextLevelThreshold = 1000;
    const levelProgress = (currentLevelXP / nextLevelThreshold) * 100;

    const userStats = {
        level: level,
        xp: currentLevelXP,
        nextLevelXp: nextLevelThreshold,
        totalXP: storedStats.totalXP,
        booksRead: storedStats.completedStories || 0,
        totalWords: storedStats.totalWords || 0,
        avgSpeed: storedStats.highestWPM || 0, // Using highest as "Best" for now
        streak: 1, // Placeholder for streak logic
        joinDate: 'Jan 2024'
    };

    const achievements = [
        { id: 1, name: 'Speed Demon', desc: 'Reach 80 WPM', icon: <Zap size={20} />, unlocked: userStats.avgSpeed >= 80 },
        { id: 2, name: 'Bookworm', desc: 'Read 5 Stories', icon: <Book size={20} />, unlocked: userStats.booksRead >= 5 },
        { id: 3, name: 'Grand Master', desc: 'Reach Level 10', icon: <Award size={20} />, unlocked: userStats.level >= 10 },
        { id: 4, name: 'Marathon', desc: '10,000 Words Typed', icon: <Clock size={20} />, unlocked: userStats.totalWords >= 10000 },
    ];

    const history = [
        { id: 1, title: 'Última Sesión', wpm: userStats.avgSpeed, acc: 98, date: 'Reciente' }
    ];

    return (
        <div className="profile-dashboard container">
            <div className="dashboard-grid">

                {/* Left Sidebar / User Card */}
                <motion.div
                    className="user-card glass-panel"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <div className="avatar-section">
                        <div className="avatar-circle">
                            <User size={40} />
                        </div>
                        <h2>Guest User</h2>
                        <span className="user-tag">@writing_enthusiast</span>
                    </div>

                    <div className="level-section">
                        <div className="level-header">
                            <span>Level {userStats.level}</span>
                            <span>{userStats.xp} / {userStats.nextLevelXp} XP</span>
                        </div>
                        <div className="progress-bar-bg">
                            <div className="progress-bar-fill" style={{ width: `${levelProgress}%` }}></div>
                        </div>
                    </div>

                    <div className="sidebar-menu">
                        <button
                            className={`menu-item ${activeTab === 'overview' ? 'active' : ''}`}
                            onClick={() => setActiveTab('overview')}
                        >
                            <TrendingUp size={18} /> Overview
                        </button>
                        <button
                            className={`menu-item ${activeTab === 'history' ? 'active' : ''}`}
                            onClick={() => setActiveTab('history')}
                        >
                            <Clock size={18} /> History
                        </button>
                        <button
                            className={`menu-item ${activeTab === 'achievements' ? 'active' : ''}`}
                            onClick={() => setActiveTab('achievements')}
                        >
                            <Award size={18} /> Achievements
                        </button>
                    </div>
                </motion.div>

                {/* Main Content Area */}
                <div className="main-content">

                    {/* Stats Grid */}
                    <div className="stats-header-grid">
                        <StatCard icon={<Book color="#6366f1" />} label="Stories Read" value={userStats.booksRead} />
                        <StatCard icon={<Zap color="#fbbf24" />} label="Avg WPM" value={userStats.avgSpeed} />
                        <StatCard icon={<Calendar color="#10b981" />} label="Day Streak" value={userStats.streak} />
                        <StatCard icon={<Target color="#f43f5e" />} label="Accuracy" value="98%" />
                    </div>

                    {/* Content Sections */}
                    <motion.div
                        className="content-panel glass-panel"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3>
                            {activeTab === 'overview' && 'Recent Activity'}
                            {activeTab === 'history' && 'Typing History'}
                            {activeTab === 'achievements' && 'Badges & Awards'}
                        </h3>

                        {activeTab === 'overview' && (
                            <div className="recent-list">
                                {history.map(item => (
                                    <div key={item.id} className="history-row">
                                        <div className="row-left">
                                            <div className="icon-box-sm"><Book size={16} /></div>
                                            <div>
                                                <h4>{item.title}</h4>
                                                <span className="date">{item.date}</span>
                                            </div>
                                        </div>
                                        <div className="row-right">
                                            <span className="stat-pill speed">{item.wpm} WPM</span>
                                            <span className="stat-pill acc">{item.acc}%</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'achievements' && (
                            <div className="achievements-grid">
                                {achievements.map(ach => (
                                    <div key={ach.id} className={`achievement-card ${ach.unlocked ? 'unlocked' : 'locked'}`}>
                                        <div className="ach-icon">{ach.icon}</div>
                                        <div>
                                            <h4>{ach.name}</h4>
                                            <p>{ach.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'history' && (
                            <div className="recent-list">
                                {history.concat(history).map((item, i) => ( // Duplicate for demo
                                    <div key={i} className="history-row">
                                        <div className="row-left">
                                            <div className="icon-box-sm"><Clock size={16} /></div>
                                            <div>
                                                <h4>{item.title}</h4>
                                                <span className="date">{item.date}</span>
                                            </div>
                                        </div>
                                        <div className="row-right">
                                            <span className="stat-pill speed">{item.wpm} WPM</span>
                                            <span className="stat-pill acc">{item.acc}%</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value }) => (
    <motion.div
        className="stat-card glass-panel"
        whileHover={{ y: -5 }}
    >
        <div className="stat-icon-wrapper">{icon}</div>
        <div className="stat-info">
            <span className="stat-label-sm">{label}</span>
            <span className="stat-value-lg">{value}</span>
        </div>
    </motion.div>
);

export default Profile;
