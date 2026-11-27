import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, BookOpen, Sparkles } from 'lucide-react';
import { ambientSound } from '../utils/sound';

interface NavigationProps {
  activeSection: string;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAudioActive, setIsAudioActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const active = ambientSound.toggle();
    setIsAudioActive(active);
  };

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Books', href: '#books' },
    { label: 'Anthologies', href: '#anthologies' },
    { label: 'Stories & Poetry', href: '#writing' },
    { label: 'Awards', href: '#awards' },
    { label: 'Press', href: '#press' },
    { label: 'Directory', href: '#directory' },
    { label: 'Connect', href: '#connect' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3.5 bg-[#171416]/90 backdrop-blur-md border-b border-[#C6A46A]/20 shadow-2xl shadow-black/80'
          : 'py-6 bg-gradient-to-b from-[#171416]/90 via-[#171416]/50 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Author Brand / Monogram */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="group flex items-center gap-3 text-left"
        >
          <div className="w-10 h-10 rounded-full border border-[#C6A46A]/50 bg-[#32141F]/80 flex items-center justify-center transition-all duration-500 group-hover:border-[#C6A46A] group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(198,164,106,0.4)]">
            <span className="font-cinzel text-sm font-bold text-[#C6A46A] tracking-widest">BB</span>
          </div>
          <div>
            <div className="font-cinzel text-sm sm:text-base font-semibold tracking-[0.22em] text-[#F4EFE6] group-hover:text-[#C6A46A] transition-colors">
              BIDISHA
            </div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-[#B98B91] font-medium -mt-1">
              BHATTACHARYYA
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative px-3 py-1.5 text-xs xl:text-[13px] tracking-[0.16em] uppercase font-medium transition-all duration-300 rounded-sm ${
                  isActive
                    ? 'text-[#C6A46A] font-semibold'
                    : 'text-[#E7DDCC]/80 hover:text-[#F4EFE6] hover:bg-white/5'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-[#C6A46A] shadow-[0_0_8px_#C6A46A] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Action: Ambient Audio Toggle & CTA */}
        <div className="flex items-center gap-3">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label="Toggle ambient hearth & parchment sound"
            title={isAudioActive ? 'Mute ambient library hearth' : 'Play ambient library sound'}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs tracking-wider transition-all duration-300 border ${
              isAudioActive
                ? 'bg-[#512536] border-[#C6A46A] text-[#F4EFE6] shadow-[0_0_12px_rgba(198,164,106,0.3)] animate-pulse-glow'
                : 'bg-black/30 border-white/10 text-[#E7DDCC]/70 hover:border-[#C6A46A]/50 hover:text-[#F4EFE6]'
            }`}
          >
            {isAudioActive ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#C6A46A] animate-spin-slow" />
                <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-widest text-[#C6A46A]">
                  Atmosphere ON
                </span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-widest">
                  Sound
                </span>
              </>
            )}
          </button>

          {/* Quick Connect CTA */}
          <a
            href="#books"
            onClick={(e) => handleLinkClick(e, '#books')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-sm border border-[#C6A46A]/80 text-[#171416] bg-[#C6A46A] hover:bg-[#d8b87d] hover:shadow-[0_0_18px_rgba(198,164,106,0.5)] transition-all duration-300"
          >
            <BookOpen className="w-3 h-3 text-[#171416]" />
            <span>Library</span>
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded border border-[#C6A46A]/30 text-[#E7DDCC] hover:text-[#C6A46A] hover:border-[#C6A46A] transition-colors"
            aria-label="Open navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 mx-4 p-6 rounded-lg bg-[#32141F]/95 backdrop-blur-xl border border-[#C6A46A]/30 shadow-2xl shadow-black animate-fadeIn">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-sm tracking-widest uppercase font-medium text-[#F4EFE6] hover:text-[#C6A46A] transition-colors py-1 flex items-center justify-between border-b border-white/5"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#C6A46A]/60">→</span>
              </a>
            ))}

            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs text-[#B98B91] tracking-wider uppercase">Atmospheric Sound</span>
              <button
                onClick={toggleSound}
                className="px-3 py-1 text-xs border border-[#C6A46A] rounded-full text-[#C6A46A]"
              >
                {isAudioActive ? 'Sound: Active' : 'Sound: Muted'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
