'use client';

import { Sidebar } from '@/components/sidebar';
import { List, MoreVertical, Plus, UserPlus } from 'lucide-react';
import Image from 'next/image';

const mockLists = [
    { id: 1, name: 'VIP Creators', count: 12, description: 'My favorite top-tier creators' },
    { id: 2, name: 'Photography', count: 8, description: 'Best aesthetics and lighting' },
    { id: 3, name: 'Gaming Buds', count: 15, description: 'Streamers I follow closely' },
];

export default function ListsPage() {
    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <Sidebar />
            <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
                <div className="max-w-4xl mx-auto px-10 py-12">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h1 className="text-4xl font-black tracking-tighter mb-2">Lists</h1>
                            <p className="text-muted-foreground font-medium text-lg">Organize the creators you follow.</p>
                        </div>
                        <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-black px-6 py-4 rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-95">
                            <Plus className="w-5 h-5 stroke-[3]" />
                            NEW LIST
                        </button>
                    </div>

                    <div className="grid gap-6">
                        {mockLists.map((list) => (
                            <div
                                key={list.id}
                                className="group flex items-center justify-between p-8 rounded-[2.5rem] bg-card/20 border border-border/30 hover:border-primary/40 hover:bg-secondary/20 transition-all duration-300 shadow-xl shadow-black/5"
                            >
                                <div className="flex items-center gap-8">
                                    <div className="w-16 h-16 rounded-3xl bg-secondary/50 flex items-center justify-center transition-colors group-hover:bg-primary group-hover:text-primary-foreground transform active:scale-90 duration-300 shadow-inner">
                                        <List className="w-8 h-8 text-primary group-hover:text-inherit" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-foreground tracking-tight group-hover:text-primary transition-colors">{list.name}</h3>
                                        <p className="text-muted-foreground font-medium mt-1">{list.description}</p>
                                        <div className="flex items-center gap-2 mt-3">
                                            <div className="flex -space-x-3">
                                                {[1, 2, 3].map((i) => (
                                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-background overflow-hidden relative shadow-sm">
                                                        <Image src={`/creator-${i}.jpg`} alt="creator" fill className="object-cover" />
                                                    </div>
                                                ))}
                                            </div>
                                            <span className="text-xs font-black text-primary/60 uppercase tracking-widest ml-2">{list.count} CREATORS</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="p-4 hover:bg-secondary/50 rounded-2xl transition-all text-muted-foreground hover:text-foreground">
                                    <MoreVertical className="w-6 h-6" />
                                </button>
                            </div>
                        ))}

                        {/* Empty State / Add Suggestion */}
                        <div className="mt-8 p-12 rounded-[3.5rem] border-2 border-dashed border-border/20 flex flex-col items-center justify-center text-center bg-card/5">
                            <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center mb-6">
                                <UserPlus className="w-10 h-10 text-muted-foreground/30" />
                            </div>
                            <h4 className="text-xl font-black text-foreground mb-2">Looking for more?</h4>
                            <p className="text-muted-foreground max-w-xs font-medium mb-8">Add more creators to your lists to stay organized and never miss an update.</p>
                            <button className="text-primary font-black text-sm uppercase tracking-[0.2em] hover:underline">Browse Discover Feed</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
