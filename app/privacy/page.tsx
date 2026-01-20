'use client';

import { Sidebar } from '@/components/sidebar';
import { Lock, Eye, ShieldCheck, Database } from 'lucide-react';

export default function PrivacyPage() {
    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <Sidebar />
            <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
                <div className="max-w-4xl mx-auto px-10 py-12">
                    <div className="mb-12">
                        <h1 className="text-4xl font-black tracking-tighter mb-2">Privacy Policy</h1>
                        <p className="text-muted-foreground font-medium text-lg">Your data is yours. We just keep it safe.</p>
                    </div>

                    <div className="grid gap-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                { title: 'End-to-End Encryption', desc: 'Your private messages and media are encrypted and only accessible by intended recipients.', icon: Lock },
                                { title: 'No Data Selling', desc: 'We never sell your personal information or browsing habits to third-party advertisers.', icon: Eye },
                                { title: 'Secure Payments', desc: 'Financial details are never stored on our servers; they are handled by PCI-compliant partners.', icon: ShieldCheck },
                                { title: 'Transparency', desc: 'You can request a full export of your personal data at any time from your account settings.', icon: Database }
                            ].map((item, i) => (
                                <div key={i} className="p-8 rounded-[2.5rem] bg-card/20 border border-border/30 hover:border-primary/40 transition-all shadow-xl shadow-black/5">
                                    <div className="w-14 h-14 rounded-22 bg-primary/10 flex items-center justify-center mb-6">
                                        <item.icon className="w-7 h-7 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-black text-foreground tracking-tight mb-2 uppercase">{item.title}</h3>
                                    <p className="text-muted-foreground font-medium text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>

                        <div className="p-12 rounded-[3.5rem] bg-card/10 border border-border/20 text-muted-foreground leading-relaxed">
                            <h2 className="text-2xl font-black text-foreground tracking-tighter mb-8">Detailed Information Disclosure</h2>
                            <p className="mb-6 font-medium">We collect information that you provide directly to us, such as when you create an account, update your profile, or communicate with other users. This may include your name, email address, payment information, and any content you post.</p>
                            <p className="mb-6 font-medium">We use this information to provide and maintain the Service, process transactions, and personalize your experience. We also use it to communicate with you about updates and security alerts.</p>
                            <p className="font-medium">Fansly is committed to protecting your privacy and ensuring a safe platform for creators and fans alike. If you have any questions, please contact our support team.</p>
                        </div>
                    </div>

                    <div className="mt-12 text-center p-8">
                        <p className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em] opacity-40">
                            &copy; 2026 FANSLY PRIVACY & SECURITY
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
