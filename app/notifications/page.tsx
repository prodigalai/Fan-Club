'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import { Sidebar } from '@/components/sidebar';
import { Heart, UserPlus, Gift, MessageCircle } from 'lucide-react';
import { useStore } from '@/lib/store';

const getIconForType = (type: string) => {
  switch (type) {
    case 'like':
      return Heart;
    case 'comment':
      return MessageCircle;
    case 'tip':
      return Gift;
    default:
      return UserPlus;
  }
};

export default function NotificationsPage() {
  const { notifications, markNotificationAsRead } = useStore();

  const displayNotifications = useMemo(() => {
    return [...notifications].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }, [notifications]);

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 ml-72 flex justify-center bg-background/50">
        <div className="w-full max-w-2xl border-x border-border/10 min-h-screen bg-background flex flex-col shadow-[0_0_100px_rgba(0,0,0,0.2)]">
          {/* Header */}
          <div className="sticky top-0 bg-background/95 backdrop-blur-xl z-30 pt-10 pb-4 border-b border-border/10">
            <div className="px-10 mb-8">
              <h1 className="text-4xl font-black tracking-tighter text-foreground mb-1">Notifications</h1>
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest opacity-50">Stay updated with your community</p>
            </div>

            {/* Filter Tabs */}
            <div className="flex px-8 gap-8 overflow-x-auto no-scrollbar">
              {['All', 'Likes', 'Comments', 'Tips', 'Mentions'].map((tab, i) => (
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

          {/* Notifications List */}
          <div className="flex-1 p-8 space-y-4">
            {displayNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <div className="w-24 h-24 rounded-[2rem] bg-secondary/20 flex items-center justify-center mb-8 rotate-3 shadow-inner">
                  <Heart className="w-10 h-10 text-muted-foreground/30" />
                </div>
                <h3 className="text-2xl font-black text-foreground mb-3">Silent for now...</h3>
                <p className="text-muted-foreground font-medium max-w-xs text-lg">When fans engage with your masterpiece, you'll hear it here first.</p>
              </div>
            ) : (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-5 duration-500">
                {displayNotifications.map((notif) => {
                  const Icon = getIconForType(notif.type);
                  return (
                    <div
                      key={notif.id}
                      onClick={() => markNotificationAsRead(notif.id)}
                      className={`group px-8 py-6 rounded-[2.5rem] transition-all duration-500 cursor-pointer border ${!notif.read
                        ? 'bg-primary/10 border-primary/30 shadow-[0_10px_40px_rgba(18,130,76,0.1)] scale-[1.02]'
                        : 'bg-card/20 border-border/40 hover:border-primary/40 hover:bg-secondary/20'
                        }`}
                    >
                      <div className="flex gap-6 items-center">
                        <div className="relative shrink-0">
                          <div className="w-16 h-16 rounded-[1.5rem] overflow-hidden ring-4 ring-primary/10 group-hover:ring-primary/30 transition-all duration-500 rotate-2 group-hover:rotate-0">
                            <Image
                              src={notif.avatar || "/placeholder-user.jpg"}
                              alt={notif.username}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-2xl flex items-center justify-center border-4 border-background shadow-xl ${notif.type === 'like' ? 'bg-red-500' : 'bg-primary'
                            }`}>
                            <Icon className="w-3.5 h-3.5 text-white fill-white" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-foreground text-[1.05rem] leading-relaxed">
                            <span className="font-black hover:text-primary transition-colors cursor-pointer">{notif.username}</span>
                            <span className="font-medium text-foreground/80"> {notif.message}</span>
                          </p>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-[0.2em] opacity-50">{formatTime(notif.timestamp)}</span>
                            {!notif.read && (
                              <span className="px-2 py-0.5 bg-primary/20 text-[0.55rem] font-black text-primary rounded-md uppercase tracking-widest">New</span>
                            )}
                          </div>
                        </div>
                        {!notif.read && (
                          <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_15px_rgba(18,130,76,0.8)] shrink-0" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
