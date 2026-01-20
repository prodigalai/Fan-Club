'use client';

import { Sidebar } from '@/components/sidebar';
import { Bookmark, Heart, MessageSquare, Play, Grid, List as ListIcon } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const mockBookmarks = [
    { id: 1, type: 'video', thumbnail: '/post-1.jpg', title: 'Late night stream highlights', creator: 'MayaGaming' },
    { id: 2, type: 'image', thumbnail: '/post-2.jpg', title: 'Summer vibes photoshoot', creator: 'AlexPhotography' },
    { id: 3, type: 'video', thumbnail: '/post-3.jpg', title: 'New track teaser!', creator: 'JordanMusic' },
    { id: 4, type: 'image', thumbnail: '/creator-4.jpg', title: 'Behind the scenes', creator: 'SamFitness' },
];

export default function BookmarksPage() {
    const [view, setView] = useState<'grid' | 'list'>('grid');

    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <Sidebar />
            <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
                <div className="max-w-6xl mx-auto px-10 py-12">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h1 className="text-4xl font-black tracking-tighter mb-2">Bookmarks</h1>
                            <p className="text-muted-foreground font-medium text-lg">Your saved collection of masterpiece content.</p>
                        </div>
                        <div className="flex bg-secondary/30 p-1.5 rounded-2xl border border-border/20">
                            <button
                                onClick={() => setView('grid')}
                                className={`p-3 rounded-xl transition-all ${view === 'grid' ? 'bg-primary text-primary-foreground shadow-lg' : 'text-muted-foreground hover:text-foreground'}`}
                            >
                                <Grid className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setView('list')}
                                className={`p-3 rounded-xl transition-all ${view === 'list' ? 'bg-primary text-primary-foreground shadow-lg' : 'text-muted-foreground hover:text-foreground'}`}
                            >
                                <ListIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    <div className={`${view === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8' : 'flex flex-col gap-6'}`}>
                        {mockBookmarks.map((item) => (
                            <div
                                key={item.id}
                                className={`group bg-card/20 border border-border/30 rounded-[2.5rem] overflow-hidden hover:border-primary/40 transition-all duration-300 shadow-xl shadow-black/5 ${view === 'list' ? 'flex items-center gap-8 p-6' : ''}`}
                            >
                                <div className={`relative ${view === 'list' ? 'w-48 h-32 rounded-2xl' : 'aspect-[4/5]'} overflow-hidden`}>
                                    <Image src={item.thumbnail} alt={item.title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
                                    {item.type === 'video' && (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 transform group-hover:scale-125 transition-all duration-300">
                                                <Play className="w-6 h-6 text-white fill-white" />
                                            </div>
                                        </div>
                                    )}
                                    {view === 'grid' && (
                                        <div className="absolute bottom-6 left-6 right-6">
                                            <h3 className="text-white font-black text-xl tracking-tight leading-tight line-clamp-2">{item.title}</h3>
                                            <p className="text-primary font-bold text-sm mt-1">@{item.creator}</p>
                                        </div>
                                    )}
                                </div>

                                {view === 'list' && (
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-black text-foreground tracking-tight group-hover:text-primary transition-colors">{item.title}</h3>
                                        <p className="text-muted-foreground font-medium mt-1">Shared by <span className="text-primary font-black">@{item.creator}</span></p>
                                        <div className="flex items-center gap-6 mt-4">
                                            <button className="flex items-center gap-2 text-xs font-black text-muted-foreground hover:text-red-500 transition-colors uppercase tracking-widest">
                                                <Heart className="w-4 h-4" /> 1.2k
                                            </button>
                                            <button className="flex items-center gap-2 text-xs font-black text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">
                                                <MessageSquare className="w-4 h-4" /> 48
                                            </button>
                                        </div>
                                    </div>
                                )}

                                <div className={`${view === 'list' ? 'pr-4' : 'absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300'}`}>
                                    <button className="p-4 bg-black/40 backdrop-blur-md hover:bg-primary transition-all rounded-2xl text-white border border-white/10">
                                        <Bookmark className="w-6 h-6 fill-current" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
