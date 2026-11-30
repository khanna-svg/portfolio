import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 space-y-4 my-auto animate-fadeIn">
      {/* Title */}
      <div className="text-center space-y-1">
        <h1 className="font-poppins text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-neutral-900 dark:text-white">
          Get In <span className="text-primary">Touch</span>
        </h1>
        <p className="text-[11px] sm:text-xs font-poppins font-medium uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          Feel free to message me anytime
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start lg:items-center">
        {/* Info Left */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-5">
          <h2 className="font-poppins font-bold text-lg sm:text-xl text-neutral-900 dark:text-white">
            DON'T BE SHY!
          </h2>
          <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 font-normal leading-relaxed">
            Feel free to get in touch with me. I am always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>

          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3.5">
              <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <div>
                <span className="block text-[10px] sm:text-[11px] uppercase text-neutral-500 dark:text-neutral-400 font-poppins font-semibold">
                  Mail Me
                </span>
                <a href="mailto:ynarfigueroa@gmail.com" className="font-poppins font-bold text-xs sm:text-sm text-neutral-900 dark:text-white hover:text-primary transition">
                  ynarfigueroa@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </span>
              <div>
                <span className="block text-[10px] sm:text-[11px] uppercase text-neutral-500 dark:text-neutral-400 font-poppins font-semibold">
                  Call Me
                </span>
                <a href="tel:09638040781" className="font-poppins font-bold text-xs sm:text-sm text-neutral-900 dark:text-white hover:text-primary transition">
                  0963-804-0781
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/GodZuUzumaki/"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-neutral-200 dark:bg-dark-card text-neutral-800 dark:text-white hover:bg-primary hover:text-white transition flex items-center justify-center shadow-sm border border-neutral-300 dark:border-neutral-700"
              title="Facebook"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/khanna-svg"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-neutral-200 dark:bg-dark-card text-neutral-800 dark:text-white hover:bg-primary hover:text-white transition flex items-center justify-center shadow-sm border border-neutral-300 dark:border-neutral-700"
              title="GitHub"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/ryyy_f1/"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-neutral-200 dark:bg-dark-card text-neutral-800 dark:text-white hover:bg-primary hover:text-white transition flex items-center justify-center shadow-sm border border-neutral-300 dark:border-neutral-700"
              title="Instagram"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Form Right */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <input
                type="text"
                placeholder="YOUR NAME"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-full bg-neutral-100 dark:bg-dark-card border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 text-xs font-poppins font-semibold focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition shadow-sm"
              />
              <input
                type="email"
                placeholder="YOUR EMAIL"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-full bg-neutral-100 dark:bg-dark-card border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 text-xs font-poppins font-semibold focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition shadow-sm"
              />
            </div>
            <input
              type="text"
              placeholder="YOUR SUBJECT"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-full bg-neutral-100 dark:bg-dark-card border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 text-xs font-poppins font-semibold focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition shadow-sm"
            />
            <textarea
              rows="4"
              placeholder="YOUR MESSAGE"
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl sm:rounded-3xl bg-neutral-100 dark:bg-dark-card border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 text-xs font-poppins font-semibold focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition shadow-sm resize-none"
            />

            <button
              type="submit"
              className="split-btn group relative inline-flex items-center gap-4 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full border-2 border-primary text-neutral-900 dark:text-white font-poppins font-bold text-xs uppercase tracking-wider overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
            >
              <span className="btn-slider absolute inset-0 bg-primary translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              <span className="relative z-10 group-hover:text-white transition-colors">
                {submitted ? 'Message Sent!' : 'Send Message'}
              </span>
              <span className="relative z-10 w-8 h-8 -mr-4 rounded-full bg-primary text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
