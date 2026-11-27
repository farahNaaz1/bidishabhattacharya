import React, { useState } from 'react';
import { Layers, ChevronLeft, ChevronRight, BookOpen, Sparkles, Users } from 'lucide-react';
import { ANTHOLOGY_COLLABORATIONS } from '../data/authorData';

export const Scene05Anthologies: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : ANTHOLOGY_COLLABORATIONS.length - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev < ANTHOLOGY_COLLABORATIONS.length - 1 ? prev + 1 : 0));
  };

  return (
    <section
      id="anthologies"
      className="relative min-h-[85vh] py-24 w-full bg-[#171416] text-[#F4EFE6] overflow-hidden"
    >
      {/* Background glow and subtle book grid lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#32141F_1px,transparent_1px)] [background-size:32px_32px] opacity-35 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#512536]/20 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-[#C6A46A] text-xs font-mono tracking-[0.3em] uppercase">
            <Users className="w-3.5 h-3.5" />
            <span>SCENE V • COLLABORATIVE CONTRIBUTIONS</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-tight text-[#F4EFE6]">
            Beyond Her Own Pages.
          </h2>
          <p className="font-editorial text-lg sm:text-xl text-[#E7DDCC]/80 italic max-w-2xl mx-auto">
            "Co-authored contributions across 30+ literary anthologies, uniting diverse voices from the Indian and international writing landscape."
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A46A] to-transparent mx-auto mt-4" />
        </div>

        {/* 3D Floating Literary Wall / Interactive Card Carousel */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Main Active Featured Anthology Card */}
          <div className="relative p-8 sm:p-12 rounded-2xl bg-gradient-to-br from-[#32141F] to-[#171416] border-2 border-[#C6A46A]/40 shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_35px_rgba(198,164,106,0.15)] min-h-[320px] flex flex-col justify-between group">
            
            {/* Top Ornamental Details */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C6A46A]/20 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#C6A46A] shadow-[0_0_8px_#C6A46A]" />
                <span className="font-mono text-xs uppercase tracking-widest text-[#C6A46A] font-semibold">
                  {ANTHOLOGY_COLLABORATIONS[activeIndex].tag}
                </span>
              </div>
              <span className="font-mono text-xs text-[#B98B91] px-3 py-1 rounded bg-black/40 border border-white/5">
                {ANTHOLOGY_COLLABORATIONS[activeIndex].role}
              </span>
            </div>

            {/* Title & Description */}
            <div className="py-6 space-y-4 text-left">
              <h3 className="font-cinzel text-2xl sm:text-4xl font-bold text-[#F4EFE6] leading-tight">
                {ANTHOLOGY_COLLABORATIONS[activeIndex].title}
              </h3>
              <p className="font-editorial text-lg sm:text-xl text-[#E7DDCC] leading-relaxed max-w-2xl">
                {ANTHOLOGY_COLLABORATIONS[activeIndex].description}
              </p>
            </div>

            {/* Bottom Clarification Pill */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs font-mono text-[#E7DDCC]/60">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C6A46A]" />
                Multi-Author Anthology Collaboration
              </span>
              <span>
                Anthology {activeIndex + 1} of {ANTHOLOGY_COLLABORATIONS.length}
              </span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full border border-[#C6A46A]/40 text-[#E7DDCC] hover:text-[#C6A46A] hover:border-[#C6A46A] hover:bg-[#32141F] transition-all flex items-center gap-2 text-xs font-mono tracking-wider uppercase"
              aria-label="Previous anthology"
            >
              <ChevronLeft className="w-4 h-4 text-[#C6A46A]" />
              <span className="hidden sm:inline">Previous Volume</span>
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {ANTHOLOGY_COLLABORATIONS.map((anth, idx) => (
                <button
                  key={anth.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === idx
                      ? 'w-8 bg-[#C6A46A] shadow-[0_0_10px_#C6A46A]'
                      : 'w-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`View anthology ${anth.title}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-3 rounded-full border border-[#C6A46A]/40 text-[#E7DDCC] hover:text-[#C6A46A] hover:border-[#C6A46A] hover:bg-[#32141F] transition-all flex items-center gap-2 text-xs font-mono tracking-wider uppercase"
              aria-label="Next anthology"
            >
              <span className="hidden sm:inline">Next Volume</span>
              <ChevronRight className="w-4 h-4 text-[#C6A46A]" />
            </button>
          </div>
        </div>

        {/* 3D Floating Grid of Named Collaborations */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-16">
          {ANTHOLOGY_COLLABORATIONS.map((anth, idx) => (
            <button
              key={anth.id}
              onClick={() => setActiveIndex(idx)}
              className={`p-4 rounded-lg text-left transition-all duration-300 border ${
                activeIndex === idx
                  ? 'bg-[#32141F] border-[#C6A46A] shadow-[0_0_15px_rgba(198,164,106,0.3)] scale-105'
                  : 'bg-[#171416]/60 border-white/10 hover:border-[#C6A46A]/40 hover:bg-[#32141F]/40'
              }`}
            >
              <span className="text-[10px] font-mono text-[#C6A46A] uppercase block mb-1">
                Collab 0{idx + 1}
              </span>
              <h4 className="font-cinzel text-xs sm:text-sm font-semibold text-[#F4EFE6] line-clamp-1">
                {anth.title}
              </h4>
            </button>
          ))}
        </div>

        {/* Transparency note */}
        <div className="mt-12 text-center text-xs font-mono text-[#E7DDCC]/50">
          * Anthologies represent multi-author collective projects published across Indian indie platforms and literary presses.
        </div>
      </div>
    </section>
  );
};
