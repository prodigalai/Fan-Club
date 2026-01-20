'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Share2, Gift, MoreHorizontal, Play, Check, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VideoPlayerModal } from '@/components/video-player-modal';

interface PostCardProps {
  id: string;
  username: string;
  avatar: string;
  timestamp: Date;
  content: string;
  liked: boolean;
  likes: number;
  commentCount: number;
  comments: Array<{ id: string; username: string; avatar: string; text: string }>;
  onLike: () => void;
  onComment: () => void;
  onShare: () => void;
  onTip: () => void;
  isCommentingOpen: boolean;
  setIsCommentingOpen: (open: boolean) => void;
  commentText: string;
  setCommentText: (text: string) => void;
  onSubmitComment: () => void;
  isLocked?: boolean;
  price?: string;
  onUnlock?: () => void;
}

export function PostCard({
  id,
  username,
  avatar,
  timestamp,
  content,
  liked,
  likes,
  commentCount,
  comments,
  onLike,
  onComment,
  onShare,
  onTip,
  isCommentingOpen,
  setIsCommentingOpen,
  commentText,
  setCommentText,
  onSubmitComment,
  isLocked = false,
  price = "9.99",
  onUnlock
}: PostCardProps) {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  return (
    <>
      <div className="border border-border/40 rounded-[2rem] bg-card overflow-hidden hover:border-border/60 transition-all duration-300 mb-8 mx-6 shadow-xl shadow-black/20">
        {/* Post Header */}
        <div className="px-8 py-5 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-primary/20">
              <Image
                src={avatar || "/placeholder.svg"}
                alt={username}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-foreground hover:underline cursor-pointer">
                  {username}
                </span>
                <Check className="w-4 h-4 text-primary fill-primary" />
              </div>
              <p className="text-sm text-muted-foreground font-medium">{formatTime(timestamp)}</p>
            </div>
          </div>
          <button className="p-2.5 hover:bg-secondary/80 rounded-full transition-all text-muted-foreground hover:text-foreground">
            <MoreHorizontal className="w-6 h-6" />
          </button>
        </div>

        {/* Post Content */}
        <div className="px-8 pb-5">
          <p className="text-foreground/90 leading-relaxed text-[1.05rem] font-medium whitespace-pre-wrap">{content}</p>
        </div>

        {/* Media Section - Video with Premium Look */}
        <div className="relative w-full bg-black group cursor-pointer" onClick={() => !isLocked && setVideoModalOpen(true)}>
          <div className="relative aspect-video w-full overflow-hidden">
            {/* Video Thumbnail */}
            <Image
              src={avatar || "/placeholder.svg"}
              alt="Video thumbnail"
              fill
              className={`object-cover group-hover:scale-105 transition-transform duration-700 ${isLocked ? 'blur-2xl brightness-50' : 'brightness-75 group-hover:brightness-90'}`}
            />

            {/* Premium Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

            {isLocked ? (
              /* Locked Overlay */
              <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center">
                <div className="w-20 h-20 rounded-[2rem] bg-background/20 backdrop-blur-xl border border-white/10 flex items-center justify-center mb-6 shadow-2xl">
                  <Lock className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-black text-white mb-2 tracking-tighter uppercase">Locked Content</h3>
                <p className="text-white/60 font-bold text-sm mb-8 tracking-wide">Subscribe or Pay-to-View to unlock this exclusive masterpiece.</p>
                <Button
                  onClick={onUnlock}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-black text-lg py-7 px-10 rounded-2xl shadow-xl shadow-primary/20 flex items-center gap-3 active:scale-95 transition-all uppercase tracking-widest">
                  Unlock for ${price}
                </Button>
              </div>
            ) : (
              /* Play Button Overlay */
              <>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 group-hover:bg-primary shadow-2xl group-hover:shadow-primary/40">
                    <Play className="w-10 h-10 text-white fill-white ml-1.5" />
                  </div>
                </div>

                {/* Time Badge */}
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white font-bold border border-white/10">
                  3:45
                </div>
              </>
            )}
          </div>
        </div>

        {/* Action Bar */}
        <div className="px-8 py-5 flex justify-between items-center bg-secondary/10">
          <div className="flex items-center gap-8">
            <button
              onClick={onLike}
              className={`flex items-center gap-2.5 transition-all group ${liked ? 'text-red-500' : 'text-muted-foreground hover:text-foreground md:hover:scale-105'
                }`}
            >
              <Heart className={`w-6 h-6 transition-transform group-active:scale-125 ${liked ? 'fill-current' : ''}`} />
              <span className="text-sm font-bold">{likes}</span>
            </button>

            <button
              onClick={() => setIsCommentingOpen(!isCommentingOpen)}
              className="flex items-center gap-2.5 text-muted-foreground hover:text-foreground transition-all group md:hover:scale-105"
            >
              <MessageCircle className="w-6 h-6 group-active:scale-125 transition-transform" />
              <span className="text-sm font-bold">{commentCount}</span>
            </button>

            <button
              onClick={onShare}
              className="text-muted-foreground hover:text-foreground transition-all group md:hover:scale-105"
            >
              <Share2 className="w-6 h-6 group-active:scale-125 transition-transform" />
            </button>
          </div>

          <button
            onClick={onTip}
            className="text-muted-foreground hover:text-foreground transition-all group md:hover:scale-105"
          >
            <Gift className="w-6 h-6 group-active:scale-125 transition-transform" />
          </button>
        </div>

        {/* Comments Section */}
        {(isCommentingOpen || comments.length > 0) && (
          <div className="border-t border-border/30">
            {/* Comments List */}
            {comments.length > 0 && (
              <div className="px-6 py-4 space-y-3 max-h-64 overflow-y-auto">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={comment.avatar || "/placeholder.svg"}
                        alt={comment.username}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 bg-secondary/30 rounded-lg px-3 py-2">
                      <p className="text-sm font-semibold text-foreground">{comment.username}</p>
                      <p className="text-sm text-foreground mt-1">{comment.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Comment Input */}
            {isCommentingOpen && (
              <div className="px-6 py-4 border-t border-border/30 flex gap-3">
                <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={avatar || "/placeholder.svg"}
                    alt="Your avatar"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a comment…"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && onSubmitComment()}
                    className="flex-1 bg-input rounded-full px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    onClick={onSubmitComment}
                    disabled={!commentText.trim()}
                    className="px-4 py-2 bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground rounded-full transition-colors text-sm font-semibold"
                  >
                    Post
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Video Modal */}
      <VideoPlayerModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        posterImage={avatar}
      />
    </>
  );
}
