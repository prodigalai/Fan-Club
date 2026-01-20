'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import {
  Settings,
  Lock,
  HelpCircle,
  FileText,
  Moon,
  Globe,
  LogOut,
  ChevronRight,
} from 'lucide-react';

const settingsGroups = [
  {
    title: 'Account',
    items: [
      {
        icon: Settings,
        label: 'Account Settings',
        description: 'Manage your account information',
        action: 'navigate',
        href: '#',
      },
      {
        icon: Lock,
        label: 'Privacy & Security',
        description: 'Control your privacy settings',
        action: 'navigate',
        href: '#',
      },
    ],
  },
  {
    title: 'Preferences',
    items: [
      {
        icon: Moon,
        label: 'Dark Mode',
        description: 'Currently enabled',
        action: 'toggle',
      },
      {
        icon: Globe,
        label: 'Language',
        description: 'English',
        action: 'select',
      },
    ],
  },
  {
    title: 'Support & Legal',
    items: [
      {
        icon: HelpCircle,
        label: 'Help & Support',
        description: 'Get help with your account',
        action: 'navigate',
        href: '#',
      },
      {
        icon: FileText,
        label: 'Terms of Service',
        description: 'Read our terms',
        action: 'navigate',
        href: '#',
      },
      {
        icon: FileText,
        label: 'Privacy Policy',
        description: 'Read our privacy policy',
        action: 'navigate',
        href: '#',
      },
    ],
  },
];

export default function MorePage() {
  const router = useRouter();

  const handleLogout = () => {
    router.push('/login');
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />
      <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
        <div className="max-w-3xl mx-auto px-10 py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-black tracking-tighter mb-2">Settings & More</h1>
            <p className="text-muted-foreground font-medium text-lg">Manage your specific preferences and account details.</p>
          </div>

          <div className="space-y-12">
            {settingsGroups.map((group, groupIdx) => (
              <div key={groupIdx}>
                <h2 className="text-[0.7rem] font-black text-primary uppercase tracking-[0.2em] mb-5 ml-2">
                  {group.title}
                </h2>

                <div className="space-y-3">
                  {group.items.map((item, itemIdx) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={itemIdx}
                        href={(item as any).href || '#'}
                        className="flex items-center justify-between p-6 rounded-[2rem] border border-border/30 bg-card/20 hover:border-primary/40 hover:bg-secondary/20 transition-all duration-300 group shadow-lg shadow-black/5"
                      >
                        <div className="flex items-center gap-6">
                          <div className="w-12 h-12 rounded-2xl bg-secondary/50 flex items-center justify-center transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                            <Icon className="w-6 h-6 text-primary group-hover:text-inherit" />
                          </div>

                          <div>
                            <p className="font-black text-lg text-foreground tracking-tight group-hover:text-primary transition-colors">{item.label}</p>
                            <p className="text-sm font-medium text-muted-foreground">{item.description}</p>
                          </div>
                        </div>

                        <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-1" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Logout Section */}
            <div className="pt-8 border-t border-border/20">
              <Button
                onClick={handleLogout}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-black text-lg h-16 rounded-[2rem] shadow-xl shadow-red-500/20 active:scale-95 transition-all outline-none border-none"
              >
                <LogOut className="w-6 h-6 mr-3 stroke-[3]" />
                LOG OUT
              </Button>
            </div>

            {/* App Info */}
            <div className="rounded-[2.5rem] border border-border/20 bg-card/10 p-10 text-center">
              <p className="text-sm font-black text-foreground mb-1 tracking-widest uppercase">Fansly Platform</p>
              <p className="text-xs font-bold text-muted-foreground opacity-60">Version 1.0.0 (Premium Green)</p>
              <p className="text-[0.6rem] font-black text-muted-foreground uppercase tracking-[0.2em] mt-8 opacity-40">
                &copy; 2026 FANSLY. ALL RIGHTS RESERVED.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
