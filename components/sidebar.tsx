'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { MorePanel } from '@/components/more-panel';
import {
  Home,
  Bell,
  MessageCircle,
  Bookmark,
  Heart,
  Wallet,
  User,
  MoreHorizontal,
  LogOut,
} from 'lucide-react';

const menuItems = [
  { icon: Home, label: 'Home', href: '/dashboard', id: 'home' },
  { icon: Bell, label: 'Notifications', href: '/notifications', id: 'notifications' },
  { icon: MessageCircle, label: 'Messages', href: '/messages', id: 'messages' },
  { icon: Bookmark, label: 'Collections', href: '/collections', id: 'collections' },
  { icon: Heart, label: 'Subscriptions', href: '/subscriptions', id: 'subscriptions' },
  { icon: Wallet, label: 'Wallet', href: '/wallet', id: 'wallet' },
  { icon: User, label: 'Profile', href: '/profile', id: 'profile' },
  { icon: MoreHorizontal, label: 'More', onClick: 'toggleMore', id: 'more' },
];

import { CreatePostModal } from '@/components/create-post-modal';

export function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isNewPostModalOpen, setIsNewPostModalOpen] = useState(false);

  const handleLogout = () => {
    router.push('/login');
  };

  const handleNewPost = () => {
    setIsNewPostModalOpen(true);
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-sidebar border-r border-sidebar-border/30 p-8 flex flex-col z-20 shadow-2xl">
      {/* Logo */}
      <Link href="/dashboard" className="flex items-center gap-4 mb-12 group">
        <div className="w-12 h-12 bg-primary rounded-[1rem] flex items-center justify-center shadow-lg shadow-primary/20 rotate-3 group-hover:rotate-0 transition-transform duration-300">
          <span className="text-2xl font-black text-primary-foreground italic">f</span>
        </div>
        <span className="text-2xl font-black tracking-tighter text-sidebar-foreground hidden lg:block">fansly</span>
      </Link>

      {/* Menu Items */}
      <nav className="flex-1 space-y-1.5 overflow-hidden">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === (item as any).href;

          if (item.id === 'more') {
            return (
              <button
                key={item.id}
                onClick={() => setIsMoreOpen(true)}
                className="w-full flex items-center gap-5 px-5 py-4 rounded-2xl transition-all duration-200 text-muted-foreground hover:text-foreground hover:bg-secondary/50 group"
              >
                <Icon className={`w-6 h-6 transition-transform group-hover:scale-110`} />
                <span className="text-[1.05rem] font-bold hidden lg:block tracking-wide">{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.id}
              href={(item as any).href}
              className={`flex items-center gap-5 px-5 py-4 rounded-2xl transition-all duration-200 group ${isActive
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-[1.02]'
                : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
            >
              <Icon className={`w-6 h-6 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : ''}`} />
              <span className="text-[1.05rem] font-bold hidden lg:block tracking-wide">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="space-y-4 mt-auto">
        <Button
          onClick={handleNewPost}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black text-lg py-7 rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-95"
        >
          + NEW POST
        </Button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-4 px-5 py-4 rounded-2xl text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all group font-bold"
        >
          <LogOut className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          <span className="hidden lg:block">Logout</span>
        </button>
      </div>

      {/* Panels/Modals */}
      <MorePanel isOpen={isMoreOpen} onClose={() => setIsMoreOpen(false)} />
      <CreatePostModal isOpen={isNewPostModalOpen} onClose={() => setIsNewPostModalOpen(false)} />
    </aside>
  );
}
