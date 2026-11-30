import React, { useState, useEffect } from 'react';

const COLORS = [
  { name: 'Purple', hex: '#6652ab' },
  { name: 'Red', hex: '#e63946' },
  { name: 'Blue', hex: '#2196f3' },
  { name: 'Goldenrod', hex: '#e67e22' },
  { name: 'Green', hex: '#2ecc71' },
  { name: 'Pink', hex: '#e056fd' },
  { name: 'Lime', hex: '#00b894' },
  { name: 'Orange', hex: '#ff5722' },
  { name: 'Yellow', hex: '#f1c40f' },
  { name: 'Violet', hex: '#9c27b0' }
];

export default function StyleSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [accentColor, setAccentColor] = useState('#6652ab');

  // Initialize theme & accent color from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    const isDarkMode = savedTheme === 'dark';
    setIsDark(isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    const savedColor = localStorage.getItem('portfolio-accent-color') || '#6652ab';
    setAccentColor(savedColor);
    document.documentElement.style.setProperty('--primary', savedColor);
  }, []);

  const handleColorChange = (hex) => {
    setAccentColor(hex);
    document.documentElement.style.setProperty('--primary', hex);
    localStorage.setItem('portfolio-accent-color', hex);
  };

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  };

  return (
    <div
      id="style-switcher"
      className={`fixed top-4 sm:top-8 left-0 z-50 flex items-start transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-[220px]'
      }`}
    >
      {/* Drawer Panel (with smooth rounded-br-2xl corner) */}
      <div className="w-[220px] bg-white dark:bg-[#1f1f1f] p-5 border border-neutral-200 dark:border-neutral-700 rounded-br-2xl shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-700">
          <h4 className="font-poppins font-semibold text-sm text-neutral-900 dark:text-white">
            Theme Colors
          </h4>
          <button
            onClick={() => setIsOpen(false)}
            className="text-neutral-400 hover:text-neutral-700 dark:hover:text-white text-lg leading-none cursor-pointer"
            aria-label="Close theme switcher"
          >
            &times;
          </button>
        </div>

        {/* 10-Color Grid */}
        <div className="grid grid-cols-5 gap-2.5">
          {COLORS.map((c) => (
            <button
              key={c.hex}
              onClick={() => handleColorChange(c.hex)}
              className={`w-7 h-7 rounded-full transition-transform hover:scale-110 active:scale-95 cursor-pointer ${
                accentColor === c.hex ? 'ring-2 ring-offset-2 ring-neutral-400 dark:ring-neutral-500 scale-105' : ''
              }`}
              style={{ backgroundColor: c.hex }}
              title={c.name}
              aria-label={c.name}
            />
          ))}
        </div>

        {/* Dark / Light Toggle */}
        <div className="pt-2 border-t border-neutral-200 dark:border-neutral-700 flex items-center justify-between text-xs font-poppins">
          <span className="text-neutral-600 dark:text-neutral-400 font-medium">Dark / Light</span>
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center hover:scale-105 transition shadow-sm border border-neutral-200 dark:border-neutral-700 cursor-pointer"
            aria-label="Toggle dark/light theme"
          >
            {isDark ? (
              <svg className="w-4 h-4 text-amber-500 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-neutral-700 dark:text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Settings Gear Button (Flush top border & rounded-r-xl) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 sm:w-11 sm:h-11 bg-white dark:bg-[#1f1f1f] text-neutral-800 dark:text-white border border-l-0 border-neutral-200 dark:border-neutral-700 rounded-r-xl shadow-lg flex items-center justify-center hover:scale-105 transition cursor-pointer"
        aria-label="Open theme switcher"
      >
        <svg className="w-5 h-5 animate-spin-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>
    </div>
  );
}
