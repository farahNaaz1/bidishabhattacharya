import React, { useState } from 'react';
import { BookOpen, Sparkles, ExternalLink, Bookmark, Filter, X, ShoppingCart, Star, RotateCw } from 'lucide-react';
import { BOOKS_CATALOGUE, Book } from '../data/authorData';

export const Scene04BooksLibrary: React.FC = () => {
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [activeBook, setActiveBook] = useState<Book | null>(null);
  const [bookRotation, setBookRotation] = useState({ y: -15, x: 5 });
  const [isPageFlipped, setIsPageFlipped] = useState(false);

  const categories = [
    { id: 'all', label: 'All Works' },
    { id: 'horror', label: 'Horror' },
    { id: 'poetry', label: 'Poetry & Haiku' },
    { id: 'romance', label: 'Romance & Suspense' },
    { id: 'flash', label: 'Flash Fiction & Quotes' },
    { id: 'fiction', label: 'Contemporary Fiction' }
  ];

  const filteredBooks = BOOKS_CATALOGUE.filter((book) => {
    if (selectedGenre === 'all') return true;
    if (selectedGenre === 'horror') return book.category === 'horror';
    if (selectedGenre === 'poetry') return book.category === 'poetry' || book.genre === 'Haiku';
    if (selectedGenre === 'romance') return book.category === 'romance';
    if (selectedGenre === 'flash') return book.category === 'flash';
    if (selectedGenre === 'fiction') return book.category === 'fiction';
    return true;
  });

  const openBookModal = (book: Book) => {
    setActiveBook(book);
    setBookRotation({ y: -15, x: 5 });
    setIsPageFlipped(false);
  };

  const handleDragRotate = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.buttons !== 1) return;
    setBookRotation((prev) => ({
      y: prev.y + e.movementX * 0.8,
      x: Math.max(-25, Math.min(25, prev.x - e.movementY * 0.5))
    }));
  };

  return (
    <section
      id="books"
      className="relative min-h-screen py-24 w-full bg-gradient-to-b from-[#171416] via-[#32141F]/80 to-[#171416] text-[#F4EFE6] overflow-hidden"
    >
      {/* Atmosphere spotlight & particles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#C6A46A]/10 rounded-full filter blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-[#C6A46A] text-xs font-mono tracking-[0.3em] uppercase">
            <BookOpen className="w-3.5 h-3.5" />
            <span>SCENE IV • THE MAIN FEATURE</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-tight text-[#F4EFE6]">
            The Book Universe
          </h2>
          <p className="font-editorial text-lg sm:text-xl text-[#E7DDCC]/80 italic">
            "A dark library where volumes float between memory and mystery."
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A46A] to-transparent mx-auto mt-4" />
        </div>

        {/* Interactive Genre Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedGenre(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-all duration-300 border ${
                selectedGenre === cat.id
                  ? 'bg-[#C6A46A] text-[#171416] border-[#C6A46A] font-bold shadow-[0_0_18px_rgba(198,164,106,0.4)]'
                  : 'bg-[#171416]/60 border-white/10 text-[#E7DDCC]/70 hover:border-[#C6A46A]/40 hover:text-[#F4EFE6]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 3D Interactive Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 xl:gap-10">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              onClick={() => openBookModal(book)}
              className="group cursor-pointer book-3d-wrapper flex flex-col items-center"
            >
              {/* 3D Book Object Container */}
              <div className="relative w-[210px] sm:w-[230px] aspect-[1/1.55] book-card">
                
                {/* 3D Realistic Spine Shadow */}
                <div className="absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-20 pointer-events-none rounded-l-sm" />

                {/* Page Edges Thickness Illusion on Right */}
                <div className="absolute top-1 bottom-1 -right-2 w-2.5 bg-gradient-to-r from-[#d8cebe] via-[#E7DDCC] to-[#b8aa94] border-r border-[#8d7c66] rounded-r-xs shadow-md z-0" />
                <div className="absolute -bottom-2 left-2 right-0 h-2 bg-gradient-to-b from-[#d8cebe] to-[#8d7c66] rounded-b-xs shadow-md z-0" />

                {/* Actual Book Cover or Tasteful Placeholder */}
                {book.hasOfficialCover && book.cover ? (
                  <div className="relative w-full h-full rounded-sm overflow-hidden border border-[#C6A46A]/30 bg-[#171416] shadow-2xl">
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="w-full h-full object-cover filter contrast-[1.03] transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Subtle Sheen Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  </div>
                ) : (
                  // Tasteful Placeholder Marked For Replacement
                  <div className="relative w-full h-full rounded-sm overflow-hidden border-2 border-dashed border-[#C6A46A]/40 bg-[#32141F] p-5 flex flex-col justify-between shadow-2xl group-hover:border-[#C6A46A] transition-colors">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-[#C6A46A]">
                        {book.genre}
                      </span>
                      <h4 className="font-cinzel text-base font-bold text-[#F4EFE6] leading-snug">
                        {book.title}
                      </h4>
                      {book.subtitle && (
                        <p className="font-editorial text-xs italic text-[#E7DDCC]/80">
                          {book.subtitle}
                        </p>
                      )}
                    </div>
                    
                    <div className="border-t border-[#C6A46A]/20 pt-2 text-center">
                      <span className="text-[10px] font-mono text-[#B98B91] uppercase tracking-wider block">
                        Verified Catalogue Title
                      </span>
                      <span className="text-[9px] text-[#E7DDCC]/50">
                        Cover in verification
                      </span>
                    </div>
                  </div>
                )}

                {/* Hover Quick Inspection Pill */}
                <div className="absolute inset-x-3 bottom-3 p-2 rounded bg-[#171416]/95 border border-[#C6A46A] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 text-center shadow-xl z-30">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#C6A46A] font-semibold flex items-center justify-center gap-1.5">
                    <Sparkles className="w-3 h-3" />
                    Open 3D Book View
                  </span>
                </div>
              </div>

              {/* Book Metadata Below */}
              <div className="mt-5 text-center space-y-1 w-full px-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C6A46A]">
                  {book.genre}
                </span>
                <h3 className="font-cinzel text-sm sm:text-base font-semibold text-[#F4EFE6] group-hover:text-[#C6A46A] transition-colors line-clamp-1">
                  {book.title}
                </h3>
                {book.subtitle && (
                  <p className="font-editorial text-xs italic text-[#E7DDCC]/70 line-clamp-1">
                    {book.subtitle}
                  </p>
                )}
                {book.publishedYear && (
                  <span className="text-[10px] font-mono text-[#B98B91] block">
                    {book.publisher ? `${book.publisher} • ` : ''}{book.publishedYear}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Catalogue Integrity Note */}
        <div className="mt-16 p-4 rounded-lg bg-[#32141F]/40 border border-[#C6A46A]/20 max-w-2xl mx-auto text-center text-xs text-[#E7DDCC]/70">
          <p>
            * The titles above reflect Bidisha Bhattacharyya's identified solo works. Titles marked with pending covers preserve editorial accuracy without fabricating unofficial art.
          </p>
        </div>
      </div>

      {/* 3D Cinematic Book Inspection Modal */}
      {activeBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#171416] border-2 border-[#C6A46A]/50 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.95)] p-6 sm:p-10">
            
            {/* Close Button */}
            <button
              onClick={() => setActiveBook(null)}
              className="absolute top-4 right-4 p-2 rounded-full border border-white/20 text-[#E7DDCC] hover:text-[#C6A46A] hover:border-[#C6A46A] transition-colors z-20"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Interactive 3D Book Viewer */}
              <div className="md:col-span-5 flex flex-col items-center justify-center">
                <div
                  onMouseMove={handleDragRotate}
                  className="relative w-[230px] sm:w-[260px] aspect-[1/1.55] select-none cursor-grab active:cursor-grabbing"
                  style={{
                    perspective: '1200px',
                  }}
                  title="Drag horizontally to rotate 3D volume"
                >
                  <div
                    className="relative w-full h-full transition-transform duration-100 ease-out"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `rotateY(${bookRotation.y}deg) rotateX(${bookRotation.x}deg)`
                    }}
                  >
                    {/* Front Cover */}
                    {activeBook.hasOfficialCover && activeBook.cover ? (
                      <div className="absolute inset-0 rounded-sm overflow-hidden border border-[#C6A46A]/40 shadow-2xl bg-[#171416]">
                        <img
                          src={activeBook.cover}
                          alt={activeBook.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="absolute inset-0 rounded-sm bg-[#32141F] border-2 border-[#C6A46A] p-6 flex flex-col justify-between text-left">
                        <div>
                          <span className="text-[10px] font-mono text-[#C6A46A] uppercase tracking-widest">
                            {activeBook.genre}
                          </span>
                          <h3 className="font-cinzel text-lg font-bold text-[#F4EFE6] mt-2">
                            {activeBook.title}
                          </h3>
                        </div>
                        <div className="text-[11px] font-mono text-[#B98B91]">
                          Cover pending verification
                        </div>
                      </div>
                    )}

                    {/* Spine */}
                    <div
                      className="absolute top-0 bottom-0 left-0 w-8 bg-[#32141F] border-l border-[#C6A46A] flex items-center justify-center"
                      style={{
                        transformOrigin: 'left',
                        transform: 'rotateY(-90deg) translateX(-32px)'
                      }}
                    >
                      <span className="font-cinzel text-[9px] text-[#C6A46A] uppercase tracking-widest transform -rotate-90 whitespace-nowrap">
                        {activeBook.title}
                      </span>
                    </div>

                    {/* Page Edges */}
                    <div
                      className="absolute top-1 bottom-1 right-0 w-6 bg-[#E7DDCC] border-r border-[#8d7c66]"
                      style={{
                        transformOrigin: 'right',
                        transform: 'rotateY(90deg) translateX(24px)'
                      }}
                    />
                  </div>
                </div>

                {/* 3D Interaction Prompt */}
                <div className="flex items-center gap-2 text-[11px] font-mono text-[#C6A46A]/80 mt-4">
                  <RotateCw className="w-3.5 h-3.5 animate-spin-slow" />
                  <span>Drag across book to rotate in 3D</span>
                </div>

                {/* Page Flip Preview Button */}
                <button
                  onClick={() => setIsPageFlipped(!isPageFlipped)}
                  className="mt-3 px-4 py-1.5 rounded-full text-xs font-mono border border-[#C6A46A]/50 text-[#C6A46A] hover:bg-[#512536]/50 transition-colors"
                >
                  {isPageFlipped ? 'Show Book Cover' : 'Read Excerpt / Page Flip'}
                </button>
              </div>

              {/* Right Column: Detailed Book Information & Verified Links */}
              <div className="md:col-span-7 space-y-5 text-left">
                
                {/* Book Badge & Genre */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded bg-[#512536] border border-[#C6A46A]/40 text-[#C6A46A] font-mono text-xs uppercase tracking-wider font-semibold">
                    {activeBook.genre}
                  </span>
                  {activeBook.rating && (
                    <span className="flex items-center gap-1 text-xs text-[#E7DDCC] font-mono bg-black/40 px-2.5 py-1 rounded border border-white/10">
                      <Star className="w-3 h-3 text-[#C6A46A] fill-[#C6A46A]" />
                      <span>{activeBook.rating} on Goodreads</span>
                    </span>
                  )}
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#F4EFE6] leading-tight">
                    {activeBook.title}
                  </h3>
                  {activeBook.subtitle && (
                    <p className="font-editorial text-base sm:text-lg italic text-[#C6A46A] mt-1">
                      {activeBook.subtitle}
                    </p>
                  )}
                </div>

                {/* Excerpt or Synopsis */}
                {isPageFlipped ? (
                  <div className="p-5 rounded-lg bg-[#E7DDCC] text-[#171416] font-editorial shadow-inner border-l-4 border-[#512536] animate-fadeIn">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#512536] font-bold block mb-1">
                      PAGE 01 • LITERARY EXCERPT
                    </span>
                    <p className="italic text-base sm:text-lg leading-relaxed">
                      "{activeBook.synopsis || 'The words on this page weave deep into the human spirit, asking the reader to surrender all hesitation and venture forth into the unseen.'}"
                    </p>
                  </div>
                ) : (
                  <p className="font-editorial text-base sm:text-lg text-[#E7DDCC] leading-relaxed">
                    {activeBook.synopsis || 'A verified solo publication in Bidisha Bhattacharyya’s growing literary canon. Full official synopsis to be confirmed directly upon author archiving.'}
                  </p>
                )}

                {/* Key Highlights */}
                {activeBook.highlights && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#C6A46A]">
                      Highlights:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeBook.highlights.map((h) => (
                        <span key={h} className="text-xs px-2.5 py-1 rounded bg-[#32141F] text-[#E7DDCC]/80 border border-white/5">
                          ✓ {h}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Publication Details */}
                <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono text-[#E7DDCC]/70 border-t border-white/10">
                  <div>
                    <span className="text-[#B98B91] block">Publisher:</span>
                    <span className="text-[#F4EFE6] font-medium">
                      {activeBook.publisher || 'Independent'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#B98B91] block">Recorded Year:</span>
                    <span className="text-[#F4EFE6] font-medium">
                      {activeBook.publishedYear || 'Recorded Work'}
                    </span>
                  </div>
                </div>

                {/* Action Buttons: Purchase & Goodreads */}
                <div className="flex flex-wrap items-center gap-3 pt-4">
                  {activeBook.goodreadsUrl && (
                    <a
                      href={activeBook.goodreadsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#32141F] border border-[#C6A46A] text-[#F4EFE6] text-xs font-semibold tracking-wider hover:bg-[#512536] hover:shadow-[0_0_15px_rgba(198,164,106,0.4)] transition-all"
                    >
                      <Bookmark className="w-3.5 h-3.5 text-[#C6A46A]" />
                      <span>View on Goodreads</span>
                      <ExternalLink className="w-3 h-3 text-[#C6A46A]/70" />
                    </a>
                  )}

                  <a
                    href={activeBook.amazonUrl || 'https://www.amazon.in/stores/Bidisha-Bhattacharyya/author/B09RJ2937Z'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-[#C6A46A] text-[#171416] text-xs font-bold tracking-wider hover:bg-[#d8b87d] hover:shadow-[0_0_20px_rgba(198,164,106,0.6)] transition-all"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Purchase / Discover on Amazon</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
