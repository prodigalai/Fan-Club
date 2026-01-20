'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useStore } from '@/lib/store';
import { PostCard } from '@/components/post-card';
import { Heart, MessageCircle, Share2, Gift, Send } from 'lucide-react';

import { Stories } from '@/components/stories';

import { PaymentModal } from '@/components/payment-modal';

export function Feed() {
  const { posts, addPost, toggleLike, addComment, addNotification } = useStore();
  const { toast } = useToast();

  const [postText, setPostText] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [commentingPostId, setCommentingPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  // Payment Modal State
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentType, setPaymentType] = useState<'tip' | 'unlock'>('tip');
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [paymentRecipient, setPaymentRecipient] = useState({ name: '', avatar: '' });
  const [unlockingPostId, setUnlockingPostId] = useState<string | null>(null);

  const handlePost = async () => {
    if (!postText.trim()) return;

    setIsPosting(true);
    await new Promise(resolve => setTimeout(resolve, 300));

    addPost(postText);
    setPostText('');
    setIsPosting(false);
    toast({
      title: 'Post published',
      description: 'Your post is now visible to your followers.',
    });
  };

  const handleLike = (postId: string, username: string, avatar: string) => {
    const post = posts.find(p => p.id === postId);
    if (post && !post.liked) {
      addNotification({
        type: 'like',
        username: 'You',
        avatar,
        message: `You liked ${username}'s post`,
        read: false,
      });
    }
    toggleLike(postId);
  };

  const handleComment = (postId: string) => {
    if (!commentText.trim()) return;

    addComment(postId, commentText);
    const post = posts.find(p => p.id === postId);

    if (post) {
      addNotification({
        type: 'comment',
        username: 'You',
        avatar: post.avatar,
        message: `You commented on ${post.username}'s post`,
        read: false,
      });
    }

    setCommentText('');
    setCommentingPostId(null);
    toast({
      title: 'Comment posted',
      description: 'Your comment is now visible.',
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: 'Link copied',
      description: 'Post link copied to clipboard.',
    });
    setShareModalOpen(false);
  };

  const openTipModal = (username: string, avatar: string) => {
    setPaymentType('tip');
    setPaymentAmount(10); // Default tip
    setPaymentRecipient({ name: username, avatar });
    setPaymentModalOpen(true);
  };

  const openUnlockModal = (postId: string, price: string, username: string, avatar: string) => {
    setPaymentType('unlock');
    setPaymentAmount(parseFloat(price));
    setPaymentRecipient({ name: username, avatar });
    setUnlockingPostId(postId);
    setPaymentModalOpen(true);
  };

  const handlePaymentConfirm = () => {
    if (paymentType === 'tip') {
      addNotification({
        type: 'tip',
        username: 'You',
        avatar: paymentRecipient.avatar,
        message: `You tipped $${paymentAmount} to ${paymentRecipient.name}`,
        read: false,
      });
      toast({
        title: 'Tip Sent!',
        description: `You sent $${paymentAmount} to ${paymentRecipient.name}`,
      });
    } else {
      // Unlock logic would normally update store state to unlock content
      toast({
        title: 'Content Unlocked!',
        description: `You purchased exclusive content from ${paymentRecipient.name}`,
      });
    }
  };

  return (
    <div className="flex-1 min-w-0 max-w-2xl border-x border-border/50">
      {/* Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-xl z-20 pt-8 border-b border-border/10">
        <div className="px-8 mb-6">
          <h2 className="text-3xl font-black tracking-tighter text-foreground">Home</h2>
        </div>

        {/* Feed Tabs */}
        <div className="flex px-8 gap-10">
          {['For You', 'Following'].map((tab, i) => (
            <button
              key={tab}
              className={`pb-4 text-[0.7rem] font-black uppercase tracking-[0.2em] transition-all relative whitespace-nowrap ${i === 0 ? 'text-primary' : 'text-muted-foreground/60 hover:text-foreground'}`}
            >
              {tab}
              {i === 0 && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full shadow-[0_-4px_12px_rgba(18,130,76,0.5)]" />
              )}
            </button>
          ))}
        </div>
      </div>

      <Stories />

      {/* Create Post Card */}
      <div className="p-6 border-b border-border/50 bg-card/30">
        <div className="flex gap-4">
          <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-primary/20">
            <Image
              src="/placeholder-user.jpg"
              alt="Avatar"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1">
            <div className="bg-secondary/50 rounded-2xl px-5 py-4 mb-4 group focus-within:bg-secondary/80 transition-all duration-200 border border-transparent focus-within:border-primary/30">
              <input
                type="text"
                placeholder="Compose new post…"
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                className="w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-lg"
              />
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <button className="p-2.5 hover:bg-primary/10 rounded-full transition-all text-muted-foreground hover:text-primary">
                  <Image src="https://api.iconify.design/lucide:camera.svg?color=%238a9590" alt="camera" width={20} height={20} />
                </button>
                <button className="p-2.5 hover:bg-primary/10 rounded-full transition-all text-muted-foreground hover:text-primary">
                  <Image src="https://api.iconify.design/lucide:image.svg?color=%238a9590" alt="image" width={20} height={20} />
                </button>
                <button className="p-2.5 hover:bg-primary/10 rounded-full transition-all text-muted-foreground hover:text-primary">
                  <Image src="https://api.iconify.design/lucide:smile.svg?color=%238a9590" alt="emoji" width={20} height={20} />
                </button>
                <button className="p-2.5 hover:bg-primary/10 rounded-full transition-all text-muted-foreground hover:text-primary">
                  <span className="font-bold text-sm">Aa</span>
                </button>
              </div>
              <Button
                onClick={handlePost}
                disabled={!postText.trim() || isPosting}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 rounded-full h-10 shadow-lg shadow-primary/20"
              >
                {isPosting ? 'Posting...' : 'Post'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="space-y-0 max-w-2xl">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            id={post.id}
            username={post.username}
            avatar={post.avatar}
            timestamp={post.timestamp}
            content={post.content}
            liked={post.liked}
            likes={post.likes}
            commentCount={post.commentCount}
            comments={post.comments}
            isLocked={post.isLocked}
            price={post.price}
            onLike={() => handleLike(post.id, post.username, post.avatar)}
            onComment={() => setCommentingPostId(post.id)}
            onShare={() => setShareModalOpen(true)}
            onTip={() => openTipModal(post.username, post.avatar)}
            onUnlock={() => openUnlockModal(post.id, post.price || "0", post.username, post.avatar)}
            isCommentingOpen={commentingPostId === post.id}
            setIsCommentingOpen={(open) => setCommentingPostId(open ? post.id : null)}
            commentText={commentText}
            setCommentText={setCommentText}
            onSubmitComment={() => handleComment(post.id)}
          />
        ))}
      </div>

      {/* Share Modal */}
      <Dialog open={shareModalOpen} onOpenChange={setShareModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Share this post</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <button
              onClick={handleShare}
              className="w-full flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-secondary/20 transition-colors"
            >
              <Copy className="w-5 h-5 text-primary" />
              <div className="text-left">
                <p className="font-medium text-foreground">Copy link</p>
                <p className="text-sm text-muted-foreground">Copy post link to clipboard</p>
              </div>
            </button>
            <button className="w-full flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-secondary/20 transition-colors">
              <MessageCircle className="w-5 h-5 text-primary" />
              <div className="text-left">
                <p className="font-medium text-foreground">Share to Messages</p>
                <p className="text-sm text-muted-foreground">Send to a direct message</p>
              </div>
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        type={paymentType}
        amount={paymentAmount}
        recipientName={paymentRecipient.name}
        recipientAvatar={paymentRecipient.avatar}
        onConfirm={handlePaymentConfirm}
      />
    </div>
  );
}
