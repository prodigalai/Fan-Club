'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, Play, Volume2 } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

interface Story {
    id: number;
    username: string;
    avatar: string;
    image?: string;
}

interface StoryViewerProps {
    isOpen: boolean;
    onClose: () => void;
    stories: Story[];
    initialIndex: number;
}

export function StoryViewer({ isOpen, onClose, stories, initialIndex }: StoryViewerProps) {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        setCurrentIndex(initialIndex);
    }, [initialIndex]);

    useEffect(() => {
        if (!isOpen) return;

        setProgress(0);
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    handleNext();
                    return 0;
                }
                return prev + 1;
            });
        }, 50); // 5 seconds total

        return () => clearInterval(timer);
    }, [isOpen, currentIndex]);

    const handleNext = () => {
        if (currentIndex < stories.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setProgress(0);
        } else {
            onClose();
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            setProgress(0);
        }
    };

    if (!stories[currentIndex]) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-none w-full h-full p-0 bg-black/95 border-none flex flex-col items-center justify-center">
                {/* Hidden title for accessibility */}
                <DialogTitle className="sr-only">Story viewer</DialogTitle>
                {/* Progress Bars */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 w-full max-w-md px-4 flex gap-1.5 z-50">
                    {stories.map((_, i) => (
                        <div key={i} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-primary transition-all duration-100 ease-linear shadow-[0_0_8px_rgba(18,130,76,0.8)]"
                                style={{
                                    width: i < currentIndex ? '100%' : i === currentIndex ? `${progress}%` : '0%'
                                }}
                            />
                        </div>
                    ))}
                </div>

                {/* Header */}
                <div className="absolute top-14 left-1/2 -translate-x-1/2 w-full max-w-md px-6 flex items-center justify-between z-50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden">
                            <Image src={stories[currentIndex].avatar} alt="" width={40} height={40} className="object-cover" />
                        </div>
                        <div>
                            <p className="text-sm font-black text-white tracking-tight">{stories[currentIndex].username}</p>
                            <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest">2H AGO</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-all">
                        <X className="w-6 h-6 text-white" />
                    </button>
                </div>

                {/* Navigation */}
                <button
                    onClick={handlePrev}
                    className="absolute left-8 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 text-white transition-all z-50 hidden md:block"
                >
                    <ChevronLeft className="w-8 h-8" />
                </button>
                <button
                    onClick={handleNext}
                    className="absolute right-8 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 text-white transition-all z-50 hidden md:block"
                >
                    <ChevronRight className="w-8 h-8" />
                </button>

                {/* Content */}
                <div className="relative w-full max-w-md aspect-[9/16] bg-secondary/10 rounded-[3rem] overflow-hidden shadow-2xl relative border border-white/5">
                    <Image
                        src={stories[currentIndex].avatar} // Using avatar as placeholder image for stories
                        alt="Story"
                        fill
                        className="object-cover blur-3xl opacity-30"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Image
                            src={stories[currentIndex].avatar}
                            alt="Story content"
                            width={800}
                            height={1400}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full px-10 flex gap-4">
                        <input
                            type="text"
                            placeholder="Send a message..."
                            className="flex-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl px-6 py-4 text-sm text-white placeholder:text-white/40 outline-none"
                        />
                        <button className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center font-bold shadow-lg shadow-primary/20">
                            <Play className="w-5 h-5 fill-white" />
                        </button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
