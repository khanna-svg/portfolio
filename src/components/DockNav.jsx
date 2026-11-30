import React from 'react';

const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    )
  },
  {
    id: 'about',
    label: 'About',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    )
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  }
];

export default function DockNav({ activePage, setActivePage }) {
  return (
    <>
      {/* FIXED RIGHT-EDGE DOCK NAVIGATION (Desktop: lg:flex) */}
      <aside className="fixed right-4 lg:right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4 lg:gap-5">
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className="group relative flex items-center justify-end cursor-pointer"
              aria-label={item.label}
            >
              {/* Tooltip Label */}
              <span className="absolute right-14 px-4 py-2 rounded-full bg-primary text-white font-poppins text-xs font-semibold tracking-wider uppercase opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-md">
                {item.label}
              </span>

              {/* Circle Icon */}
              <div
                className={`w-11 h-11 lg:w-12 lg:h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 group-hover:bg-primary group-hover:text-white'
                }`}
              >
                {item.icon}
              </div>
            </button>
          );
        })}
      </aside>

      {/* MOBILE BOTTOM DOCK (Mobile & Tablet: lg:hidden) */}
      <nav className="lg:hidden fixed bottom-3 sm:bottom-4 inset-x-4 z-40 bg-white/95 dark:bg-dark-card/95 backdrop-blur-md border border-neutral-200 dark:border-neutral-700 rounded-full px-5 sm:px-6 py-2.5 sm:py-3 shadow-2xl flex items-center justify-between max-w-xs sm:max-w-sm mx-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`p-1.5 sm:p-2 transition-colors cursor-pointer ${
                isActive ? 'text-primary' : 'text-neutral-600 dark:text-neutral-400 hover:text-primary'
              }`}
              aria-label={item.label}
            >
              {item.icon}
            </button>
          );
        })}
      </nav>
    </>
  );
}
