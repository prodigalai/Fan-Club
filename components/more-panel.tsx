'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  X,
  User,
  Bookmark,
  Settings,
  CreditCard,
  Building2,
  HelpCircle,
  Sun,
  Globe,
  LogOut,
  FileText,
  MessageSquare,
  Bell,
  Users,
  Moon,
  Lock,
} from 'lucide-react';

interface MorePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MorePanel({ isOpen, onClose }: MorePanelProps) {
  const router = useRouter();
  const [language, setLanguage] = useState('en');
  const [darkMode, setDarkMode] = useState(true);

  const handleLogout = () => {
    onClose();
    router.push('/login');
  };

  const handleNavigation = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={onClose}
        />
      )}

      {/* Slide-in Panel */}
      <div
        className={`fixed left-0 top-0 h-screen w-80 bg-background border-r border-border/40 shadow-[0_0_50px_rgba(0,0,0,0.5)] z-50 transform transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-y-auto custom-scrollbar ${isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        {/* Header */}
        <div className="p-8 border-b border-border/30 bg-card/20 relative">
          <button
            onClick={onClose}
            className="absolute right-6 top-6 p-2.5 hover:bg-secondary/50 rounded-2xl transition-all active:scale-90"
          >
            <X className="w-5 h-5 text-muted-foreground hover:text-foreground" />
          </button>

          {/* User Card */}
          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-5">
              <div className="relative group cursor-pointer">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-xl shadow-primary/20 rotate-3 group-hover:rotate-0 transition-all duration-300 overflow-hidden">
                  <div className="w-full h-full bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.2)_100%)] flex items-center justify-center">
                    <span className="text-2xl font-black text-primary-foreground italic">W</span>
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-4 border-background shadow-lg" />
              </div>
              <div className="flex-1">
                <h3 className="font-black text-xl text-foreground tracking-tighter leading-none mb-1">Work345235</h3>
                <p className="text-sm font-bold text-primary tracking-wide">@Work345235</p>
              </div>
            </div>

            <div className="flex gap-8 px-1">
              <div className="group cursor-pointer">
                <p className="font-black text-lg text-foreground leading-none group-hover:text-primary transition-colors">0</p>
                <p className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-widest mt-1">Likes</p>
              </div>
              <div className="group cursor-pointer">
                <p className="font-black text-lg text-foreground leading-none group-hover:text-primary transition-colors">0</p>
                <p className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-widest mt-1">Followers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="p-6 space-y-2">
          {/* Main Sections */}
          <div className="space-y-1 pb-6 border-b border-border/20">
            {[
              { icon: User, label: 'Profile', href: '/profile' },
              { icon: Bookmark, label: 'Subscriptions', href: '/subscriptions' },
              { icon: Globe, label: 'Media Collection', href: '/collections' },
              { icon: FileText, label: 'Lists', href: '/lists' },
              { icon: Bookmark, label: 'Bookmarks', href: '/bookmarks' },
              { icon: MessageSquare, label: 'Messages', href: '/messages' },
              { icon: Bell, label: 'Notifications', href: '/notifications' },
              { icon: Users, label: 'Referrals', href: '/referrals' }
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleNavigation(item.href)}
                className="w-full flex items-center gap-5 px-5 py-3.5 rounded-2xl text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-all group font-bold"
              >
                <item.icon className="w-5 h-5 group-hover:text-primary transition-colors" />
                <span className="text-[1.05rem] tracking-tight">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Account/Money Sections */}
          <div className="space-y-1 py-6 border-b border-border/20">
            {[
              { icon: CreditCard, label: 'Add Payment Method', href: '/cards' },
              { icon: Building2, label: 'Become A Model', href: '/become-creator' },
              { icon: HelpCircle, label: 'Contact Support', href: '/support' },
              { icon: HelpCircle, label: 'Help Center', href: '/support' }
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleNavigation(item.href)}
                className="w-full flex items-center gap-5 px-5 py-3.5 rounded-2xl text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-all group font-bold"
              >
                <item.icon className="w-5 h-5 group-hover:text-primary transition-colors" />
                <span className="text-[1.05rem] tracking-tight">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Legal */}
          <div className="space-y-1 py-6 border-b border-border/20">
            {[
              { icon: FileText, label: 'Terms', href: '/terms' },
              { icon: Lock, label: 'Privacy Policy', href: '/privacy' }
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleNavigation(item.href)}
                className="w-full flex items-center gap-5 px-5 py-3.5 rounded-2xl text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-all group font-bold"
              >
                <item.icon className="w-5 h-5 group-hover:text-primary transition-colors" />
                <span className="text-[1.05rem] tracking-tight">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Settings & Preferences */}
          <div className="space-y-1 py-6">
            <button
              onClick={() => handleNavigation('/settings')}
              className="w-full flex items-center gap-5 px-5 py-3.5 rounded-2xl text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-all group font-bold"
            >
              <Settings className="w-5 h-5 group-hover:text-primary transition-colors" />
              <span className="text-[1.05rem] tracking-tight">Settings</span>
            </button>

            <div className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-all group font-bold">
              <div className="flex items-center gap-5">
                <Globe className="w-5 h-5 group-hover:text-primary transition-colors" />
                <span className="text-[1.05rem] tracking-tight">Language</span>
              </div>
              <span className="text-xs font-black text-primary tracking-widest uppercase">EN</span>
            </div>

            <div className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-all group font-bold cursor-pointer">
              <div className="flex items-center gap-5">
                <Moon className="w-5 h-5 group-hover:text-primary transition-colors" />
                <span className="text-[1.05rem] tracking-tight">Light Mode</span>
              </div>
              <div className="w-10 h-5 bg-secondary rounded-full relative">
                <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full translate-x-5" />
              </div>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-5 px-5 py-4 mt-4 rounded-[1.5rem] text-red-500 bg-red-500/5 hover:bg-red-500/10 transition-all group font-black shadow-lg shadow-red-500/5"
          >
            <LogOut className="w-6 h-6 stroke-[3] group-hover:-translate-x-1 transition-transform" />
            <span className="text-[1.1rem] tracking-tight">Logout</span>
          </button>
        </nav>
      </div>
    </>
  );
}
