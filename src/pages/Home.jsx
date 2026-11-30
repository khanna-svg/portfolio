import React from 'react';

export default function Home({ onNavigate }) {
  return (
    <main className="w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center relative z-10 my-auto animate-fadeIn">
      {/* Prominent Portrait Card */}
      <div className="lg:col-span-5 flex justify-center lg:justify-start relative z-10">
        <div className="relative w-56 h-[320px] sm:w-64 sm:h-[380px] md:w-72 md:h-[430px] lg:w-[380px] lg:h-[530px] xl:w-[410px] xl:h-[570px] rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-2xl border-4 border-white dark:border-[#252525] bg-neutral-200 dark:bg-neutral-800">
          <img
            src="./images/profile.jpg"
            alt="Ryan Figueroa Profile"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80";
            }}
          />
        </div>
      </div>

      {/* Hero Headline & Copy */}
      <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left relative z-20">
        <h1 className="font-poppins text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold uppercase tracking-tight text-neutral-900 dark:text-white leading-tight">
          <span className="text-primary block font-bold">- I'm Ryan Figueroa.</span>
          Full-Stack Developer.
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-neutral-700 dark:text-neutral-300 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
          I am a Bachelor of Science in Information Technology, specializing in Web Development. With expertise in both front-end and back-end technologies, I create professional and visually appealing web projects. Combining technical proficiency with a passion for exceptional user experiences, I am dedicated to delivering innovative web solutions that drive business growth.
        </p>

        {/* Split-Pill Button (Navigate to About) */}
        <div className="pt-2 flex justify-center lg:justify-start">
          <button
            onClick={() => onNavigate('about')}
            className="split-btn group relative inline-flex items-center gap-4 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full border-2 border-primary text-neutral-900 dark:text-white font-poppins font-bold text-xs uppercase tracking-wider overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
          >
            <span className="btn-slider absolute inset-0 bg-primary translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            <span className="relative z-10 group-hover:text-white transition-colors">More About Me</span>
            <span className="relative z-10 w-9 h-9 -mr-5 rounded-full bg-primary text-white flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </main>
  );
}
