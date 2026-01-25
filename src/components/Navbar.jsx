import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import SettingsModal from './SettingsModal';
import './Navbar.css';

const Navbar = () => {
    const { t, language } = useLanguage();
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    return (
        <>
            <nav className="navbar">
                <div className="container navbar-content">
                    <div className="logo">
                        <span className="logo-tip">TIP</span>
                        <span className="logo-tales">TALES</span>
                    </div>

                    <div className="nav-links">
                        <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                            {t('nav.home')}
                        </NavLink>
                        <NavLink to="/stories" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                            {t('nav.stories')}
                        </NavLink>
                        <NavLink to="/challenges" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                            {t('nav.challenges', 'TAREAS')}
                        </NavLink>
                        <NavLink to="/tournaments" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                            {t('nav.tournaments', 'Torneos')}
                        </NavLink>
                    </div>

                    <div className="nav-actions">
                        {/* Open Settings Modal directly for donation too */}


                        <button
                            className="settings-btn"
                            title={t('nav.settings')}
                            onClick={() => setIsSettingsOpen(true)}
                        >
                            ⚙️
                        </button>
                        <NavLink to="/profile" className="profile-btn" title={t('nav.profile')}>
                            👤
                        </NavLink>
                    </div>
                </div>
            </nav >

            {/* Render Modal */}
            {isSettingsOpen && <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />}
        </>
    );
};

export default Navbar;
