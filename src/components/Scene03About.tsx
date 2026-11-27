import React from 'react';
import { Feather, GraduationCap, Globe, BookOpen, Clock, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { AUTHOR_PROFILE, TIMELINE_MILESTONES } from '../data/authorData';

export const Scene03About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen py-24 w-full bg-[#171416] text-[#F4EFE6] overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#512536]/20 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-[#32141F]/30 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-[#C6A46A] text-xs font-mono tracking-[0.3em] uppercase">
            <Feather className="w-3.5 h-3.5" />
            <span>SCENE III • BIOGRAPHY & HERITAGE</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-tight text-[#F4EFE6]">
            Behind Every Story, <br />
            <span className="gold-gradient-text italic font-serif-luxury font-normal">
              There is a Storyteller.
            </span>
          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A46A] to-transparent mx-auto mt-4" />
        </div>

        {/* Editorial Layout: Portrait + Detailed Biography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Portrait Composition */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-lg overflow-hidden border-2 border-[#C6A46A]/50 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(198,164,106,0.25)] group">
              <img
                src={AUTHOR_PROFILE.portraitImage}
                alt="Bidisha Bhattacharyya in West Bengal"
                className="w-full h-full object-cover object-top filter contrast-[1.05] brightness-95 transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171416] via-transparent to-transparent opacity-80" />
              
              {/* Corner Gold Flourishes */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#C6A46A]" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#C6A46A]" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#C6A46A]" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#C6A46A]" />

              {/* Bottom Caption Pill */}
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded bg-[#32141F]/90 backdrop-blur-md border border-[#C6A46A]/40 text-left">
                <p className="font-cinzel text-xs font-semibold text-[#F4EFE6]">
                  Bidisha Bhattacharyya
                </p>
                <p className="text-[10px] text-[#C6A46A] font-mono">
                  Barrackpore, West Bengal, India
                </p>
              </div>
            </div>
          </div>

          {/* Biography Content & Credentials */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-4 font-editorial text-lg sm:text-xl text-[#E7DDCC] leading-relaxed">
              <p className="text-xl sm:text-2xl text-[#F4EFE6] font-medium leading-normal">
                {AUTHOR_PROFILE.aboutIntro}
              </p>
              <p>
                Her writing journey began through creative community platforms such as{' '}
                <strong className="text-[#C6A46A] font-medium">YourQuote</strong> and{' '}
                <strong className="text-[#C6A46A] font-medium">Wattpad</strong>, where she discovered and developed her passion for storytelling following her Class 12 milestones. Through reading, formal creative-writing courses, and consistent daily practice, she continued exploring different forms of literary expression.
              </p>
              <p>
                Alongside her solo books and literary contributions to over 30 anthologies, she maintains professional expertise in copywriting, freelance writing, blogging, and promotional content strategy.
              </p>
            </div>

            {/* Verified Credentials Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#C6A46A]/20">
              <div className="p-4 rounded bg-[#32141F]/50 border border-[#C6A46A]/30">
                <div className="flex items-center gap-2.5 text-[#C6A46A] mb-1.5">
                  <GraduationCap className="w-4 h-4" />
                  <span className="font-cinzel text-xs font-semibold tracking-wider">
                    ACADEMIC BACKGROUND
                  </span>
                </div>
                <p className="text-xs text-[#F4EFE6] font-medium">
                  BA (Honours) in English Literature
                </p>
                <p className="text-[11px] text-[#E7DDCC]/70 pt-0.5">
                  Postgraduate Diploma, Xavier Institute of Communications (XIC), Mumbai
                </p>
              </div>

              <div className="p-4 rounded bg-[#32141F]/50 border border-[#C6A46A]/30">
                <div className="flex items-center gap-2.5 text-[#C6A46A] mb-1.5">
                  <Globe className="w-4 h-4" />
                  <span className="font-cinzel text-xs font-semibold tracking-wider">
                    LANGUAGES & ROLES
                  </span>
                </div>
                <p className="text-xs text-[#F4EFE6] font-medium">
                  English, Bengali & Hindi
                </p>
                <p className="text-[11px] text-[#E7DDCC]/70 pt-0.5">
                  Independent Author, Poet & Professional Copywriter
                </p>
              </div>
            </div>

            {/* Note on Surname Spelling Confirmation */}
            <div className="p-3.5 rounded bg-black/40 border border-white/10 text-xs text-[#E7DDCC]/70 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#C6A46A] shrink-0 mt-0.5" />
              <span>
                <strong>Editorial Note:</strong> Documented across public listings as both <em>Bidisha Bhattacharyya</em> and <em>Bidisha Bhattacharya</em>. Preserved authentically across all platform references.
              </span>
            </div>
          </div>
        </div>

        {/* Timeline Section: "THE JOURNEY OF A STORYTELLER" */}
        <div className="pt-8">
          <div className="text-center mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-semibold">
              CHRONOLOGY
            </span>
            <h3 className="font-cinzel text-2xl sm:text-4xl font-bold text-[#F4EFE6] mt-2">
              The Journey of a Storyteller
            </h3>
            <p className="text-xs sm:text-sm text-[#E7DDCC]/70 max-w-xl mx-auto pt-2">
              A timeline grounded entirely in documented publications, verified platform milestones, and recorded literary works.
            </p>
          </div>

          <div className="relative border-l-2 border-[#C6A46A]/30 ml-4 sm:ml-8 md:ml-auto md:max-w-4xl space-y-10 pl-6 sm:pl-10">
            {TIMELINE_MILESTONES.map((item, index) => (
              <div key={item.title} className="relative group">
                
                {/* Timeline node badge */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#171416] border-2 border-[#C6A46A] flex items-center justify-center group-hover:scale-125 group-hover:shadow-[0_0_12px_#C6A46A] transition-all">
                  <div className="w-2 h-2 rounded-full bg-[#C6A46A]" />
                </div>

                <div className="bg-[#32141F]/40 border border-[#C6A46A]/20 hover:border-[#C6A46A]/60 p-6 rounded-lg transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs font-bold text-[#C6A46A] tracking-wider">
                      {item.period}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#512536] text-[#E7DDCC] border border-[#C6A46A]/40">
                      {item.badge}
                    </span>
                  </div>

                  <h4 className="font-cinzel text-lg sm:text-xl font-bold text-[#F4EFE6] mb-2 group-hover:text-[#C6A46A] transition-colors">
                    {item.title}
                  </h4>

                  <p className="font-editorial text-sm sm:text-base text-[#E7DDCC]/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
