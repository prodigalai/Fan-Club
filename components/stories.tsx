'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { StoryViewer } from '@/components/story-viewer';

const mockStories = [
    { id: 1, username: 'My Story', avatar: '/placeholder-user.jpg', isAdd: true },
    { id: 2, username: 'Maya G', avatar: '/creator-1.jpg', hasUnseen: true, isLive: true },
    { id: 3, username: 'Alex C', avatar: '/creator-2.jpg', hasUnseen: true },
    { id: 4, username: 'Jordan', avatar: '/creator-3.jpg', hasUnseen: false, isLive: true },
    { id: 5, username: 'Raven', avatar: '/creator-4.jpg', hasUnseen: true },
    { id: 6, username: 'Luna', avatar: '/creator-1.jpg', hasUnseen: false },
    { id: 7, username: 'Sam', avatar: '/creator-2.jpg', hasUnseen: true },
];

export function Stories() {
    const [isViewerOpen, setIsViewerOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const handleStoryClick = (index: number) => {
        if (mockStories[index].isAdd) return;
        setSelectedIndex(index);
        setIsViewerOpen(true);
    };

    return (
        <>
            <div className="flex gap-5 p-6 overflow-x-auto no-scrollbar bg-card/10 border-b border-border/30">
                {mockStories.map((story, index) => (
                    <div
                        key={story.id}
                        onClick={() => handleStoryClick(index)}
                        className="flex flex-col items-center gap-2 flex-shrink-0 cursor-pointer group"
                    >
                        <div className="relative">
                            <div className={`w-16 h-16 rounded-[1.6rem] p-1 transition-all duration-300 group-hover:scale-105 group-hover:rotate-3 ${story.hasUnseen
                                    ? 'bg-gradient-to-tr from-primary to-green-400 p-[3px] shadow-lg shadow-primary/20'
                                    : 'bg-border/40 p-[1px]'
                                }`}>
                                <div className="w-full h-full rounded-[1.4rem] bg-background border-2 border-background overflow-hidden relative">
                                    <Image
                                        src={story.avatar}
                                        alt={story.username}
                                        fill
                                        className={`object-cover ${story.isAdd ? 'opacity-40' : ''}`}
                                    />
                                    {story.isAdd && (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <Plus className="w-6 h-6 text-foreground stroke-[3]" />
                                        </div>
                                    )}
                                    {story.isLive && (
                                        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-red-600 rounded-sm z-10 shadow-xl">
                                            <span className="text-[7px] font-black text-white uppercase tracking-tighter">LIVE</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            {!story.isAdd && story.hasUnseen && (
                                <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full border-2 border-background shadow-lg" />
                            )}
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${story.hasUnseen ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {story.username}
                        </span>
                    </div>
                ))}
            </div>

            <StoryViewer
                isOpen={isViewerOpen}
                onClose={() => setIsViewerOpen(false)}
                stories={mockStories.filter(s => !s.isAdd)}
                initialIndex={selectedIndex > 0 ? selectedIndex - 1 : 0} // Adjustment for filtering out 'My Story'
            />
        </>
    );
}
