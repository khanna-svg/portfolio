import React, { useState } from 'react';
import BackgroundAccent from './components/BackgroundAccent';
import StyleSwitcher from './components/StyleSwitcher';
import DockNav from './components/DockNav';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

export default function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="relative min-h-screen lg:h-screen flex flex-col justify-center py-10 lg:py-0 pb-28 lg:pb-0">
      {/* Signature Full-Height Diagonal Accent Block (Only on Home Page) */}
      {activePage === 'home' && <BackgroundAccent />}

      {/* 10-Color Style Switcher & Theme Toggle */}
      <StyleSwitcher />

      {/* Floating Desktop & Mobile Dock Navigation */}
      <DockNav activePage={activePage} setActivePage={setActivePage} />

      {/* Dynamic Page Views (Instant SPA transitions with zero page reload!) */}
      {activePage === 'home' && <Home onNavigate={setActivePage} />}
      {activePage === 'about' && <About />}
      {activePage === 'projects' && <Projects />}
      {activePage === 'contact' && <Contact />}
    </div>
  );
}
