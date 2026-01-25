import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { stories } from '../data/stories';
import './Home.css';

const Home = () => {
    const { t, language } = useLanguage();
    const navigate = useNavigate();
    const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    const benefits = [
        {
            id: 'time',
            icon: '⏱️',
            title: t('home.benefits.time.title', 'Ahorra 20 días al año'),
            short: t('home.benefits.time.short', 'Recupera tiempo valioso'),
            desc: t('home.benefits.time.desc', 'Incrementar tu velocidad de 40 a 70 WPM libera cientos de horas anuales que puedes dedicar a proyectos creativos o descanso')
        },
        {
            id: 'focus',
            icon: '🧠',
            title: t('home.benefits.focus.title', 'Piensa y crea sin barreras'),
            short: t('home.benefits.focus.short', 'Fluidez mental total'),
            desc: t('home.benefits.focus.desc', 'Elimina la fricción entre tu mente y la pantalla para que tus ideas fluyan directamente sin interrupciones técnicas')
        },
        {
            id: 'career',
            icon: '💼',
            title: t('home.benefits.career.title', 'Impulsa tu carrera profesional'),
            short: t('home.benefits.career.short', 'Eficiencia laboral superior'),
            desc: t('home.benefits.career.desc', 'Destaca por tu rapidez en informes, comunicaciones y código entregando resultados de alta calidad en la mitad de tiempo')
        }
    ];

    // Determine high-rated stories for the "Top Rated" section
    const topRatedStories = stories
        .filter(s => s.rating >= 4.8 && s.category !== 'Tournament')
        .slice(0, 3);

    // Animation for hero text scrolling
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start end", "end start"]
    });
    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-35%"]);

    return (
        <div className="home-container" ref={targetRef}>
            {/* Hero Section */}
            <section className="hero-section">
                <div className="sticky-content">
                    <motion.div style={{ x }} className="hero-scroll-text">
                        <div className="scroll-item">TIPTALES</div>
                        <div className="scroll-item outline">TIPTALES</div>
                        <div className="scroll-item">TIPTALES</div>
                    </motion.div>
                </div>

                <div className="hero-overlay">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="hero-subtitle"
                    >
                        {t('home.subtitle')}
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 }}
                        className="hero-cta-group"
                    >
                        <button className="cta-button-primary" onClick={() => navigate('/stories')}>
                            {t('home.cta')}
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Benefits of Typing Section */}
            <section className="benefits-section">
                <div className="container">
                    <div className="benefits-content">
                        <div className="benefits-text">
                            <h2>{t('home.benefits.title', 'Por qué mejorar tu mecanografía')}</h2>
                            <p className="benefits-intro">
                                {t('home.benefits.intro', 'El tiempo es tu recurso más valioso. Escribir rápido no es solo una habilidad, es un superpoder en la era digital.')}
                            </p>
                            <div className="benefits-grid-modern">
                                {benefits.map((b) => (
                                    <div key={b.id} className="benefit-card-new">
                                        <div className="benefit-icon-wrapper">{b.icon}</div>
                                        <h3>{b.title}</h3>
                                        <p>{b.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="benefits-visual">
                            <div className="stat-card">
                                <span className="stat-value">21x</span>
                                <span className="stat-label">Más Productivo</span>
                            </div>
                            <div className="stat-card">
                                <span className="stat-value">+60h</span>
                                <span className="stat-label">Ahorro Mensual</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features / Why TipTales (Existing) */}
            <section className="features-section">
                <div className="container">
                    <div className="features-grid">
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="feature-box immersion-box"
                        >
                            <div className="feature-icon">✨</div>
                            <h3>{t('home.immersion.title')}</h3>
                            <p>{t('home.immersion.desc')}</p>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="feature-box speed-box"
                        >
                            <div className="feature-icon">⚡</div>
                            <h3>{t('home.speed.title')}</h3>
                            <p>{t('home.speed.desc')}</p>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="feature-box game-box"
                        >
                            <div className="feature-icon">🏆</div>
                            <h3>{t('home.game.title')}</h3>
                            <p>{t('home.game.desc')}</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Top Rated 2D Book Showcase (Direct Link) */}
            <section className="top-rated-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Top Rated Collection</h2>
                        <div className="separator"></div>
                    </div>
                    <div className="books-showcase-2d">
                        {topRatedStories.map((story) => (
                            <div
                                className="book-card-2d"
                                key={story.id}
                                onClick={() => navigate(`/practice/${story.id}`)}
                                title={`Leer ${story.title[language]}`}
                            >
                                <div className="book-cover-2d">
                                    <img src={story.coverImage} alt={story.title[language]} loading="lazy" />
                                    <div className="play-overlay">▶</div>
                                </div>
                                <h3>{story.title[language]}</h3>
                                <div className="book-rating-2d">★ {story.rating}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Interactive Community Ticker */}
            <div className="community-ticker">
                <div className="ticker-track">
                    <span>🔥 User88 just finished "Neon Code" (110 WPM)</span>
                    <span>🏆 New Tournament Starting in 5m</span>
                    <span>✨ Sarah_Writes joined the movement</span>
                    <span>🔥 User88 just finished "Neon Code" (110 WPM)</span>
                    <span>🏆 New Tournament Starting in 5m</span>
                    <span>✨ Sarah_Writes joined the movement</span>
                </div>
            </div>

            {/* Final Login Section */}
            <section className="home-login-section">
                <div className="container">
                    <div className="login-card-home">
                        <div className="login-visual">
                            <span className="icon">🔒</span>
                            <h2>{t('home.login.title', 'Tu progreso, contigo')}</h2>
                            <p>{t('home.login.desc', 'Inicia sesión para guardar tu velocidad y racha diaria.')}</p>
                        </div>
                        <div className="login-form-area">
                            <div className="auth-tabs">
                                <button
                                    className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
                                    onClick={() => setAuthMode('login')}
                                >
                                    Iniciar Sesión
                                </button>
                                <button
                                    className={`auth-tab ${authMode === 'signup' ? 'active' : ''}`}
                                    onClick={() => setAuthMode('signup')}
                                >
                                    Registrarse
                                </button>
                            </div>

                            <form className="auth-form" onSubmit={(e) => {
                                e.preventDefault();
                                // Simulated logic: reload to show logged in state
                                window.location.reload();
                            }}>
                                {authMode === 'signup' && (
                                    <input
                                        type="text"
                                        placeholder="Nombre de usuario"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                )}
                                <input
                                    type="email"
                                    placeholder="email@ejemplo.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                <input
                                    type="password"
                                    placeholder="Contraseña"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button type="submit" className="cta-button-primary">
                                    {authMode === 'login' ? 'Entrar ahora' : 'Crear mi cuenta'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
