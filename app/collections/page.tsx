'use client';

import Image from 'next/image';
import { Sidebar } from '@/components/sidebar';
import { Play } from 'lucide-react';

const collections = [
  {
    id: 1,
    name: 'Photography',
    description: 'Beautiful portrait and landscape photos',
    itemCount: 24,
    thumbnail: '/creator-1.jpg',
  },
  {
    id: 2,
    name: 'Videos',
    description: 'Behind the scenes and exclusive content',
    itemCount: 18,
    thumbnail: '/creator-2.jpg',
  },
  {
    id: 3,
    name: 'Premium',
    description: 'Exclusive subscriber-only content',
    itemCount: 12,
    thumbnail: '/creator-3.jpg',
  },
  {
    id: 4,
    name: 'Tutorials',
    description: 'Educational and how-to content',
    itemCount: 8,
    thumbnail: '/creator-4.jpg',
  },
  {
    id: 5,
    name: 'Throwback',
    description: 'Memories and archive content',
    itemCount: 31,
    thumbnail: '/creator-1.jpg',
  },
  {
    id: 6,
    name: 'Collaborations',
    description: 'Content with other creators',
    itemCount: 15,
    thumbnail: '/creator-2.jpg',
  },
];

export default function CollectionsPage() {
  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />
      <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
        <div className="max-w-7xl mx-auto px-10 py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-black tracking-tighter mb-2">Collections</h1>
            <p className="text-muted-foreground font-medium text-lg">Browse your saved media and curated creator content.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection) => (
              <div
                key={collection.id}
                className="group cursor-pointer rounded-[2.5rem] overflow-hidden border border-border/40 bg-card/30 hover:border-primary/40 transition-all duration-500 shadow-lg shadow-black/10"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary/30">
                  <Image
                    src={collection.thumbnail || "/placeholder-user.jpg"}
                    alt={collection.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 group-hover:scale-100">
                    <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-xl shadow-primary/30">
                      <Play className="w-8 h-8 text-white fill-white ml-1" />
                    </div>
                  </div>

                  <div className="absolute top-5 right-5 bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full text-[0.65rem] font-black text-white uppercase tracking-widest border border-white/10">
                    {collection.itemCount} items
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="font-black text-xl mb-2 tracking-tight group-hover:text-primary transition-colors">{collection.name}</h3>
                  <p className="text-sm font-medium text-muted-foreground leading-relaxed">{collection.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
