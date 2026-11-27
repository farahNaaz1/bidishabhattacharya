import React from 'react';
import { Newspaper, ExternalLink, ArrowUpRight, BookOpen, Quote, Sparkles } from 'lucide-react';
import { MEDIA_FEATURES } from '../data/authorData';

export const Scene08Press: React.FC = () => {
  return (
    <section
      id="press"
      className="relative min-h-[90vh] py-24 w-full bg-gradient-to-b from-[#171416] via-[#32141F]/70 to-[#171416] text-[#F4EFE6] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-[#512536]/20 rounded-full filter blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-[#C6A46A] text-xs font-mono tracking-[0.3em] uppercase">
            <Newspaper className="w-3.5 h-3.5" />
            <span>SCENE VIII • EDITORIAL MEDIA WALL</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-tight text-[#F4EFE6]">
            Her Stories, <br />
            <span className="gold-gradient-text italic font-serif-luxury font-normal">
              Beyond the Bookshelf.
            </span>
          </h2>
          <p className="font-editorial text-lg sm:text-xl text-[#E7DDCC]/80 italic max-w-2xl mx-auto">
            "National press interviews, publisher features, and literary profiles covering Bidisha's creative journey."
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A46A] to-transparent mx-auto mt-4" />
        </div>

        {/* Editorial Media Wall Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MEDIA_FEATURES.map((item, idx) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative p-8 rounded-2xl bg-[#171416] border border-[#C6A46A]/30 hover:border-[#C6A46A] transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(198,164,106,0.25)] flex flex-col justify-between hover:-translate-y-1.5 ${
                idx === 0 ? 'md:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#32141F] to-[#171416]' : ''
              }`}
            >
              {/* Publication Header */}
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="font-cinzel text-xs font-bold text-[#C6A46A] tracking-wider uppercase">
                      {item.outlet}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#512536] text-[#E7DDCC] border border-[#C6A46A]/30">
                      {item.badge}
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-[#C6A46A]/40 flex items-center justify-center text-[#C6A46A] group-hover:bg-[#C6A46A] group-hover:text-[#171416] transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </div>
                </div>

                {/* Article Headline */}
                <h3 className={`font-cinzel font-bold text-[#F4EFE6] group-hover:text-[#C6A46A] transition-colors leading-snug mb-3 ${
                  idx === 0 ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                }`}>
                  {item.title}
                </h3>

                {/* Article Excerpt */}
                <p className="font-editorial text-base sm:text-lg text-[#E7DDCC]/80 leading-relaxed">
                  "{item.excerpt}"
                </p>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#B98B91]">
                <span>{item.date || 'Editorial Feature'}</span>
                <span className="text-[#C6A46A] font-semibold flex items-center gap-1 group-hover:underline">
                  Read Full Article →
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
