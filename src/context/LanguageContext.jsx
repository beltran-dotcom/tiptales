import React, { createContext, useState, useContext, useEffect } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('tiptales_lang') || 'es';
    });

    useEffect(() => {
        localStorage.setItem('tiptales_lang', language);
    }, [language]);

    const t = React.useCallback((key, defaultValue = '') => {
        const langCode = language || 'es'; // Fallback
        const keys = key.split('.');
        let value = translations[langCode] || translations['es']; // Fallback to ES if lang missing

        for (const k of keys) {
            value = value?.[k];
            if (!value) break;
        }

        return value || defaultValue || key;
    }, [language]);

    const toggleLanguage = React.useCallback(() => {
        setLanguage(prev => prev === 'es' ? 'en' : 'es');
    }, []);

    const value = React.useMemo(() => ({
        language,
        setLanguage,
        t,
        toggleLanguage
    }), [language, t, toggleLanguage]);

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
