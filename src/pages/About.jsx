import React, { useState } from 'react';

export default function About() {
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);

  const handleDownloadCV = () => {
    // In React, we can trigger download or copy contact info
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 space-y-4 my-auto animate-fadeIn">
      {/* Title & View Switcher Tabs */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-3 text-center sm:text-left">
        <div>
          <h1 className="font-poppins text-2xl sm:text-4xl font-extrabold uppercase text-neutral-900 dark:text-white leading-tight">
            About <span className="text-primary">Me</span>
          </h1>
        </div>

        {/* Compact Section Tabs */}
        <div className="flex items-center justify-center gap-1 sm:gap-1.5 p-1 rounded-full border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-dark-card text-xs font-poppins font-semibold overflow-x-auto max-w-full">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'skills', label: 'My Skills' },
            { id: 'experience', label: 'Timeline' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 sm:px-4 py-1.5 rounded-full transition shadow-sm cursor-pointer text-[11px] sm:text-xs ${activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: OVERVIEW (Personal Info + Stats) */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center py-2 animate-fadeIn">
          {/* Info Left */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <h2 className="font-poppins font-bold text-base sm:text-lg text-neutral-900 dark:text-white">
              Personal Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 sm:gap-y-3 gap-x-6 text-xs sm:text-sm">
              <div>
                <span className="text-neutral-500 dark:text-neutral-400 font-medium">First Name: </span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">Ryan</span>
              </div>
              <div>
                <span className="text-neutral-500 dark:text-neutral-400 font-medium">Last Name: </span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">Figueroa</span>
              </div>
              <div>
                <span className="text-neutral-500 dark:text-neutral-400 font-medium">Nationality: </span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">Filipino</span>
              </div>
              <div>
                <span className="text-neutral-500 dark:text-neutral-400 font-medium">Phone: </span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">0963-804-0781</span>
              </div>
              <div>
                <span className="text-neutral-500 dark:text-neutral-400 font-medium">Address: </span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">San Angel, San Jose Antique</span>
              </div>
              <div>
                <span className="text-neutral-500 dark:text-neutral-400 font-medium">Languages: </span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">Filipino, English</span>
              </div>
              <div>
                <span className="text-neutral-500 dark:text-neutral-400 font-medium">GitHub: </span>
                <a href="https://github.com/khanna-svg" target="_blank" rel="noreferrer" className="text-primary font-bold hover:underline">
                  @khanna-svg
                </a>
              </div>
              <div>
                <span className="text-neutral-500 dark:text-neutral-400 font-medium">Email: </span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">ynarfigueroa@gmail.com</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="./Ryan_Figueroa_Resume.pdf"
                download="Ryan_Figueroa_Resume.pdf"
                onClick={handleDownloadCV}
                className="split-btn group relative inline-flex items-center gap-4 px-6 sm:px-7 py-3 rounded-full border-2 border-primary text-neutral-900 dark:text-white font-poppins font-bold text-xs uppercase tracking-wider overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
              >
                <span className="btn-slider absolute inset-0 bg-primary translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                <span className="relative z-10 group-hover:text-white transition-colors">
                  {copied ? 'Downloaded!' : 'Download CV'}
                </span>
                <span className="relative z-10 w-8 h-8 -mr-4 rounded-full bg-primary text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          {/* Stats Right */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 sm:gap-3.5">
            {[
              { val: '3', label: 'Completed Projects' },
              { val: '2', label: 'Live Deployments' },
              { val: '3', label: 'Full-Stack Builds' }
            ].map((stat, i) => (
              <div key={i} className="p-3.5 sm:p-5 rounded-2xl border border-neutral-200 dark:border-dark-border bg-neutral-50 dark:bg-dark-card space-y-1 shadow-sm">
                <span className="font-poppins text-2xl sm:text-3xl font-extrabold text-primary">{stat.val}</span>
                <p className="font-poppins text-[10px] sm:text-[11px] font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: SKILLS (Circular SVG Progress Rings) */}
      {activeTab === 'skills' && (
        <div className="py-6 animate-fadeIn">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 justify-items-center">
            {[
              { label: 'Laravel / Blade', percent: 45, offset: 138.2 },
              { label: 'PHP', percent: 45, offset: 138.2 },
              { label: 'Tailwind CSS', percent: 30, offset: 175.1 },
              { label: 'MS Office', percent: 70, offset: 75.4 },
              { label: 'Supabase', percent: 40, offset: 150.7 },
              { label: 'MySQL', percent: 40, offset: 150.7 },
              { label: 'JavaScript', percent: 40, offset: 150.7 },
              { label: 'Java', percent: 45, offset: 138.2 }
            ].map((skill, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" className="text-neutral-200 dark:text-neutral-800" fill="transparent" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="var(--primary)"
                      strokeWidth="8"
                      strokeDasharray="251.2"
                      strokeDashoffset={skill.offset}
                      strokeLinecap="round"
                      fill="transparent"
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <span className="absolute font-poppins font-bold text-base text-neutral-900 dark:text-white">
                    {skill.percent}%
                  </span>
                </div>
                <span className="font-poppins font-semibold text-xs text-neutral-800 dark:text-neutral-200">
                  {skill.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: TIMELINE (Experience & Education) */}
      {activeTab === 'experience' && (
        <div className="py-4 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {/* Experience */}
            <div className="space-y-4">
              <h3 className="font-poppins font-bold text-base text-neutral-900 dark:text-white">
                Experience
              </h3>
              <div className="relative pl-6 sm:pl-7 space-y-6 sm:space-y-7 border-l border-neutral-300 dark:border-neutral-800 text-xs">
                {/* 1. Campus Lost & Found */}
                <div className="relative space-y-1">
                  <div className="absolute -left-[37px] sm:-left-[41px] top-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-[11px] sm:text-xs font-poppins font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">
                    2026 — PRESENT
                  </span>
                  <h4 className="font-poppins font-bold text-sm sm:text-base text-neutral-900 dark:text-white">
                    Campus Lost and Found <span className="font-normal text-neutral-500 dark:text-neutral-400">— Full-Stack Developer</span>
                  </h4>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                    A web app that helps students and campus staff report, search, and claim lost items easily. (Laravel Blade, PHP, Supabase, Vercel)
                  </p>
                </div>

                {/* 2. Thesis Repository */}
                <div className="relative space-y-1">
                  <div className="absolute -left-[37px] sm:-left-[41px] top-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-[11px] sm:text-xs font-poppins font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">
                    2025 — 2026
                  </span>
                  <h4 className="font-poppins font-bold text-sm sm:text-base text-neutral-900 dark:text-white">
                    Thesis Repository <span className="font-normal text-neutral-500 dark:text-neutral-400">— Web Systems Developer</span>
                  </h4>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                    Built a web platform to easily store, search, and manage thesis papers and school documents. (Laravel Blade, PHP, Supabase, Vercel)
                  </p>
                </div>

                {/* 3. DayHire+ */}
                <div className="relative space-y-1">
                  <div className="absolute -left-[37px] sm:-left-[41px] top-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-[11px] sm:text-xs font-poppins font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">
                    2024 — 2025
                  </span>
                  <h4 className="font-poppins font-bold text-sm sm:text-base text-neutral-900 dark:text-white">
                    DayHire+ <span className="font-normal text-neutral-500 dark:text-neutral-400">— Mobile Developer</span>
                  </h4>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                    Built a mobile app using Android Studio and Firebase to help people find quick daily jobs and hire workers easily.
                  </p>
                </div>
              </div>
            </div>

            {/* Education (Matching Photo: No Border, Clean Text) */}
            <div className="space-y-4">
              <h3 className="font-poppins font-bold text-base text-neutral-900 dark:text-white">
                Education
              </h3>
              <div className="relative pl-6 sm:pl-7 space-y-6 sm:space-y-7 border-l border-neutral-300 dark:border-neutral-800 text-xs">
                {/* 1. College */}
                <div className="relative space-y-1">
                  <div className="absolute -left-[37px] sm:-left-[41px] top-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                    </svg>
                  </div>
                  <span className="text-[11px] sm:text-xs font-poppins font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">
                    2021 — PRESENT
                  </span>
                  <h4 className="font-poppins font-bold text-sm sm:text-base text-neutral-900 dark:text-white">
                    Bachelor Degree <span className="font-normal text-neutral-500 dark:text-neutral-400">— St. Anthony's College</span>
                  </h4>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                    Bachelor of Science in Information Technology
                  </p>
                </div>

                {/* 2. High School */}
                <div className="relative space-y-1">
                  <div className="absolute -left-[37px] sm:-left-[41px] top-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                    </svg>
                  </div>
                  <span className="text-[11px] sm:text-xs font-poppins font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">
                    2016 — 2020
                  </span>
                  <h4 className="font-poppins font-bold text-sm sm:text-base text-neutral-900 dark:text-white">
                    Highschool <span className="font-normal text-neutral-500 dark:text-neutral-400">— Antique National School</span>
                  </h4>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                    Secondary Education
                  </p>
                </div>

                {/* 3. Elementary */}
                <div className="relative space-y-1">
                  <div className="absolute -left-[37px] sm:-left-[41px] top-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                    </svg>
                  </div>
                  <span className="text-[11px] sm:text-xs font-poppins font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">
                    2014 — 2016
                  </span>
                  <h4 className="font-poppins font-bold text-sm sm:text-base text-neutral-900 dark:text-white">
                    Elementary <span className="font-normal text-neutral-500 dark:text-neutral-400">— San Angel-Malaiba Elementary School</span>
                  </h4>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                    Primary Education
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
