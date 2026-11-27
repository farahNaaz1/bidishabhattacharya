import React, { useState } from 'react';
import {
  Globe,
  ExternalLink,
  Search,
  BookOpen,
  Share2,
  Bookmark,
  ShoppingBag,
  Sparkles,
  CheckCircle,
  Filter
} from 'lucide-react';
import { DIGITAL_DIRECTORY, DigitalPlatform } from '../data/authorData';

export const Scene09Directory: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Social Media',
    'Writing & Publishing',
    'Bookstores & Reading'
  ];

  const filteredPlatforms = DIGITAL_DIRECTORY.filter((platform) => {
    const matchesCat = selectedCat === 'All' || platform.category === selectedCat;
    const matchesQuery =
      platform.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      platform.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      platform.handleOrType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <section
      id="directory"
      className="relative min-h-screen py-24 w-full bg-[#171416] text-[#F4EFE6] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 w-[550px] h-[550px] bg-[#32141F]/40 rounded-full filter blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-[#C6A46A] text-xs font-mono tracking-[0.3em] uppercase">
            <Globe className="w-3.5 h-3.5" />
            <span>SCENE IX • THE DIGITAL FOOTPRINT</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-tight text-[#F4EFE6]">
            Find Bidisha <br />
            <span className="gold-gradient-text italic font-serif-luxury font-normal">
              Across the Literary World.
            </span>
          </h2>
          <p className="font-editorial text-lg sm:text-xl text-[#E7DDCC]/80 italic max-w-2xl mx-auto">
            "A consolidated portal connecting readers to every official and community platform across the web."
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A46A] to-transparent mx-auto mt-4" />
        </div>

        {/* Filter and Search Bar */}
        <div className="max-w-3xl mx-auto mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 border ${
                  selectedCat === cat
                    ? 'bg-[#C6A46A] text-[#171416] border-[#C6A46A] font-bold shadow-[0_0_15px_rgba(198,164,106,0.4)]'
                    : 'bg-[#32141F]/60 text-[#E7DDCC]/70 border-white/10 hover:border-[#C6A46A]/50 hover:text-[#F4EFE6]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-[#C6A46A] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search platform or handle..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full bg-black/40 border border-white/15 text-xs text-[#F4EFE6] placeholder-[#E7DDCC]/40 focus:outline-none focus:border-[#C6A46A] transition-colors"
            />
          </div>
        </div>

        {/* Floating Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlatforms.map((item) => (
            <a
              key={item.url + item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-6 rounded-xl bg-gradient-to-br from-[#32141F]/70 via-[#171416] to-[#171416] border border-[#C6A46A]/25 hover:border-[#C6A46A] transition-all duration-300 hover:shadow-[0_15px_35px_rgba(198,164,106,0.18)] hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                {/* Card Top: Platform Name + Status Tag */}
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 mb-3">
                  <span className="font-cinzel text-base font-bold text-[#F4EFE6] group-hover:text-[#C6A46A] transition-colors">
                    {item.name}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/50 text-[#C6A46A] border border-[#C6A46A]/30">
                    {item.category}
                  </span>
                </div>

                {/* Handle / Identifier */}
                <p className="font-mono text-xs text-[#B98B91] mb-2 font-medium">
                  {item.handleOrType}
                </p>

                {/* Description */}
                <p className="font-editorial text-sm sm:text-base text-[#E7DDCC]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Card Footer: Visit Link */}
              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#C6A46A] group-hover:underline">
                <span>Visit Destination</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>

        {/* Verification transparency banner */}
        <div className="mt-14 max-w-2xl mx-auto p-4 rounded-lg bg-[#32141F]/30 border border-white/10 text-center text-xs text-[#E7DDCC]/70">
          <p>
            * Accounts marked with verified tags align directly with author credentials and verified dossier records. External links open directly in safe, dedicated tabs.
          </p>
        </div>

      </div>
    </section>
  );
};
