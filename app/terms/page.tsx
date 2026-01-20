'use client';

import { Sidebar } from '@/components/sidebar';
import { FileText, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function TermsPage() {
    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <Sidebar />
            <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
                <div className="max-w-4xl mx-auto px-10 py-12">
                    <div className="mb-12">
                        <h1 className="text-4xl font-black tracking-tighter mb-2">Terms of Service</h1>
                        <p className="text-muted-foreground font-medium text-lg">Last updated: January 20, 2026</p>
                    </div>

                    <div className="p-12 rounded-[3.5rem] bg-card/20 border border-border/30 shadow-2xl shadow-black/10 prose prose-invert prose-p:text-muted-foreground prose-headings:font-black prose-headings:tracking-tighter">
                        <div className="flex items-center gap-4 p-8 rounded-[2rem] bg-amber-500/10 border border-amber-500/30 mb-10">
                            <ShieldAlert className="w-8 h-8 text-amber-500 shrink-0" />
                            <p className="text-sm font-bold text-amber-500/90 m-0">Please read these terms carefully. By using Fansly, you agree to these conditions regarding content ownership and community guidelines.</p>
                        </div>

                        <section className="mb-12">
                            <h2 className="text-2xl mb-6">1. Acceptance of Terms</h2>
                            <p className="mb-4">By accessing or using the Fansly platform (the "Service"), you agree to be bound by these Terms of Service. If you do not agree to all of these terms, you may not use the Service.</p>
                            <div className="flex items-start gap-3 mb-4">
                                <CheckCircle2 className="w-5 h-5 text-primary mt-1 shrink-0" />
                                <p className="m-0">You must be at least 18 years of age to use this platform.</p>
                            </div>
                        </section>

                        <section className="mb-12">
                            <h2 className="text-2xl mb-6">2. Content Ownership</h2>
                            <p className="mb-4">Creators retain all ownership rights to the content they upload. However, by uploading content, you grant Fansly a limited license to host and display that content to your subscribers.</p>
                        </section>

                        <section className="mb-12">
                            <h2 className="text-2xl mb-6">3. Payment & Subscriptions</h2>
                            <p className="mb-4">All transactions are final. Fansly processes payments through secure third-party gateways. Creators receive 80% of their earnings, with Fansly retaining a 20% commission for platform maintenance.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl mb-6">4. Prohibited Content</h2>
                            <p className="mb-4">Follow our community guidelines. Illegal content, copyright infringement, and non-consensual imagery are strictly prohibited and will result in immediate termination of your account.</p>
                        </section>
                    </div>

                    <div className="mt-12 text-center p-8">
                        <p className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em] opacity-40">
                            &copy; 2026 FANSLY LEGAL DEPARTMENT
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
