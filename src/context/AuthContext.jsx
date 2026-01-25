import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for saved user on mount
        const savedUser = localStorage.getItem('tiptales_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Standard mock login logic
        const users = JSON.parse(localStorage.getItem('tiptales_db_users') || '[]');
        const found = users.find(u => (u.email === email || u.name === email) && u.password === password);

        if (found) {
            const userData = { ...found, password: '' };
            setUser(userData);
            localStorage.setItem('tiptales_user', JSON.stringify(userData));
            return { success: true };
        } else {
            // Dev demo account
            if ((email === 'demo@tiptales.com' || email === 'demo') && password === 'demo') {
                const devUser = { name: 'Demo User', email: 'demo@tiptales.com', isPremium: true, xp: 5000, level: 12, stats: { wpm_avg: 85, stories_completed: 24 } };
                setUser(devUser);
                localStorage.setItem('tiptales_user', JSON.stringify(devUser));
                return { success: true };
            }
            return { success: false, error: 'Credenciales inválidas' };
        }
    };

    const signup = (name, email, password) => {
        const users = JSON.parse(localStorage.getItem('tiptales_db_users') || '[]');

        if (users.find(u => u.email === email)) {
            return { success: false, error: 'User already exists' };
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            isPremium: false,
            xp: 0,
            level: 1,
            stats: { wpm_avg: 0, stories_completed: 0 }
        };

        users.push(newUser);
        localStorage.setItem('tiptales_db_users', JSON.stringify(users));

        // Auto login
        const userData = { ...newUser, password: '' };
        setUser(userData);
        localStorage.setItem('tiptales_user', JSON.stringify(userData));

        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('tiptales_user');
    };

    const updateStats = (wpm) => {
        if (!user) return;

        // Update user stats logic
        const updatedUser = { ...user };
        updatedUser.xp += 50; // Simple XP gain
        updatedUser.stats.wpm_avg = Math.round((updatedUser.stats.wpm_avg + wpm) / 2); // Simple moving average
        updatedUser.stats.stories_completed += 1;

        // Level up logic
        const nextLevelXp = updatedUser.level * 1000;
        if (updatedUser.xp >= nextLevelXp) {
            updatedUser.level += 1;
        }

        setUser(updatedUser);
        localStorage.setItem('tiptales_user', JSON.stringify(updatedUser));

        // Update in DB
        const users = JSON.parse(localStorage.getItem('tiptales_db_users') || '[]');
        const index = users.findIndex(u => u.email === user.email);
        if (index !== -1) {
            users[index] = { ...users[index], ...updatedUser }; // Merge new stats
            // Restore password which is missing from state
            users[index].password = users[index].password || 'demo';
            localStorage.setItem('tiptales_db_users', JSON.stringify(users));
        }
    };

    const value = {
        user,
        login,
        signup,
        logout,
        updateStats,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
