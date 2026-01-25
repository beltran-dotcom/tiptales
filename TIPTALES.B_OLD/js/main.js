/**
 * TIPTALES.B - Core Script
 * Comprehensive Vanilla JS implementation of the TipTales platform.
 */

// --- State Management ---
const State = {
    language: localStorage.getItem('tiptales_lang') || 'es',
    settings: JSON.parse(localStorage.getItem('tiptales_settings')) || {
        expressMode: false,
        expressOptions: { accents: true, punctuation: true, caps: true },
        fontFamily: 'modern',
        fontSize: 'medium',
        textColor: '#e4e4e7',
        soundEnabled: true,
        soundProfile: 'thocky'
    },
    currentStory: null,
    userInput: '',
    startTime: null,
    wpm: 0,
    accuracy: 100,
    pageIndex: 0,
    isFinished: false
};

// --- Translation Engine ---
function t(key) {
    const keys = key.split('.');
    let value = TIPTALES_DATA.translations[State.language];
    for (const k of keys) {
        value = value?.[k];
        if (!value) break;
    }
    return value || key;
}

function updateTranslations() {
    document.querySelectorAll('[data-t]').forEach(el => {
        const key = el.getAttribute('data-t');
        el.innerText = t(key);
    });
}

// --- Routing System ---
function initRouter() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();
}

function handleRoute() {
    const hash = window.location.hash || '#home';
    const content = document.getElementById('app-content');

    // Auth Check for protected routes
    const protectedRoutes = ['#stories', '#challenges', '#tournaments', '#profile'];
    if (protectedRoutes.some(r => hash.startsWith(r)) && !window.Auth.isAuthenticated()) {
        window.location.hash = '#home';
        openAuthModal();
        return;
    }

    if (hash.startsWith('#practice/')) {
        const storyId = hash.split('/')[1];
        if (!window.Auth.isAuthenticated()) {
            window.location.hash = '#home';
            openAuthModal();
            return;
        }
        renderPractice(storyId);
    } else {
        switch (hash) {
            case '#stories': renderStories(); break;
            case '#challenges': renderChallenges(); break;
            case '#tournaments': renderTournaments(); break;
            case '#premium': renderPremium(); break;
            case '#profile': renderProfile(); break;
            default: renderHome();
        }
    }
    updateTranslations();
    updateNavUI();
    window.scrollTo(0, 0);
}

function updateNavUI() {
    const authGroup = document.getElementById('auth-nav-group');
    const userGroup = document.getElementById('user-nav-group');

    if (window.Auth && window.Auth.isAuthenticated()) {
        authGroup.classList.add('hidden');
        userGroup.classList.remove('hidden');
    } else {
        authGroup.classList.remove('hidden');
        userGroup.classList.add('hidden');
    }
}

// --- Page Renderers ---

function renderHome() {
    const content = document.getElementById('app-content');
    content.innerHTML = `
        <div class="home-hero">
            <div class="hero-content container">
                <h1 class="hero-title animate-in">TIPTALES</h1>
                <p class="hero-subtitle" data-t="home.subtitle">${t('home.subtitle')}</p>
                <div class="hero-actions">
                    <button class="cta-btn primary" id="hero-cta-btn" data-t="home.cta">${t('home.cta')}</button>
                    <a href="#premium" class="cta-btn secondary" data-t="nav.premium">${t('nav.premium')}</a>
                </div>
            </div>
        </div>

        <section class="home-features container">
            <div class="feature-grid">
                <div class="feature-card">
                    <div class="feature-icon">🎭</div>
                    <h3 data-t="home.immersion.title">${t('home.immersion.title')}</h3>
                    <p data-t="home.immersion.desc">${t('home.immersion.desc')}</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">⚡</div>
                    <h3 data-t="home.speed.title">${t('home.speed.title')}</h3>
                    <p data-t="home.speed.desc">${t('home.speed.desc')}</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">🏆</div>
                    <h3 data-t="home.game.title">${t('home.game.title')}</h3>
                    <p data-t="home.game.desc">${t('home.game.desc')}</p>
                </div>
            </div>
        </section>

        <section class="home-benefits bg-alt">
            <div class="container">
                <div class="section-header center">
                    <h2 data-t="home.benefits.title">${t('home.benefits.title')}</h2>
                    <p class="section-intro" data-t="home.benefits.intro">${t('home.benefits.intro')}</p>
                </div>
                <div class="benefits-grid">
                    <div class="benefit-item">
                        <div class="benefit-head">
                            <span class="benefit-stat">20+</span>
                            <h4 data-t="home.benefits.time.title">${t('home.benefits.time.title')}</h4>
                        </div>
                        <p data-t="home.benefits.time.desc">${t('home.benefits.time.desc')}</p>
                    </div>
                    <div class="benefit-item">
                        <div class="benefit-head">
                            <span class="benefit-stat">100%</span>
                            <h4 data-t="home.benefits.focus.title">${t('home.benefits.focus.title')}</h4>
                        </div>
                        <p data-t="home.benefits.focus.desc">${t('home.benefits.focus.desc')}</p>
                    </div>
                    <div class="benefit-item">
                        <div class="benefit-head">
                            <span class="benefit-stat">PRO</span>
                            <h4 data-t="home.benefits.career.title">${t('home.benefits.career.title')}</h4>
                        </div>
                        <p data-t="home.benefits.career.desc">${t('home.benefits.career.desc')}</p>
                    </div>
                </div>
            </div>
        </section>

        <div class="home-quote container">
            <div class="quote-content">
                <p data-t="home.quote.text">${t('home.quote.text')}</p>
                <span data-t="home.quote.author">${t('home.quote.author')}</span>
            </div>
        </div>

        <footer class="app-footer">
            <div class="container footer-content">
                <div class="footer-left">
                    <span class="logo sm">TIPTALES</span>
                    <p data-t="settings.footer">${t('settings.footer')}</p>
                </div>
                <div class="footer-links">
                    <a href="https://twitter.com/tiptales" target="_blank">Twitter</a>
                    <a href="mailto:support@tiptales.com">Support</a>
                </div>
            </div>
        </footer>
    `;

    document.getElementById('hero-cta-btn').addEventListener('click', () => {
        if (window.Auth && window.Auth.isAuthenticated()) {
            window.location.hash = '#stories';
        } else {
            window.openAuthModal();
        }
    });
}

function renderStories() {
    const content = document.getElementById('app-content');
    const isPremiumUser = window.Auth && window.Auth.isPremium();

    let storiesHtml = TIPTALES_DATA.stories.map(story => {
        const isLocked = story.premium && !isPremiumUser;
        return `
            <div class="story-card ${isLocked ? 'locked' : ''}" onclick="${isLocked ? "window.location.hash = '#premium'" : `window.location.hash = '#practice/${story.id}'`}">
                <div class="story-cover-container">
                    <img src="${story.coverImage}" alt="${story.title[State.language]}" class="story-cover">
                    ${story.premium ? '<span class="premium-tag">💎</span>' : ''}
                    ${isLocked ? '<div class="lock-overlay"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></div>' : ''}
                </div>
                <div class="story-info" style="padding: 1.5rem;">
                    <h3 style="margin-bottom: 0.5rem; color: #fff; font-size: 1.3rem;">${story.title[State.language]}</h3>
                    <p style="font-size: 0.9rem; color: var(--color-text-dim); margin-bottom: 1.5rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${story.description[State.language]}</p>
                    <div class="story-meta" style="display: flex; justify-content: space-between; align-items: center;">
                        <span class="difficulty ${story.difficulty.toLowerCase()}">${t('difficulty.' + story.difficulty.toLowerCase())}</span>
                        <span class="rating">⭐ ${story.rating}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    content.innerHTML = `
        <div class="stories-header container">
            <h2 data-t="nav.stories">${t('nav.stories')}</h2>
            <p data-t="stories.subtitle">${t('stories.subtitle')}</p>
        </div>
        <div class="stories-grid container">
            ${storiesHtml}
        </div>
    `;
}

// --- Typing Engine Logic ---

function renderPractice(storyId) {
    const story = TIPTALES_DATA.stories.find(s => s.id === storyId);
    if (!story) return (window.location.hash = '#stories');

    State.currentStory = story;
    State.userInput = '';
    State.pageIndex = 0;
    State.isFinished = false;
    State.wpm = 0;
    State.accuracy = 100;

    const content = document.getElementById('app-content');
    content.innerHTML = `
        <div class="practice-container ${State.settings.fontFamily}">
            <div class="practice-header container">
                <button class="back-btn" onclick="window.location.hash = '#stories'">←</button>
                <div class="story-meta">
                    <h2 class="practice-title">${story.title[State.language]}</h2>
                    <span class="page-counter">${State.pageIndex + 1} / ${story.content[State.language].length}</span>
                </div>
                <div class="practice-actions">
                    <button class="action-btn" id="practice-settings-toggle">Aa</button>
                </div>
            </div>
            
            <div class="practice-paper-container container">
                <div id="typing-area" class="typing-area ${State.settings.fontSize}">
                    <!-- Text will be injected here -->
                </div>
            </div>

            <div class="practice-stats container">
                <div class="stat-item">
                    <span class="stat-label" data-t="practice.wpm">${t('practice.wpm')}</span>
                    <span id="wpm-val" class="stat-value">0</span>
                </div>
                <div class="progress-bar">
                    <div id="progress-fill" class="progress-fill" style="width: 0%; background-color: ${State.settings.textColor}"></div>
                </div>
                <div class="stat-item">
                    <span class="stat-label" data-t="practice.acc">${t('practice.acc')}</span>
                    <span id="acc-val" class="stat-value">100%</span>
                </div>
            </div>
        </div>
    `;

    initTypingEngine();
}

function initTypingEngine() {
    const textBody = TIPTALES_DATA.stories.find(s => s.id === State.currentStory.id).content[State.language][State.pageIndex];
    const typingArea = document.getElementById('typing-area');

    // Process text if express mode is on (simplified for now)
    let processedText = textBody;

    typingArea.innerHTML = processedText.split('').map((char, i) => `<span class="char pending" data-index="${i}">${char}</span>`).join('');

    document.addEventListener('keydown', handleGlobalKeyDown);
}

function handleGlobalKeyDown(e) {
    if (State.isFinished) return;
    if (e.key.length !== 1 && e.key !== 'Backspace' && e.key !== ' ') return;

    e.preventDefault();

    const textBody = State.currentStory.content[State.language][State.pageIndex];
    if (e.key === 'Backspace') {
        State.userInput = State.userInput.slice(0, -1);
    } else {
        State.userInput += e.key;
    }

    updateTypingVisuals(textBody);
    updateStats(textBody);
    playThock();
}

function updateTypingVisuals(text) {
    const chars = document.querySelectorAll('.char');
    chars.forEach((el, i) => {
        if (i < State.userInput.length) {
            const isCorrect = State.userInput[i] === text[i];
            el.className = `char ${isCorrect ? 'correct' : 'incorrect'}`;
            if (isCorrect) el.style.color = State.settings.textColor;
            else el.style.color = '#ef4444';
        } else if (i === State.userInput.length) {
            el.className = 'char active';
            el.style.color = '';
        } else {
            el.className = 'char pending';
            el.style.color = '';
        }
    });

    if (State.userInput.length === text.length) {
        finishPage();
    }
}

function updateStats(text) {
    // Basic WPM calculation
    if (!State.startTime) State.startTime = Date.now();
    const elapsedMinutes = (Date.now() - State.startTime) / 60000;
    const wordsTyped = State.userInput.length / 5;
    State.wpm = elapsedMinutes > 0 ? Math.round(wordsTyped / elapsedMinutes) : 0;

    // Accuracy
    let mistakes = 0;
    for (let i = 0; i < State.userInput.length; i++) {
        if (State.userInput[i] !== text[i]) mistakes++;
    }
    State.accuracy = State.userInput.length > 0 ? Math.round(((State.userInput.length - mistakes) / State.userInput.length) * 100) : 100;

    document.getElementById('wpm-val').innerText = State.wpm;
    document.getElementById('acc-val').innerText = State.accuracy + '%';
    document.getElementById('progress-fill').style.width = (State.userInput.length / text.length * 100) + '%';
}

function finishPage() {
    const totalPages = State.currentStory.content[State.language].length;
    if (State.pageIndex < totalPages - 1) {
        State.pageIndex++;
        State.userInput = '';
        setTimeout(initTypingEngine, 500);
    } else {
        State.isFinished = true;
        showCompletionModal();
    }
}

// --- Audio Effects ---
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playThock() {
    if (!State.settings.soundEnabled) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.setValueAtTime(150, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
}

// --- Page Renderers Continued ---

function renderChallenges() {
    const content = document.getElementById('app-content');
    let challengesHtml = TIPTALES_DATA.challenges.map(ch => `
        <div class="challenge-item ${ch.completed ? 'completed' : ''}">
            <div class="challenge-info">
                <h3>${ch.title[State.language]}</h3>
                <p>${ch.goal[State.language]}</p>
                <div class="progress-container">
                    <div class="progress-bar"><div class="progress-fill" style="width: ${ch.progress}%"></div></div>
                    <span class="progress-text">${ch.progress}%</span>
                </div>
            </div>
            <div class="challenge-reward">
                <span>${ch.reward}</span>
                <button class="claim-btn" ${!ch.completed || ch.claimed ? 'disabled' : ''}>
                    ${ch.claimed ? t('challenges.claimed') : t('challenges.claim')}
                </button>
            </div>
        </div>
    `).join('');

    content.innerHTML = `
        <div class="page-header container">
            <h2 data-t="challenges.title">${t('challenges.title')}</h2>
            <p data-t="challenges.subtitle">${t('challenges.subtitle')}</p>
        </div>
        <div class="challenges-list container">
            ${challengesHtml}
        </div>
    `;
}

function renderTournaments() {
    const content = document.getElementById('app-content');
    const tourneyStories = TIPTALES_DATA.stories.filter(s => s.category === 'Tournament');

    content.innerHTML = `
        <div class="page-header container">
            <h2 data-t="nav.tournaments">${t('nav.tournaments')}</h2>
            <p>Compite en desafíos especiales y escala en el ranking.</p>
        </div>
        <div class="stories-grid container">
            ${tourneyStories.map(story => `
                <div class="story-card tourney shiny-card" onclick="window.location.hash = '#practice/${story.id}'">
                    <div class="story-cover-container">
                        <img src="${story.coverImage}" class="story-cover">
                        <div class="tourney-overlay">🏆 LIVE</div>
                        <div class="shiny-effect"></div>
                    </div>
                    <div class="story-info">
                        <h3>${story.title[State.language]}</h3>
                        <p>${story.description[State.language]}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderPremium() {
    const content = document.getElementById('app-content');
    content.innerHTML = `
        <div class="premium-page container">
            <div class="premium-header">
                <h1 data-t="premium.title">${t('premium.title')}</h1>
                <p data-t="premium.subtitle">${t('premium.subtitle')}</p>
            </div>
            <div class="premium-grid">
                <div class="premium-plan">
                    <h3>Professional</h3>
                    <div class="price">4.99€<span>/mo</span></div>
                    <ul>
                        ${t('premium.features_list').map(f => `<li>✓ ${f}</li>`).join('')}
                    </ul>
                    <button class="cta-btn" data-t="premium.subscribe">${t('premium.subscribe')}</button>
                </div>
                <div class="premium-plan featured">
                    <div class="badge" data-t="premium.best_value">${t('premium.best_value')}</div>
                    <h3>Founder</h3>
                    <div class="price">39.99€<span>/yr</span></div>
                    <ul>
                        ${t('premium.features_list').map(f => `<li>✓ ${f}</li>`).join('')}
                        <li>✓ Founder Badge</li>
                        <li>✓ 2 Months Free</li>
                    </ul>
                    <button class="cta-btn bounce" data-t="premium.subscribe">${t('premium.subscribe')}</button>
                </div>
            </div>
        </div>
    `;
}

function renderProfile() {
    const content = document.getElementById('app-content');
    content.innerHTML = `
        <div class="profile-page container">
            <div class="profile-header">
                <div class="profile-avatar">BT</div>
                <div class="profile-info">
                    <h2>Usuario TipTales</h2>
                    <p>Level 24 • Advanced Writer</p>
                </div>
            </div>
            <div class="stats-grid">
                <div class="stat-card">
                    <span data-t="profile.stats.books">${t('profile.stats.books')}</span>
                    <strong>12</strong>
                </div>
                <div class="stat-card">
                    <span data-t="profile.stats.words">${t('profile.stats.words')}</span>
                    <strong>45,200</strong>
                </div>
                <div class="stat-card">
                    <span data-t="profile.stats.speed">${t('profile.stats.speed')}</span>
                    <strong>68 WPM</strong>
                </div>
                <div class="stat-card">
                    <span data-t="profile.stats.streak">${t('profile.stats.streak')}</span>
                    <strong>5 Days</strong>
                </div>
            </div>
        </div>
    `;
}

// --- Modal Handling ---
function initModals() {
    // Settings Modals
    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const closeSettings = document.getElementById('close-settings');
    const logoutBtn = document.getElementById('logout-btn');

    if (settingsBtn) settingsBtn.addEventListener('click', () => { settingsModal.classList.remove('hidden'); renderSettingsTab('general'); });
    if (closeSettings) closeSettings.addEventListener('click', () => settingsModal.classList.add('hidden'));
    if (logoutBtn) logoutBtn.addEventListener('click', () => window.Auth.logout());

    // Auth Modals
    const loginNavBtn = document.getElementById('login-nav-btn');
    const authModal = document.getElementById('auth-modal');
    const closeAuth = document.getElementById('close-auth');

    if (loginNavBtn) loginNavBtn.addEventListener('click', openAuthModal);
    if (closeAuth) closeAuth.addEventListener('click', () => authModal.classList.add('hidden'));

    // Form Switches
    document.getElementById('go-to-signup').addEventListener('click', (e) => { e.preventDefault(); showAuthView('signup'); });
    document.getElementById('go-to-login').addEventListener('click', (e) => { e.preventDefault(); showAuthView('login'); });

    // Form Submissions
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('signup-form').addEventListener('submit', handleSignup);
    document.getElementById('verify-form').addEventListener('submit', handleVerify);

    document.querySelectorAll('.sidebar-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            if (tab.classList.contains('danger')) return;
            document.querySelectorAll('.sidebar-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderSettingsTab(tab.dataset.tab);
        });
    });
}

window.openAuthModal = function () {
    document.getElementById('auth-modal').classList.remove('hidden');
    showAuthView('login');
};

function showAuthView(view) {
    document.querySelectorAll('.auth-view').forEach(v => v.classList.add('hidden'));
    document.getElementById(`${view}-view`).classList.remove('hidden');
}

async function handleLogin(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;
    try {
        await window.Auth.login(email, password);
        document.getElementById('auth-modal').classList.add('hidden');
        handleRoute();
    } catch (err) { alert(err.message); }
}

async function handleSignup(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;
    try {
        await window.Auth.register(email, password);
        State.pendingEmail = email;
        showAuthView('verify');
    } catch (err) { alert(err.message); }
}

async function handleVerify(e) {
    e.preventDefault();
    const code = e.target.querySelector('input').value;
    try {
        await window.Auth.verifyCode(State.pendingEmail, code);
        document.getElementById('auth-modal').classList.add('hidden');
        handleRoute();
    } catch (err) { alert(err.message); }
}

function renderSettingsTab(tab) {
    const content = document.getElementById('settings-tab-content');
    if (tab === 'general') {
        content.innerHTML = `
            <div class="setting-group">
                <label data-t="settings.language.label">${t('settings.language.label')}</label>
                <select id="lang-select">
                    <option value="es" ${State.language === 'es' ? 'selected' : ''}>Español</option>
                    <option value="en" ${State.language === 'en' ? 'selected' : ''}>English</option>
                </select>
            </div>
            <div class="setting-group" style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--color-border);">
                <label data-t="settings.support.label">${t('settings.support.label')}</label>
                <p style="color:var(--color-text-dim); font-size: 0.9rem; margin-bottom: 1rem;" data-t="settings.support.desc">${t('settings.support.desc')}</p>
                <button class="cta-btn primary" style="width: 100%;" data-t="settings.support.btn">${t('settings.support.btn')}</button>
            </div>
        `;
        document.getElementById('lang-select').addEventListener('change', (e) => {
            State.language = e.target.value;
            localStorage.setItem('tiptales_lang', State.language);
            updateTranslations();
            handleRoute(); // Re-render current page
        });
    } else {
        content.innerHTML = `<p style="color:var(--color-text-dim); padding: 2rem;">Configuración de ${tab} disponible en la versión completa.</p>`;
    }
}

// --- Logic ---
function showCompletionModal() {
    const div = document.createElement('div');
    div.className = 'modal-overlay';
    div.innerHTML = `
        <div class="modal-content completion-modal" style="display:flex; flex-direction:column; padding:3rem; text-align:center; height:auto; width:500px;">
            <h2 data-t="practice.finished.title">${t('practice.finished.title')}</h2>
            <div class="stats-summary" style="display:flex; justify-content:center; gap:2rem; margin:2rem 0;">
                <div class="final-stat"><span>WPM</span><strong>${State.wpm}</strong></div>
                <div class="final-stat"><span>ACC</span><strong>${State.accuracy}%</strong></div>
            </div>
            <div class="modal-actions" style="display:flex; gap:1rem; justify-content:center;">
                <button class="cta-btn" onclick="window.location.hash = '#stories'" data-t="practice.finished.more" style="background:transparent; border:1px solid var(--color-border);">${t('practice.finished.more')}</button>
                <button class="cta-btn" onclick="location.reload()" data-t="practice.finished.replay">${t('practice.finished.replay')}</button>
            </div>
        </div>
    `;
    document.body.appendChild(div);
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initRouter();
    initModals();
    updateTranslations();
});
