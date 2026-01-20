'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Search, RotateCcw, EyeOff, CheckCircle2, MoreHorizontal } from 'lucide-react';

const dummyCreators = [
  {
    id: 1,
    name: 'Nami G',
    username: '@getgirlnami',
    avatar: '/creator-1.jpg',
    badge: 'Free',
    isFree: true,
    verified: true,
  },
  {
    id: 2,
    name: 'Raven',
    username: '@ravenxo',
    avatar: '/creator-2.jpg',
    badge: 'Subscribe',
    isFree: false,
    verified: true,
  },
  {
    id: 3,
    name: 'Mia Sorety',
    username: '@miasorety',
    avatar: '/creator-3.jpg',
    badge: 'Free',
    isFree: true,
    verified: true,
  },
  {
    id: 4,
    name: 'Luna Sky',
    username: '@lunaskyx',
    avatar: '/creator-4.jpg',
    badge: 'Subscribe',
    isFree: false,
    verified: false,
  },
  {
    id: 5,
    name: 'Amy Rose',
    username: '@amyrosex',
    avatar: '/creator-1.jpg',
    badge: 'Free',
    isFree: true,
    verified: true,
  },
];

export function SuggestionsSidebar() {
  const [carouselIndex, setCarouselIndex] = useState(0);

  const nextSlide = () => {
    setCarouselIndex((prev) => (prev + 1) % dummyCreators.length);
  };

  const prevSlide = () => {
    setCarouselIndex((prev) => (prev - 1 + dummyCreators.length) % dummyCreators.length);
  };

  const visibleCreators = [
    dummyCreators[carouselIndex],
    dummyCreators[(carouselIndex + 1) % dummyCreators.length],
    dummyCreators[(carouselIndex + 2) % dummyCreators.length],
  ];

  return (
    <aside className="w-96 h-screen sticky top-0 bg-background border-l border-border/10 p-8 overflow-y-auto z-10 hidden xl:block no-scrollbar">
      {/* Search Bar */}
      <div className="relative mb-10 group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
        <input
          type="text"
          placeholder="Search posts"
          className="w-full bg-secondary/20 border border-border/10 text-foreground placeholder:text-muted-foreground/30 rounded-2xl pl-12 pr-4 py-3.5 outline-none focus:border-primary/30 focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold"
        />
      </div>

      {/* Suggestions Section */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-black text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground/60">Suggestions</h3>
          <div className="flex items-center gap-4">
            <button className="text-muted-foreground/40 hover:text-primary transition-colors">
              <EyeOff className="w-4 h-4" />
            </button>
            <button className="text-muted-foreground/40 hover:text-primary transition-colors">
              <RotateCcw className="w-4 h-4" />
            </button>
            <div className="flex gap-2 ml-2">
              <button
                onClick={prevSlide}
                className="p-1 hover:bg-secondary/50 rounded-lg transition-all text-muted-foreground/40 hover:text-primary"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="p-1 hover:bg-secondary/50 rounded-lg transition-all text-muted-foreground/40 hover:text-primary"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Creator Cards */}
        <div className="space-y-4">
          {visibleCreators.map((creator) => (
            <div
              key={creator.id}
              className="relative h-44 rounded-[2rem] overflow-hidden border border-border/10 cursor-pointer group shadow-2xl shadow-black/20"
            >
              <Image
                src={creator.avatar}
                alt="cover"
                fill
                className="object-cover brightness-[0.4] group-hover:brightness-[0.6] transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-[10px] font-black text-white uppercase tracking-widest border border-white/10">
                  {creator.badge}
                </span>
              </div>

              {/* Verified More button */}
              <div className="absolute top-4 right-4">
                <button className="text-white/60 hover:text-white transition-colors">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              {/* Profile Overlay */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4">
                <div className="w-16 h-16 rounded-full border-[3px] border-white/20 overflow-hidden shrink-0 shadow-2xl relative">
                  <Image src={creator.avatar} alt={creator.name} fill className="object-cover" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 overflow-hidden">
                    <h4 className="font-black text-white text-lg tracking-tight truncate">{creator.name}</h4>
                    {creator.verified && <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />}
                  </div>
                  <p className="text-white/50 text-xs font-bold truncate tracking-tight">{creator.username}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Dots */}
        <div className="flex justify-center gap-1.5 mt-8">
          {dummyCreators.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === carouselIndex ? 'w-4 bg-primary' : 'w-1.5 bg-border/40'
                }`}
            />
          ))}
        </div>
      </div>

      {/* Footer Links */}
      <div className="mt-12 pt-8 border-t border-border/30 flex flex-wrap justify-center gap-x-6 gap-y-2 text-center">
        <a href="/privacy" className="text-[0.65rem] font-black text-muted-foreground hover:text-primary transition-colors uppercase tracking-[0.2em] opacity-40 hover:opacity-100">
          Privacy
        </a>
        <a href="/terms" className="text-[0.65rem] font-black text-muted-foreground hover:text-primary transition-colors uppercase tracking-[0.2em] opacity-40 hover:opacity-100">
          Terms
        </a>
        <a href="/support" className="text-[0.65rem] font-black text-muted-foreground hover:text-primary transition-colors uppercase tracking-[0.2em] opacity-40 hover:opacity-100">
          Help
        </a>
      </div>
    </aside>
  );
}
