import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Scene01Hero } from './components/Scene01Hero';
import { Scene02Transition } from './components/Scene02Transition';
import { Scene03About } from './components/Scene03About';
import { Scene04BooksLibrary } from './components/Scene04BooksLibrary';
import { Scene05Anthologies } from './components/Scene05Anthologies';
import { Scene06WritingRoom } from './components/Scene06WritingRoom';
import { Scene07Awards } from './components/Scene07Awards';
import { Scene08Press } from './components/Scene08Press';
import { Scene09Directory } from './components/Scene09Directory';
import { Scene10Connect } from './components/Scene10Connect';
import { ArrowUp } from 'lucide-react';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);

      const sections = [
        'hero',
        'about',
        'books',
        'anthologies',
        'writing',
        'awards',
        'press',
        'directory',
        'connect'
      ];

      const scrollPos = window.scrollY + 250;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#171416] text-[#F4EFE6] selection:bg-[#C6A46A] selection:text-[#171416]">
      {/* Fixed Luxury Navigation */}
      <Navigation activeSection={activeSection} />

      <main>
        {/* Scene 01: Hero with 3D Canvas, Authentic Portrait, Giant Typography & CTAs */}
        <Scene01Hero />

        {/* Scene 02: 3D Open Book Literary Transition */}
        <Scene02Transition />

        {/* Scene 03: Biography & Verified Timeline */}
        <Scene03About />

        {/* Scene 04: The Book Universe (Main Feature with 3D Book Inspector) */}
        <Scene04BooksLibrary />

        {/* Scene 05: Anthologies & Collaborative Works */}
        <Scene05Anthologies />

        {/* Scene 06: Stories, Poetry & Manuscript Reading Room */}
        <Scene06WritingRoom />

        {/* Scene 07: Awards & Recognition */}
        <Scene07Awards />

        {/* Scene 08: Press & Media Wall */}
        <Scene08Press />

        {/* Scene 09: Digital Author Directory with 18+ Links */}
        <Scene09Directory />

        {/* Scene 10: Connect, Substack Subscription & Inquiries */}
        <Scene10Connect />
      </main>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#32141F] border border-[#C6A46A] text-[#C6A46A] hover:bg-[#C6A46A] hover:text-[#171416] shadow-[0_0_20px_rgba(198,164,106,0.35)] transition-all duration-300 hover:scale-110"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default App;
