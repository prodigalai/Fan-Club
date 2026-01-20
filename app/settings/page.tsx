'use client';

import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { Mail, Lock, Bell, Eye, Trash2, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    likes: true,
    comments: true,
    messages: true,
    tips: true,
    newSubscribers: true,
  });

  const handleToggle = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
        <div className="max-w-3xl mx-auto px-10 py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-black tracking-tighter mb-2 text-foreground">Settings</h1>
            <p className="text-muted-foreground font-medium text-lg">Control your account preferences, privacy, and notifications.</p>
          </div>

          {/* Account Settings */}
          <section className="mb-10">
            <h2 className="text-[0.7rem] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4 ml-2">Account Settings</h2>
            <div className="space-y-4">
              <div className="bg-card/30 border border-border/40 rounded-[2rem] p-8 hover:bg-secondary/20 transition-all">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-black text-lg tracking-tight">Email Address</h3>
                    <p className="text-muted-foreground font-medium">work@example.com</p>
                  </div>
                  <Button variant="outline" className="border-border/50 bg-secondary/30 hover:bg-secondary/50 rounded-2xl h-11 px-6 font-bold">Change</Button>
                </div>
              </div>

              <div className="bg-card/30 border border-border/40 rounded-[2rem] p-8 hover:bg-secondary/20 transition-all">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Lock className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-black text-lg tracking-tight">Password</h3>
                    <p className="text-muted-foreground font-medium">••••••••</p>
                  </div>
                  <Button variant="outline" className="border-border/50 bg-secondary/30 hover:bg-secondary/50 rounded-2xl h-11 px-6 font-bold">Change</Button>
                </div>
              </div>
            </div>
          </section>

          {/* Privacy Settings */}
          <section className="mb-10">
            <h2 className="text-[0.7rem] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4 ml-2">Privacy & Accessibility</h2>
            <div className="bg-card/30 border border-border/40 rounded-[2.5rem] p-8 space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/50 flex items-center justify-center text-primary">
                    <Eye className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg tracking-tight">Private Account</h3>
                    <p className="text-muted-foreground font-medium text-sm">Only approved followers can see your content</p>
                  </div>
                </div>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-14 h-8 bg-secondary rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/50 flex items-center justify-center text-primary">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg tracking-tight">Allow Direct Messages</h3>
                    <p className="text-muted-foreground font-medium text-sm">Let anyone message you</p>
                  </div>
                </div>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-14 h-8 bg-secondary rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
                </div>
              </div>
            </div>
          </section>

          {/* Notification Settings */}
          <section className="mb-10">
            <h2 className="text-[0.7rem] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4 ml-2">Notification Preferences</h2>
            <div className="bg-card/30 border border-border/40 rounded-[2.5rem] p-8 space-y-8">
              {[
                { key: 'likes', label: 'Likes', desc: 'Get notified when someone likes your content' },
                { key: 'comments', label: 'Comments', desc: 'Get notified when someone comments' },
                { key: 'messages', label: 'Messages', desc: 'Get notified when you receive a message' },
                { key: 'tips', label: 'Tips', desc: 'Get notified when someone tips you' },
                { key: 'newSubscribers', label: 'New Subscribers', desc: 'Get notified when you get a new subscriber' }
              ].map((notif, index) => (
                <div key={notif.key} className="flex items-center justify-between">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-secondary/50 flex items-center justify-center text-primary">
                      <Bell className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-black text-lg tracking-tight">{notif.label}</h3>
                      <p className="text-muted-foreground font-medium text-sm">{notif.desc}</p>
                    </div>
                  </div>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications[notif.key as keyof typeof notifications]}
                      onChange={() => handleToggle(notif.key as keyof typeof notifications)}
                      className="sr-only peer"
                    />
                    <div className="w-14 h-8 bg-secondary rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Danger Zone */}
          <section className="mb-12">
            <h2 className="text-[0.7rem] font-black text-red-500/80 uppercase tracking-[0.2em] mb-4 ml-2">Danger Zone</h2>
            <div className="bg-red-500/5 border border-red-500/20 rounded-[2rem] p-8 hover:bg-red-500/10 transition-all">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-red-500/20 flex items-center justify-center text-red-500">
                  <Trash2 className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-black text-lg tracking-tight text-red-500">Delete Account</h3>
                  <p className="text-red-500/60 font-medium text-sm">Permanently delete your account and all data. This cannot be undone.</p>
                </div>
                <Button className="bg-red-500 hover:bg-red-600 text-white font-bold px-8 rounded-2xl h-11 border-none shadow-lg shadow-red-500/20 active:scale-95 transition-all">
                  DELETE
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
