'use client';

import { Sidebar } from '@/components/sidebar';
import { Users, Gift, TrendingUp, Copy, Check, Share2 } from 'lucide-react';
import { useState } from 'react';

export default function ReferralsPage() {
    const [copied, setCopied] = useState(false);
    const referralCode = "FANSLY-ASH-2026";

    const handleCopy = () => {
        navigator.clipboard.writeText(`https://fansly.com/signup?ref=${referralCode}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <Sidebar />
            <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
                <div className="max-w-4xl mx-auto px-10 py-12">
                    <div className="mb-12">
                        <h1 className="text-4xl font-black tracking-tighter mb-2">Referrals</h1>
                        <p className="text-muted-foreground font-medium text-lg">Invite your friends and earn premium rewards.</p>
                    </div>

                    <div className="grid gap-8">
                        {/* Hero Card */}
                        <div className="relative p-10 rounded-[3rem] bg-gradient-to-br from-primary to-primary/60 overflow-hidden shadow-2xl shadow-primary/20">
                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                                <div className="flex-1 text-center md:text-left">
                                    <h2 className="text-4xl font-black text-primary-foreground tracking-tight leading-none mb-4">Give $10, Get $10</h2>
                                    <p className="text-primary-foreground/80 font-bold text-lg max-w-sm mb-8">Share your love for Fansly. Both of you will receive credits towards your next subscription.</p>

                                    <div className="flex flex-col sm:flex-row items-stretch gap-4">
                                        <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 flex items-center justify-between group">
                                            <span className="text-white font-black tracking-widest uppercase">{referralCode}</span>
                                            <button
                                                onClick={handleCopy}
                                                className="text-white hover:text-primary-foreground transition-all ml-4"
                                            >
                                                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                            </button>
                                        </div>
                                        <button className="bg-white text-primary font-black px-8 py-4 rounded-2xl flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-xl shadow-black/10 active:scale-95">
                                            <Share2 className="w-5 h-5" />
                                            SHARE LINK
                                        </button>
                                    </div>
                                </div>
                                <div className="w-64 h-64 relative bg-white/10 backdrop-blur-3xl rounded-[2.5rem] flex items-center justify-center border border-white/20 shadow-inner rotate-3">
                                    <Gift className="w-32 h-32 text-primary-foreground opacity-90 drop-shadow-2xl" />
                                    {/* Floating decorations */}
                                    <div className="absolute -top-4 -right-4 w-12 h-12 bg-white/20 rounded-full blur-xl" />
                                    <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-primary-foreground/10 rounded-full blur-2xl" />
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { label: 'Total Referrals', value: '48', icon: Users, color: 'text-primary' },
                                { label: 'Pending Credits', value: '$120.00', icon: Gift, color: 'text-yellow-500' },
                                { label: 'Earnings Growth', value: '+12%', icon: TrendingUp, color: 'text-green-500' }
                            ].map((stat, i) => (
                                <div key={i} className="p-8 rounded-[2.5rem] bg-card/20 border border-border/30 hover:border-primary/40 transition-all shadow-lg shadow-black/5">
                                    <stat.icon className={`w-8 h-8 ${stat.color} mb-6`} />
                                    <p className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                                    <h4 className="text-3xl font-black text-foreground tracking-tighter leading-none">{stat.value}</h4>
                                </div>
                            ))}
                        </div>

                        {/* How it works */}
                        <div className="p-10 rounded-[3rem] bg-card/10 border border-border/20">
                            <h3 className="text-xl font-black text-foreground uppercase tracking-widest mb-10 text-center">How It Works</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                                {[
                                    { step: '01', title: 'Share Link', desc: 'Send your unique link to your community.' },
                                    { step: '02', title: 'They Sign Up', desc: 'Your friend joins and adds their first card.' },
                                    { step: '03', title: 'Both Earn', desc: 'Get rewarded instantly after their first sub.' }
                                ].map((item, i) => (
                                    <div key={i} className="flex flex-col items-center">
                                        <span className="text-4xl font-black text-primary/20 mb-4">{item.step}</span>
                                        <h5 className="text-lg font-black text-foreground mb-2">{item.title}</h5>
                                        <p className="text-muted-foreground font-medium text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
