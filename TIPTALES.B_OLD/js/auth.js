/**
 * TIPTALES - Authentication Module
 * Handles Login, Registration, Password Reset, and Session Management.
 */

const Auth = {
    user: null,
    token: null,

    init() {
        const savedToken = localStorage.getItem('tiptales_token');
        const savedUser = localStorage.getItem('tiptales_user');

        if (savedToken && savedUser) {
            this.token = savedToken;
            this.user = JSON.parse(savedUser);
            console.log('Session restored for:', this.user.email);
            return true;
        }
        return false;
    },

    async login(email, password) {
        console.log('Attempting login for:', email);

        // Mock API Call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // In production, this would be a fetch to /api/login
                if (email && password.length >= 6) {
                    const mockUser = {
                        id: 'u-' + Date.now(),
                        email: email,
                        isPremium: false,
                        xp: 0,
                        level: 1
                    };
                    const mockToken = 'tt-token-' + btoa(email);

                    this.saveSession(mockUser, mockToken);
                    resolve({ success: true, user: mockUser });
                } else {
                    reject({ success: false, message: 'Invalid credentials' });
                }
            }, 800);
        });
    },

    async register(email, password) {
        console.log('Attempting registration for:', email);

        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email.includes('@') && password.length >= 6) {
                    // Start verification flow
                    resolve({ success: true, message: 'Verification code sent to ' + email });
                } else {
                    reject({ success: false, message: 'Invalid email or weak password' });
                }
            }, 800);
        });
    },

    async verifyCode(email, code) {
        // Mock verification
        if (code === '123456') { // Standard mock code
            const mockUser = {
                id: 'u-' + Date.now(),
                email: email,
                isPremium: false,
                xp: 0,
                level: 1
            };
            const mockToken = 'tt-token-' + btoa(email);
            this.saveSession(mockUser, mockToken);
            return { success: true, user: mockUser };
        }
        throw new Error('Invalid verification code');
    },

    saveSession(user, token) {
        this.user = user;
        this.token = token;
        localStorage.setItem('tiptales_token', token);
        localStorage.setItem('tiptales_user', JSON.stringify(user));
    },

    logout() {
        this.user = null;
        this.token = null;
        localStorage.removeItem('tiptales_token');
        localStorage.removeItem('tiptales_user');
        window.location.hash = '#home';
        location.reload(); // Refresh UI state
    },

    isAuthenticated() {
        return !!this.token;
    },

    isPremium() {
        return this.user && this.user.isPremium;
    },

    // Prepare for Stripe
    setPremiumStatus(status) {
        if (this.user) {
            this.user.isPremium = status;
            localStorage.setItem('tiptales_user', JSON.stringify(this.user));
            return true;
        }
        return false;
    }
};

// Export for use in main logic
window.Auth = Auth;
Auth.init();
