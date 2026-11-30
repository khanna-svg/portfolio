import React, { useState } from 'react';
import { portfolioProjects } from '../data/projects';

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const total = portfolioProjects.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 space-y-4 sm:space-y-6 my-auto select-none animate-fadeIn">
      {/* Title */}
      <div className="text-center space-y-1">
        <h1 className="font-poppins text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-neutral-900 dark:text-white">
          My <span className="text-primary">Projects</span>
        </h1>
      </div>

      {/* 3-Card Animated Carousel Viewport */}
      <div className="relative w-full h-[320px] sm:h-[360px] md:h-[400px] flex items-center justify-center perspective-[1000px] overflow-visible">
        {/* Previous Button */}
        <button
          onClick={handlePrev}
          aria-label="Previous Project"
          className="absolute left-0 sm:left-2 md:left-4 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-dark-card border border-neutral-300 dark:border-neutral-700 shadow-2xl flex items-center justify-center text-neutral-800 dark:text-white hover:bg-primary hover:text-white hover:border-primary hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Carousel Cards */}
        <div className="relative w-full h-full flex items-center justify-center">
          {portfolioProjects.map((project, index) => {
            let offset = (index - currentIndex) % total;
            if (offset === 2) offset = -1;
            if (offset === -2) offset = 1;

            const isCenter = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (isCenter) {
                    setSelectedProject(project);
                  } else {
                    setCurrentIndex(index);
                  }
                }}
                className={`carousel-card group absolute w-[260px] xs:w-[280px] sm:w-[360px] md:w-[420px] h-[300px] xs:h-[320px] sm:h-[350px] md:h-[380px] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer select-none bg-neutral-900 transition-all duration-500 ease-out shadow-2xl ${
                  isCenter ? 'z-30 opacity-100 scale-100' : 'z-10 opacity-60 scale-85'
                }`}
                style={{
                  top: '50%',
                  left: '50%',
                  transform: isCenter
                    ? 'translate(-50%, -50%) scale(1)'
                    : isLeft
                    ? 'translate(calc(-50% - 220px), -50%) scale(0.85)'
                    : 'translate(calc(-50% + 220px), -50%) scale(0.85)'
                }}
              >
                {/* Background Image */}
                <img
                  src={project.previewImage}
                  alt={project.title}
                  className={`w-full h-full object-cover ${project.id === 3 ? 'object-top' : 'object-center'} transition-transform duration-700 group-hover:scale-105`}
                />

                {/* High-Contrast Gradient Backdrop */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-transparent p-4 sm:p-5 md:p-6 flex flex-col justify-end text-white">
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="flex items-center justify-between">
                      {project.demoUrl ? (
                        <span className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-emerald-400 font-poppins font-semibold drop-shadow">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live Demo
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-amber-400 font-poppins font-semibold drop-shadow">
                          <span className="w-2 h-2 rounded-full bg-amber-400" /> Not Live
                        </span>
                      )}
                    </div>

                    <h3 className="font-poppins font-bold text-base sm:text-lg md:text-xl text-white tracking-tight leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-[11px] sm:text-xs text-neutral-300 font-light line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="pt-1.5 sm:pt-2 flex items-center justify-between border-t border-white/10 text-[10px] sm:text-[11px]">
                      <span className="font-poppins font-semibold text-white/90 group-hover:text-primary transition-colors flex items-center gap-1">
                        Click to View Details <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                      </span>
                      <span className="font-poppins text-neutral-400">
                        {project.framework}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          aria-label="Next Project"
          className="absolute right-0 sm:right-2 md:right-4 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-dark-card border border-neutral-300 dark:border-neutral-700 shadow-2xl flex items-center justify-center text-neutral-800 dark:text-white hover:bg-primary hover:text-white hover:border-primary hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Carousel Indicator Dots */}
      <div className="flex items-center justify-center gap-2.5 pt-1">
        {portfolioProjects.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`transition-all duration-300 shadow-md cursor-pointer ${
              currentIndex === i
                ? 'w-8 h-3 rounded-full bg-primary'
                : 'w-3 h-3 rounded-full bg-neutral-300 dark:bg-neutral-700 hover:bg-neutral-400'
            }`}
            aria-label={`Go to project ${i + 1}`}
          />
        ))}
      </div>

      {/* DETAIL MODAL POPUP */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-white dark:bg-dark-card border border-neutral-200 dark:border-neutral-700 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            {/* Modal Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-white flex items-center justify-center transition cursor-pointer text-xl leading-none"
              aria-label="Close modal"
            >
              &times;
            </button>

            {/* Modal Header */}
            <div>
              <h2 className="font-poppins text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                {selectedProject.title}
              </h2>
            </div>

            {/* Modal Image Showcase (Adaptive full view for desktop & mobile apps) */}
            <div className="relative w-full h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden bg-neutral-950 flex items-center justify-center p-3 sm:p-4 border border-neutral-200/60 dark:border-neutral-800">
              {/* Ambient Blurred Background */}
              <img
                src={selectedProject.previewImage}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-35 scale-125 pointer-events-none select-none"
              />
              {/* Crisp Contained Foreground Image */}
              <img
                src={selectedProject.previewImage}
                alt={selectedProject.title}
                className="relative z-10 max-h-full max-w-full object-contain rounded-xl shadow-2xl transition-transform duration-300"
              />
            </div>

            {/* Modal Description */}
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-light">
              {selectedProject.description}
            </p>

            {/* Tech Stack Meta Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs">
              <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60">
                <span className="text-[10px] uppercase font-bold text-neutral-400 block">Framework</span>
                <span className="font-semibold text-neutral-800 dark:text-neutral-200">{selectedProject.framework}</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60">
                <span className="text-[10px] uppercase font-bold text-neutral-400 block">Backend</span>
                <span className="font-semibold text-neutral-800 dark:text-neutral-200">{selectedProject.backend}</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60 col-span-2 sm:col-span-1">
                <span className="text-[10px] uppercase font-bold text-neutral-400 block">Deployment</span>
                <span className="font-semibold text-neutral-800 dark:text-neutral-200">{selectedProject.deployment}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-3 border-t border-neutral-200 dark:border-neutral-700">
              {selectedProject.demoUrl && (
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white font-poppins font-semibold text-xs hover:opacity-90 transition shadow-md"
                >
                  Live Preview
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-poppins font-semibold text-xs hover:bg-neutral-300 dark:hover:bg-neutral-700 transition"
                >
                  Source Code
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
