import React, { useState } from 'react';
import { Feather, BookOpen, ExternalLink, Bookmark, Sparkles, Send } from 'lucide-react';
import { WRITING_SAMPLES, WritingSample } from '../data/authorData';

export const Scene06WritingRoom: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Poetry');

  const categories = [
    'Poetry',
    'Haiku',
    'Flash Fiction',
    'Microfiction',
    'Writing Advice'
  ];

  const currentSample = WRITING_SAMPLES.find((s) => s.type === activeCategory) || WRITING_SAMPLES[0];

  const platformLinks = [
    { name: 'Substack', url: 'https://authorbidisha.substack.com/', label: 'Letters on Substack' },
    { name: 'Medium', url: 'https://medium.com/@bidisha253', label: 'Fiction on Medium' },
    { name: 'Wattpad', url: 'https://www.wattpad.com/user/EsTellaToCruElla', label: 'Stories on Wattpad' },
    { name: 'Blogger', url: 'https://loveinlifestyle.blogspot.com/?m=1', label: 'Love in Lifestyle Blog' },
    { name: 'Pinterest', url: 'https://www.pinterest.com/writingisbliss/', label: 'Literary Boards' }
  ];

  return (
    <section
      id="writing"
      className="relative min-h-screen py-24 w-full bg-gradient-to-b from-[#171416] via-[#32141F]/60 to-[#171416] text-[#F4EFE6] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#C6A46A]/15 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-[#C6A46A] text-xs font-mono tracking-[0.3em] uppercase">
            <Feather className="w-3.5 h-3.5" />
            <span>SCENE VI • THE MANUSCRIPT READING ROOM</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-tight text-[#F4EFE6]">
            Words That Find Their Way <br />
            <span className="gold-gradient-text italic font-serif-luxury font-normal">
              Into Worlds.
            </span>
          </h2>
          <p className="font-editorial text-lg sm:text-xl text-[#E7DDCC]/80 italic">
            "Selected excerpts, poetic verses, haiku snapshots, and craft musings."
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A46A] to-transparent mx-auto mt-4" />
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-widest uppercase transition-all duration-300 border ${
                activeCategory === cat
                  ? 'bg-[#C6A46A] text-[#171416] border-[#C6A46A] font-bold shadow-[0_0_20px_rgba(198,164,106,0.35)] scale-105'
                  : 'bg-[#32141F]/60 text-[#E7DDCC]/80 border-white/10 hover:border-[#C6A46A]/50 hover:text-[#F4EFE6]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* The Open Manuscript Composition */}
        <div className="max-w-4xl mx-auto relative group">
          
          {/* Subtle Golden Glow behind Manuscript */}
          <div className="absolute -inset-2 bg-gradient-to-r from-[#512536] via-[#C6A46A]/30 to-[#32141F] rounded-2xl filter blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />

          {/* Parchment Styled Open Manuscript Card */}
          <div className="relative rounded-2xl bg-[#E7DDCC] text-[#171416] p-8 sm:p-14 shadow-[0_25px_60px_rgba(0,0,0,0.85)] border-4 border-[#C6A46A]">
            
            {/* Vintage Book Spine Stitching Effect down center on desktop */}
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-[#171416]/20 shadow-[0_0_8px_rgba(0,0,0,0.3)] pointer-events-none" />

            {/* Corner Ornamental Flourishes */}
            <div className="absolute top-4 left-4 text-[#512536] text-xl select-none">❧</div>
            <div className="absolute top-4 right-4 text-[#512536] text-xl select-none">☙</div>
            <div className="absolute bottom-4 left-4 text-[#512536] text-xl select-none">☙</div>
            <div className="absolute bottom-4 right-4 text-[#512536] text-xl select-none">❧</div>

            {/* Manuscript Content */}
            <div className="space-y-6">
              
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#171416]/15 pb-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#512536] font-bold block">
                    {currentSample.type} • Folio Entry
                  </span>
                  <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-[#171416] mt-0.5">
                    {currentSample.title}
                  </h3>
                </div>
                {currentSample.sourceBook && (
                  <span className="text-xs font-mono px-3 py-1 rounded bg-[#512536] text-[#E7DDCC] font-medium">
                    {currentSample.sourceBook}
                  </span>
                )}
              </div>

              {/* Text Stanzas with handwritten and serif flair */}
              <div className="py-6 space-y-3 font-editorial text-xl sm:text-2xl italic leading-relaxed text-[#171416]">
                {currentSample.content.map((line, i) => (
                  <p key={i} className="tracking-wide">
                    {line}
                  </p>
                ))}
              </div>

              {/* Author Reflection & Source */}
              {currentSample.reflection && (
                <div className="pt-4 border-t border-[#171416]/15 flex flex-wrap items-center justify-between gap-4">
                  <p className="font-editorial text-sm italic text-[#512536]/80">
                    {currentSample.reflection}
                  </p>

                  {currentSample.platformUrl && (
                    <a
                      href={currentSample.platformUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#512536] text-[#F4EFE6] text-xs font-mono font-semibold tracking-wider hover:bg-[#6e334a] transition-all shadow-md"
                    >
                      <span>{currentSample.platformName || 'Read Source'}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#C6A46A]" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Verified Writing Platforms Grid (CTA Section) */}
        <div className="mt-16 text-center max-w-4xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-semibold block mb-4">
            EXPLORE HER WRITING WORLDS
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {platformLinks.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#32141F]/80 border border-[#C6A46A]/30 text-xs font-mono uppercase tracking-wider text-[#F4EFE6] hover:bg-[#512536] hover:border-[#C6A46A] hover:shadow-[0_0_15px_rgba(198,164,106,0.3)] transition-all"
              >
                <span>{p.label}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C6A46A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
