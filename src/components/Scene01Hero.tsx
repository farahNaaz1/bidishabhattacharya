import React, { useState, useEffect } from 'react';
import { ArrowDown, BookOpen, Compass, Sparkles, Feather } from 'lucide-react';
import { Hero3DCanvas } from './Hero3DCanvas';
import { AUTHOR_PROFILE } from '../data/authorData';

export const Scene01Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20;
      const y = (e.clientY / innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-burgundy-radial pt-20 lg:pt-0"
    >
      {/* 3D WebGL Background Scene: floating books & golden particle dust */}
      <Hero3DCanvas />

      {/* Atmospheric Vignette & Color Grading Overlays */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#171416]/40 to-[#171416] pointer-events-none z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(198,164,106,0.12)_0%,transparent_60%)] pointer-events-none z-10" />

      {/* Giant Background Typography: BIDISHA BHATTACHARYYA */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center select-none pointer-events-none z-10 opacity-20 sm:opacity-25"
        style={{
          transform: `translate(${mousePos.x * -0.4}px, ${mousePos.y * -0.4}px)`,
          transition: 'transform 0.4s ease-out'
        }}
      >
        <h1 className="font-cinzel text-[14vw] sm:text-[12vw] font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-[#F4EFE6] via-[#C6A46A]/80 to-transparent leading-[0.85] text-center">
          BIDISHA
        </h1>
        <h2 className="font-cinzel text-[8vw] sm:text-[7vw] font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-t from-[#B98B91]/60 via-[#C6A46A]/50 to-transparent leading-[0.9] text-center">
          BHATTACHARYYA
        </h2>
      </div>

      {/* Main Foreground Hero Composition */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-12 lg:py-0">
        
        {/* Left Column: Literary Identity & Call to Actions */}
        <div
          className="lg:col-span-6 flex flex-col items-start text-left space-y-6"
          style={{
            transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        >
          {/* Subtle Category Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#32141F]/80 border border-[#C6A46A]/40 backdrop-blur-md shadow-[0_0_15px_rgba(198,164,106,0.2)]">
            <Feather className="w-3.5 h-3.5 text-[#C6A46A]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C6A46A] font-semibold">
              The Literary Universe
            </span>
          </div>

          {/* Heading and Tagline */}
          <div className="space-y-2">
            <h2 className="font-cinzel text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4EFE6] leading-[1.1]">
              A Universe <br />
              <span className="gold-gradient-text italic font-serif-luxury font-normal">
                Written in Words.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#E7DDCC]/80 font-light max-w-xl leading-relaxed pt-2">
              Step into the imaginative realms of <strong className="text-[#F4EFE6] font-medium">Bidisha Bhattacharyya</strong> — 
              an Indian independent author and poet weaving atmospheric horror, emotional poetry, romantic suspense, and flash fiction.
            </p>
          </div>

          {/* Handwritten Overlapping Phrase */}
          <div className="relative py-2">
            <div className="font-handwriting text-2xl sm:text-3xl text-[#C6A46A] drop-shadow-[0_2px_12px_rgba(198,164,106,0.5)] transform -rotate-1 select-none">
              "{AUTHOR_PROFILE.heroQuote}"
            </div>
          </div>

          {/* Key Quick Badges */}
          <div className="flex flex-wrap gap-2 text-xs text-[#E7DDCC]/70 font-mono pt-1">
            <span className="px-2.5 py-1 rounded bg-black/40 border border-white/10">
              📖 12+ Published Works
            </span>
            <span className="px-2.5 py-1 rounded bg-black/40 border border-white/10">
              ✨ 30+ Anthologies
            </span>
            <span className="px-2.5 py-1 rounded bg-black/40 border border-white/10">
              📍 West Bengal, India
            </span>
          </div>

          {/* Two Prominent CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 w-full sm:w-auto">
            <button
              onClick={() => scrollTo('books')}
              className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-gradient-to-r from-[#C6A46A] to-[#d8b87d] text-[#171416] font-semibold text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(198,164,106,0.6)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <BookOpen className="w-4 h-4 text-[#171416] group-hover:rotate-6 transition-transform" />
              <span>EXPLORE HER BOOKS</span>
            </button>

            <button
              onClick={() => scrollTo('about')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded bg-transparent border border-[#C6A46A]/60 text-[#F4EFE6] font-medium text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#512536]/50 hover:border-[#C6A46A] hover:text-[#C6A46A] active:scale-[0.98]"
            >
              <Compass className="w-4 h-4 text-[#C6A46A]" />
              <span>DISCOVER HER STORY</span>
            </button>
          </div>
        </div>

        {/* Right Column: Authentic Author Portrait in Layered Editorial Frame */}
        <div
          className="lg:col-span-6 flex justify-center lg:justify-end relative"
          style={{
            transform: `translate(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px)`,
            transition: 'transform 0.4s ease-out'
          }}
        >
          {/* Layered Decorative Elements */}
          <div className="relative w-[280px] sm:w-[360px] md:w-[420px] aspect-[4/5] group">
            
            {/* Glowing Golden Backdrop Aura */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#512536] via-[#C6A46A]/30 to-[#32141F] rounded-2xl filter blur-2xl opacity-60 group-hover:opacity-85 transition-opacity duration-700" />

            {/* Vintage Book Spine / Golden Border Frame */}
            <div className="absolute inset-0 rounded-xl border-2 border-[#C6A46A]/40 shadow-2xl transition-all duration-500 group-hover:border-[#C6A46A] group-hover:shadow-[0_0_35px_rgba(198,164,106,0.35)]" />

            {/* Inner Antique Corner Accents */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#C6A46A] z-20" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#C6A46A] z-20" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#C6A46A] z-20" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#C6A46A] z-20" />

            {/* Authentic Portrait Image */}
            <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#171416]">
              <img
                src={AUTHOR_PROFILE.portraitImage}
                alt="Bidisha Bhattacharyya — Author & Poet"
                className="w-full h-full object-cover object-top filter contrast-[1.08] brightness-[0.98] transition-transform duration-700 group-hover:scale-105"
                loading="eager"
              />

              {/* Sophisticated Editorial Vignette & Dual-tone Film Filter */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#171416] via-transparent to-black/20 pointer-events-none" />
              <div className="absolute inset-0 bg-[#512536]/20 mix-blend-color pointer-events-none" />

              {/* Floating Verified Identity Badge */}
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg bg-[#171416]/90 backdrop-blur-md border border-[#C6A46A]/30 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-cinzel text-xs font-semibold tracking-wider text-[#F4EFE6]">
                      BIDISHA BHATTACHARYYA
                    </h3>
                    <p className="text-[10px] text-[#C6A46A] font-mono tracking-wide">
                      Author • Poet • Storyteller
                    </p>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-[#C6A46A]/20 border border-[#C6A46A] flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-[#C6A46A]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Miniature 3D Book Cover Overlapping */}
            <div className="absolute -bottom-6 -left-6 w-24 sm:w-28 rounded shadow-2xl border border-[#C6A46A]/60 overflow-hidden transform -rotate-6 hover:rotate-0 transition-transform duration-500 hidden sm:block">
              <img
                src="/assets/239422227-whispers-in-the-water.jpg"
                alt="Whispers in the Water"
                className="w-full h-auto object-cover"
              />
              <div className="bg-[#32141F] text-[9px] text-[#C6A46A] text-center py-1 font-mono uppercase tracking-wider">
                Bestseller
              </div>
            </div>

            {/* Floating Poetry Book Cover Overlapping Right */}
            <div className="absolute -top-4 -right-6 w-20 sm:w-24 rounded shadow-2xl border border-[#C6A46A]/60 overflow-hidden transform rotate-6 hover:rotate-0 transition-transform duration-500 hidden sm:block">
              <img
                src="/assets/245678859-pieces-of-my-life.jpg"
                alt="Pieces Of My Life"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Center Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-auto">
        <button
          onClick={() => scrollTo('transition-scene')}
          className="group flex flex-col items-center space-y-2 text-[#E7DDCC]/60 hover:text-[#C6A46A] transition-colors"
          aria-label="Scroll to enter her world"
        >
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.3em] font-medium">
            SCROLL TO ENTER HER WORLD
          </span>
          <div className="w-7 h-10 rounded-full border border-[#C6A46A]/40 flex items-start justify-center p-1.5 transition-colors group-hover:border-[#C6A46A]">
            <div className="w-1.5 h-2 bg-[#C6A46A] rounded-full animate-bounce" />
          </div>
          <ArrowDown className="w-3.5 h-3.5 text-[#C6A46A] animate-pulse -mt-1" />
        </button>
      </div>
    </section>
  );
};
