import React, { useState } from 'react';
import { Mail, Send, Sparkles, MessageCircle, Heart, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';
import { AUTHOR_PROFILE } from '../data/authorData';

export const Scene10Connect: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Book Inquiry & Reader Connection',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'preparing' | 'ready'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in your name, email, and message before dispatching.');
      return;
    }
    setErrorMessage('');
    setStatus('preparing');

    // Create authentic mailto link to prevent fake success simulation
    const recipient = 'author.bidisha@gmail.com'; // Placeholder designated in dossier
    const mailtoSubject = encodeURIComponent(`[Author Inquiry] ${formData.subject} - from ${formData.name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${recipient}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setTimeout(() => {
      setStatus('ready');
      window.location.href = mailtoUrl;
    }, 600);
  };

  return (
    <section
      id="connect"
      className="relative min-h-screen py-24 w-full bg-gradient-to-b from-[#171416] via-[#32141F] to-[#171416] text-[#F4EFE6] overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#C6A46A]/10 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-[#C6A46A] text-xs font-mono tracking-[0.3em] uppercase">
            <Mail className="w-3.5 h-3.5" />
            <span>SCENE X • DIALOGUE & LETTERS</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-tight text-[#F4EFE6]">
            Every Great Story <br />
            <span className="gold-gradient-text italic font-serif-luxury font-normal">
              Begins With a Connection.
            </span>
          </h2>
          <p className="font-editorial text-lg sm:text-xl text-[#E7DDCC]/80 italic max-w-2xl mx-auto">
            "Whether for book club inquiries, literary representation, creative collaborations, or reader correspondence."
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A46A] to-transparent mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Author Card & Direct Substack Newsletter CTA */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Author Profile Vignette */}
            <div className="p-8 rounded-2xl bg-[#171416]/90 border border-[#C6A46A]/30 shadow-2xl flex flex-col items-center text-center space-y-4">
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-[#C6A46A] shadow-[0_0_20px_rgba(198,164,106,0.3)]">
                <img
                  src={AUTHOR_PROFILE.portraitImage}
                  alt={AUTHOR_PROFILE.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div>
                <h3 className="font-cinzel text-xl font-bold text-[#F4EFE6]">
                  {AUTHOR_PROFILE.name}
                </h3>
                <p className="text-xs font-mono text-[#C6A46A] tracking-wider uppercase mt-1">
                  Author • Poet • Storyteller
                </p>
                <p className="text-xs text-[#E7DDCC]/70 font-mono mt-0.5">
                  {AUTHOR_PROFILE.location}
                </p>
              </div>

              <p className="font-editorial text-sm sm:text-base italic text-[#E7DDCC]/80 leading-relaxed">
                "Words do not end when the manuscript closes; they continue in every reader who reflects upon them."
              </p>
            </div>

            {/* Verified Substack Newsletter Box */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#32141F] to-[#512536] border-2 border-[#C6A46A] shadow-[0_15px_40px_rgba(198,164,106,0.25)] text-left space-y-4">
              <div className="flex items-center gap-2 text-[#C6A46A]">
                <Sparkles className="w-4 h-4" />
                <span className="font-mono text-xs uppercase tracking-widest font-semibold">
                  Author Newsletter
                </span>
              </div>

              <h4 className="font-cinzel text-xl font-bold text-[#F4EFE6]">
                Subscribe to Letters by Bidisha
              </h4>

              <p className="font-editorial text-sm sm:text-base text-[#E7DDCC] leading-relaxed">
                Receive intimate literary dispatches, new fiction announcements, chapter excerpts, and reflections directly to your inbox via her official Substack publication.
              </p>

              <a
                href="https://authorbidisha.substack.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-[#C6A46A] text-[#171416] font-bold text-xs font-mono uppercase tracking-widest hover:bg-[#d8b87d] hover:shadow-[0_0_20px_rgba(198,164,106,0.5)] transition-all"
              >
                <span>Join Official Substack</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Authentic Contact Form */}
          <div className="lg:col-span-7 p-8 sm:p-12 rounded-2xl bg-[#171416]/95 border border-[#C6A46A]/30 shadow-2xl">
            <h3 className="font-cinzel text-2xl font-bold text-[#F4EFE6] mb-2 text-left">
              Send a Message to Bidisha
            </h3>
            <p className="font-editorial text-sm sm:text-base text-[#E7DDCC]/70 mb-8 text-left">
              Your message routes directly to the author’s correspondence desk.
            </p>

            {errorMessage && (
              <div className="mb-6 p-4 rounded bg-red-950/60 border border-red-500/40 text-red-200 text-xs font-mono flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            {status === 'ready' && (
              <div className="mb-6 p-4 rounded bg-[#32141F] border border-[#C6A46A] text-[#E7DDCC] text-xs font-mono flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#C6A46A]" />
                <span>Email client opened with pre-filled message. You may dispatch your letter directly!</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#C6A46A] mb-2">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full px-4 py-3 rounded bg-black/50 border border-white/15 text-sm text-[#F4EFE6] placeholder-[#E7DDCC]/30 focus:outline-none focus:border-[#C6A46A] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#C6A46A] mb-2">
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. reader@example.com"
                    className="w-full px-4 py-3 rounded bg-black/50 border border-white/15 text-sm text-[#F4EFE6] placeholder-[#E7DDCC]/30 focus:outline-none focus:border-[#C6A46A] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#C6A46A] mb-2">
                  Nature of Inquiry *
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded bg-[#32141F] border border-white/15 text-sm text-[#F4EFE6] focus:outline-none focus:border-[#C6A46A] transition-colors font-sans"
                >
                  <option value="Book Inquiry & Reader Connection">Book Inquiry & Reader Connection</option>
                  <option value="Literary Representation & Rights">Literary Representation & Publishing Rights</option>
                  <option value="Interview, Press & Media Request">Interview, Press & Media Request</option>
                  <option value="Anthology or Creative Collaboration">Anthology or Creative Collaboration</option>
                  <option value="Copywriting & Writing Services">Professional Writing & Copywriting Consultation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#C6A46A] mb-2">
                  Your Letter / Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share your thoughts, book club invitation, or inquiry here..."
                  className="w-full px-4 py-3 rounded bg-black/50 border border-white/15 text-sm text-[#F4EFE6] placeholder-[#E7DDCC]/30 focus:outline-none focus:border-[#C6A46A] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded bg-[#512536] hover:bg-[#6e334a] border border-[#C6A46A] text-[#F4EFE6] font-mono text-xs uppercase tracking-[0.25em] font-bold shadow-[0_0_20px_rgba(198,164,106,0.3)] hover:shadow-[0_0_30px_rgba(198,164,106,0.5)] transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-[#C6A46A]" />
                <span>{status === 'preparing' ? 'Dispatching Letter...' : 'Dispatch Letter to Author'}</span>
              </button>

              <p className="text-[11px] font-mono text-[#E7DDCC]/50 text-center">
                * Respects recipient privacy. Verified direct correspondence without spam bots.
              </p>
            </form>
          </div>

        </div>

      </div>

      {/* Global Cinematic Footer */}
      <footer className="mt-28 border-t border-[#C6A46A]/20 pt-12 pb-16 max-w-7xl mx-auto px-6 text-center text-xs text-[#E7DDCC]/60 font-mono space-y-4">
        <div className="flex items-center justify-center gap-3">
          <span className="w-10 h-[1px] bg-[#C6A46A]/40" />
          <span className="font-cinzel text-sm text-[#C6A46A] tracking-[0.25em] uppercase font-bold">
            BIDISHA BHATTACHARYYA
          </span>
          <span className="w-10 h-[1px] bg-[#C6A46A]/40" />
        </div>

        <p className="font-editorial text-sm italic text-[#E7DDCC]/80">
          "A Universe Written in Words. Every story begins with imagination."
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] pt-2 text-[#E7DDCC]/70">
          <span>© {new Date().getFullYear()} Bidisha Bhattacharyya</span>
          <span>•</span>
          <span>Independent Author & Poet</span>
          <span>•</span>
          <span>West Bengal, India</span>
        </div>
      </footer>
    </section>
  );
};
