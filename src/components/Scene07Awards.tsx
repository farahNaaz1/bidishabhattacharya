import React from 'react';
import { Award, Sparkles, ShieldCheck, Info } from 'lucide-react';
import { AWARDS_LIST } from '../data/authorData';

export const Scene07Awards: React.FC = () => {
  return (
    <section
      id="awards"
      className="relative min-h-[85vh] py-24 w-full bg-[#171416] text-[#F4EFE6] overflow-hidden"
    >
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#512536]/25 rounded-full filter blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-[#C6A46A] text-xs font-mono tracking-[0.3em] uppercase">
            <Award className="w-3.5 h-3.5" />
            <span>SCENE VII • HONORS & COMMENDATIONS</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-tight text-[#F4EFE6]">
            Every Story Leaves a Mark.
          </h2>
          <p className="font-editorial text-lg sm:text-xl text-[#E7DDCC]/80 italic max-w-2xl mx-auto">
            "Recognitions documented in author records, interviews, and literary press features."
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A46A] to-transparent mx-auto mt-4" />
        </div>

        {/* Awards Medallions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {AWARDS_LIST.map((item) => (
            <div
              key={item.id}
              className="group relative p-8 rounded-2xl bg-gradient-to-b from-[#32141F]/80 to-[#171416] border border-[#C6A46A]/30 hover:border-[#C6A46A] transition-all duration-500 hover:shadow-[0_15px_40px_rgba(198,164,106,0.2)] hover:-translate-y-1 flex flex-col justify-between"
            >
              {/* Gold Medallion Icon on Top */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-full border-2 border-[#C6A46A] bg-[#512536] flex items-center justify-center shadow-[0_0_15px_rgba(198,164,106,0.3)] group-hover:scale-110 group-hover:shadow-[0_0_25px_#C6A46A] transition-all duration-500">
                  <Award className="w-7 h-7 text-[#C6A46A]" />
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs font-bold text-[#C6A46A] block">
                    {item.year}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#B98B91]">
                    {item.organization}
                  </span>
                </div>
              </div>

              {/* Award Details */}
              <div className="space-y-3 mb-6 text-left">
                <h3 className="font-cinzel text-xl font-bold text-[#F4EFE6] group-hover:text-[#C6A46A] transition-colors leading-snug">
                  {item.title}
                </h3>
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#C6A46A] bg-black/40 px-2.5 py-1 rounded border border-white/5">
                  {item.category}
                </span>
                <p className="font-editorial text-sm sm:text-base text-[#E7DDCC]/80 leading-relaxed pt-1">
                  {item.description}
                </p>
              </div>

              {/* Integrity Tag */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-[10px] font-mono text-[#E7DDCC]/60">
                <Info className="w-3.5 h-3.5 text-[#C6A46A] shrink-0" />
                <span>{item.statusNote}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Disclosure Note */}
        <div className="mt-14 max-w-2xl mx-auto p-4 rounded-lg bg-black/40 border border-[#C6A46A]/20 text-center text-xs text-[#E7DDCC]/70 space-y-1">
          <p className="font-semibold text-[#C6A46A]">
            Editorial Transparency Note
          </p>
          <p>
            The accolades cited above are reported in the author research dossier, AbeBooks biography, and the 2022 Spectrum India publication. As instructed by best editorial practices, they are archived transparently as reported claims pending formal certificate uploading.
          </p>
        </div>

      </div>
    </section>
  );
};
