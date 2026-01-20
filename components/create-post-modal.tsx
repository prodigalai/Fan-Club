'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useStore } from '@/lib/store';

interface CreatePostModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CreatePostModal({ isOpen, onClose }: CreatePostModalProps) {
    const { addPost } = useStore();
    const { toast } = useToast();
    const [postText, setPostText] = useState('');
    const [isPosting, setIsPosting] = useState(false);

    const handlePost = async () => {
        if (!postText.trim()) return;

        setIsPosting(true);
        await new Promise(resolve => setTimeout(resolve, 300));

        addPost(postText);
        setPostText('');
        setIsPosting(false);
        onClose();

        toast({
            title: 'Post published',
            description: 'Your post is now visible to your followers.',
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-xl bg-background border-border/50 rounded-[2.5rem] p-0 overflow-hidden">
                <DialogHeader className="px-8 py-6 border-b border-border/30 bg-card/20">
                    <DialogTitle className="text-2xl font-black tracking-tight text-foreground">Create New Post</DialogTitle>
                </DialogHeader>
                <div className="p-8">
                    <div className="flex gap-5 mb-8">
                        <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-primary/20">
                            <Image
                                src="/placeholder-user.jpg"
                                alt="Avatar"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="flex-1">
                            <textarea
                                placeholder="What's on your mind? Compose your next masterpiece..."
                                value={postText}
                                onChange={(e) => setPostText(e.target.value)}
                                className="w-full h-40 bg-secondary/30 rounded-2xl px-6 py-5 text-foreground placeholder:text-muted-foreground outline-none text-lg font-medium resize-none border border-transparent focus:border-primary/30 transition-all focus:bg-secondary/50 focus:ring-4 focus:ring-primary/5"
                            />
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <button className="p-3 hover:bg-primary/10 rounded-2xl transition-all text-muted-foreground hover:text-primary group">
                                <Image src="https://api.iconify.design/lucide:camera.svg?color=%238a9590" alt="camera" width={22} height={22} className="group-hover:grayscale-0 transition-all" />
                            </button>
                            <button className="p-3 hover:bg-primary/10 rounded-2xl transition-all text-muted-foreground hover:text-primary group">
                                <Image src="https://api.iconify.design/lucide:image.svg?color=%238a9590" alt="image" width={22} height={22} className="group-hover:grayscale-0 transition-all" />
                            </button>
                            <button className="p-3 hover:bg-primary/10 rounded-2xl transition-all text-muted-foreground hover:text-primary group">
                                <Image src="https://api.iconify.design/lucide:video.svg?color=%238a9590" alt="video" width={22} height={22} className="group-hover:grayscale-0 transition-all" />
                            </button>
                            <button className="p-3 hover:bg-primary/10 rounded-2xl transition-all text-muted-foreground hover:text-primary group">
                                <Image src="https://api.iconify.design/lucide:smile.svg?color=%238a9590" alt="emoji" width={22} height={22} className="group-hover:grayscale-0 transition-all" />
                            </button>
                            <button className="p-3 hover:bg-primary/10 rounded-2xl transition-all text-muted-foreground hover:text-primary group">
                                <span className="font-black text-sm tracking-tighter">TEXT</span>
                            </button>
                        </div>

                        <div className="flex items-center gap-3">
                            <Button
                                variant="ghost"
                                onClick={onClose}
                                className="font-bold text-muted-foreground hover:text-foreground px-6"
                            >
                                Discard
                            </Button>
                            <Button
                                onClick={handlePost}
                                disabled={!postText.trim() || isPosting}
                                className="bg-primary hover:bg-primary/90 text-primary-foreground font-black px-10 rounded-2xl h-12 shadow-lg shadow-primary/20 active:scale-95 transition-all text-lg"
                            >
                                {isPosting ? 'POSTING...' : 'PUBLISH'}
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
