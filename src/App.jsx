import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { SettingsProvider } from './context/SettingsContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Stories from './pages/Stories';
import Practice from './pages/Practice';
import Premium from './pages/Premium';
import Settings from './pages/Settings';
import Tournaments from './pages/Tournaments';
import Challenges from './pages/Challenges';
import Profile from './pages/Profile';

function App() {
  return (
    <LanguageProvider>
      <SettingsProvider>
        <Router>
          <div className="app">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/stories" element={<Stories />} />
              <Route path="/tournaments" element={<Tournaments />} />
              <Route path="/practice/:storyId" element={<Practice />} />
              <Route path="/premium" element={<Premium />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/challenges" element={<Challenges />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </div>
        </Router>
      </SettingsProvider>
    </LanguageProvider>
  );
}

export default App;
