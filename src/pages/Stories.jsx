import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { stories } from '../data/stories';
import { motion, AnimatePresence } from 'framer-motion';
import './Stories.css';

const Stories = () => {
    const navigate = useNavigate();
    const { t, language } = useLanguage();
    const { expressMode, setExpressMode } = useSettings();
    const [selectedStory, setSelectedStory] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [completedStories, setCompletedStories] = useState([]);
    const [showExpressTooltip, setShowExpressTooltip] = useState(false);

    const categories = ['All', 'Read', 'Mystery', 'Fantasy', 'Sci-Fi', 'Horror', 'Romance', 'Adventure'];

    const filteredStories = useMemo(() => {
        if (!stories) return [];
        return stories.filter(story => {
            if (!story || story.category === 'Tournament') return false;

            const title = story.title?.[language] || '';
            const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase());

            let matchesCategory = false;
            if (selectedCategory === 'All') {
                matchesCategory = true;
            } else if (selectedCategory === 'Read') {
                matchesCategory = completedStories.includes(story.id);
            } else {
                matchesCategory = story.category === selectedCategory;
            }

            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, selectedCategory, language, completedStories]);

    useEffect(() => {
        const completed = stories
            .filter(s => localStorage.getItem(`tiptales_completed_${s.id}`) === 'true')
            .map(s => s.id);
        setCompletedStories(completed);
    }, []);

    const [savedProgress, setSavedProgress] = useState(null);
    useEffect(() => {
        if (selectedStory) {
            const key = `tiptales_progress_${selectedStory.id}`;
            const saved = localStorage.getItem(key);
            setSavedProgress(saved ? JSON.parse(saved) : null);
        }
    }, [selectedStory]);

    return (
        <div className="stories-page">
            <motion.div
                className="page-header"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="stories-title text-gradient">{t('stories.title', 'Historias')}</h1>
            </motion.div>

            <div className="stories-controls-container container">
                <div className="pro-search-row">
                    <div className="pro-search-bar">
                        <span className="search-icon-pro">🔍</span>
                        <input
                            type="text"
                            placeholder={t('stories.search')}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        {searchTerm && (
                            <button className="clear-search" onClick={() => setSearchTerm('')}>✕</button>
                        )}
                    </div>

                    <div className="pro-express-group">
                        <div className="express-label-group">
                            <span className="express-label">Modo Exprés</span>
                        </div>
                        <div className={`pro-switch ${expressMode ? 'on' : 'off'}`} onClick={() => setExpressMode(!expressMode)}>
                            <div className="pro-switch-thumb">
                                {expressMode ? <span className="bolt">⚡</span> : null}
                            </div>
                        </div>
                        <div className="express-info-container">
                            <button
                                className={`pro-info-btn ${showExpressTooltip ? 'active' : ''}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowExpressTooltip(!showExpressTooltip);
                                }}
                            >
                                i
                            </button>
                            <AnimatePresence>
                                {showExpressTooltip && (
                                    <motion.div
                                        className="pro-tooltip-box"
                                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                                    >
                                        <p>{t('stories.express.info')}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                <div className="filter-pills-scroll">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-pill-pro ${selectedCategory === cat ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat === 'All' ? t('common.all', 'Todos') :
                                cat === 'Read' ? t('category.read', 'Leídos') :
                                    t(`category.${cat.toLowerCase()}`)}
                        </button>
                    ))}
                </div>
            </div>

            <motion.div
                className="stories-grid-pro container"
                layout
            >
                <AnimatePresence mode="popLayout">
                    {filteredStories.map((story) => (
                        <motion.div
                            key={story.id}
                            className={`story-card-pro ${completedStories.includes(story.id) ? 'is-read' : ''}`}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            onClick={() => setSelectedStory(story)}
                        >
                            <div className="card-image-pro">
                                <img
                                    src={story.coverImage}
                                    alt={story.title[language]}
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400'; // Fallback to a safe book image
                                    }}
                                />
                                <div className="card-overlay-pro">
                                    <div className="card-stats-row">
                                        <span className="rating">⭐ {story.rating}</span>
                                        <span className="difficulty-tag">{t(`difficulty.${story.difficulty.toLowerCase()}`)}</span>
                                    </div>
                                </div>
                                {completedStories.includes(story.id) && (
                                    <div className="read-badge-pro">
                                        <span className="check">✓</span>
                                    </div>
                                )}
                            </div>
                            <div className="card-info-pro">
                                <h3>{story.title[language]}</h3>
                                <p>{story.description[language]}</p>
                                <div className="card-footer-pro">
                                    <span className="pages-count">{story.content[language].length} pág.</span>
                                    <span className={`category-tag difficulty-${story.difficulty.toLowerCase()}`}>
                                        {t(`difficulty.${story.difficulty.toLowerCase()}`)}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {filteredStories.length === 0 && (
                    <div className="no-results-pro">
                        <div className="no-results-icon">📂</div>
                        <h2>{t('stories.no_results', 'No hay resultados')}</h2>
                        <p>{t('stories.no_results_desc', 'Prueba con otros términos o filtros.')}</p>
                        <button
                            className="reset-btn-pro"
                            onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
                        >
                            {t('common.reset', 'Ver todas')}
                        </button>
                    </div>
                )}
            </motion.div>

            <AnimatePresence>
                {selectedStory && (
                    <div className="modal-overlay-pro" onClick={() => setSelectedStory(null)}>
                        <motion.div
                            className="book-modal-pro"
                            initial={{ opacity: 0, scale: 0.9, y: 40 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 40 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="close-pro" onClick={() => setSelectedStory(null)}>✕</button>
                            <div className="book-modal-grid">
                                <div className="book-modal-left">
                                    <div className="pro-cover-wrapper">
                                        <img
                                            src={selectedStory.coverImage}
                                            alt={selectedStory.title[language]}
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400';
                                            }}
                                        />
                                        <div className="pro-cover-glow"></div>
                                    </div>
                                </div>
                                <div className="book-modal-right">
                                    <div className="modal-meta-pro">
                                        <span className="cat-pill">{t(`category.${selectedStory.category.toLowerCase()}`)}</span>
                                        <span className="difficulty-txt">{t(`difficulty.${selectedStory.difficulty.toLowerCase()}`)}</span>
                                    </div>
                                    <h2 className="modal-title-pro">{selectedStory.title[language]}</h2>
                                    <div className="rating-row-pro">
                                        <div className="stars-pro">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <span key={i} className={i < Math.floor(selectedStory.rating) ? "star-fill" : "star-empty"}>★</span>
                                            ))}
                                        </div>
                                        <span className="rating-txt">{selectedStory.rating} ({selectedStory.ratingCount})</span>
                                    </div>

                                    <div className="description-container-pro">
                                        <p>{selectedStory.description[language]}</p>
                                    </div>

                                    <div className="modal-actions-pro">
                                        <button
                                            className="pro-btn-primary"
                                            onClick={() => navigate(`/practice/${selectedStory.id}`, {
                                                state: { restart: savedProgress && savedProgress.pageIndex > 0 ? false : true }
                                            })}
                                        >
                                            {savedProgress && savedProgress.pageIndex > 0
                                                ? t('practice.resume.continue')
                                                : t('stories.modal.start')}
                                            <span className="arrow">→</span>
                                        </button>
                                        <span className="length-info">{selectedStory.content[language].length} {t('common.pages', 'páginas')}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Stories;
