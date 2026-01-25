import React, { createContext, useState, useContext, useEffect } from 'react';

const SettingsContext = createContext();

export const useSettings = () => useContext(SettingsContext);

export const SettingsProvider = ({ children }) => {
    const [expressMode, setExpressMode] = useState(() => {
        const saved = localStorage.getItem('expressMode');
        return saved ? JSON.parse(saved) : false;
    });

    const [expressOptions, setExpressOptions] = useState(() => {
        const saved = localStorage.getItem('expressOptions');
        return saved ? JSON.parse(saved) : { accents: true, punctuation: true, caps: true };
    });

    const [fontFamily, setFontFamily] = useState(() => {
        return localStorage.getItem('fontFamily') || 'modern';
    });

    // Mock Premium Status - In a real app, this would come from an API or Auth
    // Global free access active - all users are treated as premium.
    const [isPremium, setIsPremium] = useState(true);

    useEffect(() => {
        localStorage.setItem('expressMode', JSON.stringify(expressMode));
    }, [expressMode]);

    useEffect(() => {
        localStorage.setItem('expressOptions', JSON.stringify(expressOptions));
    }, [expressOptions]);

    useEffect(() => {
        localStorage.setItem('fontFamily', fontFamily);
        // Apply font to body or a global variable
        const root = document.documentElement;
        let fontValue = "var(--font-main)";
        if (fontFamily === 'classic') fontValue = "var(--font-classic)";
        if (fontFamily === 'mono') fontValue = "var(--font-mono)";
        if (fontFamily === 'elegant') fontValue = "var(--font-elegant)";
        if (fontFamily === 'script') fontValue = "var(--font-script)";

        root.style.setProperty('--font-current', fontValue);
    }, [fontFamily]);

    useEffect(() => {
        localStorage.setItem('isPremium', JSON.stringify(isPremium));
    }, [isPremium]);

    const [soundEnabled, setSoundEnabled] = useState(() => {
        const saved = localStorage.getItem('soundEnabled');
        return saved ? JSON.parse(saved) : true;
    });

    useEffect(() => {
        localStorage.setItem('soundEnabled', JSON.stringify(soundEnabled));
    }, [soundEnabled]);

    const [textColor, setTextColor] = useState(() => {
        return localStorage.getItem('textColor') || '#22c55e'; // Default Green
    });

    const [soundProfile, setSoundProfile] = useState(() => {
        return localStorage.getItem('soundProfile') || 'thock';
    });

    const [fontSize, setFontSize] = useState(() => {
        return localStorage.getItem('fontSize') || 'medium';
    });

    useEffect(() => {
        localStorage.setItem('textColor', textColor);
        document.documentElement.style.setProperty('--text-color-current', textColor);
    }, [textColor]);

    useEffect(() => {
        localStorage.setItem('soundProfile', soundProfile);
    }, [soundProfile]);

    useEffect(() => {
        localStorage.setItem('fontSize', fontSize);
        const root = document.documentElement;
        let sizeValue = '1.5rem'; // medium
        if (fontSize === 'small') sizeValue = '1.3rem';
        if (fontSize === 'large') sizeValue = '1.7rem';
        root.style.setProperty('--font-size-current', sizeValue);
    }, [fontSize]);

    const value = React.useMemo(() => ({
        expressMode,
        setExpressMode,
        expressOptions,
        setExpressOptions,
        fontFamily,
        setFontFamily,
        textColor,
        setTextColor,
        soundEnabled,
        setSoundEnabled,
        soundProfile,
        setSoundProfile,
        fontSize,
        setFontSize,
        isPremium,
        setIsPremium
    }), [expressMode, expressOptions, fontFamily, textColor, soundEnabled, soundProfile, fontSize, isPremium]);

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
};
