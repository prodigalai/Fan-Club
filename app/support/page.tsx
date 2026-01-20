'use client';

import React from "react"

import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { ChevronDown, Mail, MessageSquare } from 'lucide-react';
import { useState } from 'react';

export default function SupportPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    message: '',
  });

  const faqs = [
    {
      question: 'How do I become a creator?',
      answer: 'Navigate to the "Become a Creator" section from the More menu and follow the onboarding process. You\'ll need to verify your identity and set up a payout method.',
    },
    {
      question: 'How do I withdraw my earnings?',
      answer: 'You can withdraw your earnings through the Wallet page. We offer multiple withdrawal methods including bank transfer, PayPal, and crypto. Payouts are processed weekly.',
    },
    {
      question: 'What content is not allowed?',
      answer: 'We do not allow illegal content, violence, hate speech, or content that violates third-party rights. Please review our Community Guidelines for the complete list.',
    },
    {
      question: 'How much does it cost to use the platform?',
      answer: 'It\'s completely free to create an account and browse content. Creators keep 80% of all earnings, with 20% going to platform fees.',
    },
    {
      question: 'Can I subscribe to multiple creators?',
      answer: 'Yes! You can subscribe to as many creators as you want. Each subscription is independent, and you can manage all your subscriptions from the Subscriptions page.',
    },
    {
      question: 'How do I report inappropriate content?',
      answer: 'Use the flag icon on any post or profile to report content. Our moderation team reviews all reports within 24 hours.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Support form submitted:', formData);
    setFormData({ email: '', subject: '', message: '' });
    alert('Thank you for contacting support. We will get back to you soon!');
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
        <div className="max-w-4xl mx-auto px-10 py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-black tracking-tighter mb-2">Help and Support</h1>
            <p className="text-muted-foreground font-medium text-lg">We're here to help you make the most of your creator experience.</p>
          </div>

          {/* Quick Links */}
          <section className="mb-20">
            <h2 className="text-[0.7rem] font-black text-primary uppercase tracking-[0.2em] mb-6">QUICK HELP</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a
                href="#faq"
                className="group bg-card/30 border border-border/40 rounded-[2.5rem] p-8 hover:border-primary/40 hover:bg-secondary/20 transition-all duration-300 shadow-lg shadow-black/5"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500">
                  <MessageSquare className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-xl font-black text-foreground mb-2 tracking-tight group-hover:text-primary transition-colors">Browse FAQs</h3>
                <p className="text-sm font-medium text-muted-foreground leading-relaxed">Find instant answers to common platform questions.</p>
              </a>
              <a
                href="#contact"
                className="group bg-card/30 border border-border/40 rounded-[2.5rem] p-8 hover:border-primary/40 hover:bg-secondary/20 transition-all duration-300 shadow-lg shadow-black/5"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500">
                  <Mail className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-xl font-black text-foreground mb-2 tracking-tight group-hover:text-primary transition-colors">Contact Support</h3>
                <p className="text-sm font-medium text-muted-foreground leading-relaxed">Get direct assistance from our expert support team.</p>
              </a>
            </div>
          </section>

          {/* FAQ Section */}
          <section id="faq" className="mb-20">
            <h2 className="text-[0.7rem] font-black text-primary uppercase tracking-[0.2em] mb-6">FREQUENTLY ASKED QUESTIONS</h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-card/20 border border-border/30 rounded-3xl overflow-hidden hover:border-primary/30 transition-all duration-300"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                    className="w-full px-8 py-6 flex items-center justify-between hover:bg-secondary/20 transition-all group"
                  >
                    <h3 className="font-black text-lg text-foreground text-left tracking-tight group-hover:text-primary transition-colors">{faq.question}</h3>
                    <div className={`p-2 rounded-full bg-secondary/30 transition-all ${expandedFaq === idx ? 'bg-primary/20 rotate-180' : ''}`}>
                      <ChevronDown className={`w-5 h-5 text-primary`} />
                    </div>
                  </button>
                  {expandedFaq === idx && (
                    <div className="px-8 pb-8 pt-2 bg-secondary/5">
                      <p className="text-muted-foreground font-medium leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Contact Support Form */}
          <section id="contact" className="mb-20">
            <div className="bg-card/20 border border-border/30 rounded-[3rem] p-10 md:p-14 shadow-xl shadow-black/5">
              <h2 className="text-3xl font-black text-foreground mb-4 tracking-tighter">DIRECT SUPPORT</h2>
              <p className="text-muted-foreground font-medium text-lg mb-10 leading-relaxed">
                Can't find what you're looking for? Reach out and our support team will get back to you within 24 hours.
              </p>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full h-14 px-6 bg-secondary/30 border border-border/40 rounded-2xl text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:bg-secondary/50 transition-all font-bold"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">Subject</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full h-14 px-6 bg-secondary/30 border border-border/40 rounded-2xl text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:bg-secondary/50 transition-all font-bold"
                      placeholder="How can we help?"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">Message</label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-6 py-5 bg-secondary/30 border border-border/40 rounded-[2rem] text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:bg-secondary/50 transition-all font-medium resize-none"
                    placeholder="Tell us everything about your inquiry..."
                  />
                </div>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 w-full h-16 rounded-[2rem] font-black text-xl shadow-xl shadow-primary/20 active:scale-95 transition-all">
                  SEND MESSAGE
                </Button>
              </form>
            </div>
          </section>

          {/* Additional Resources */}
          <section>
            <h2 className="text-[0.7rem] font-black text-primary uppercase tracking-[0.2em] mb-6">RESOURCES</h2>
            <div className="bg-card/30 border border-border/40 rounded-[2.5rem] p-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {[
                  { name: 'Community Guidelines', href: '#' },
                  { name: 'Terms of Service', href: '#' },
                  { name: 'Privacy Policy', href: '#' },
                  { name: 'Creator Resources', href: '#' },
                  { name: 'Official Blog', href: '#' },
                  { name: 'Press Kit', href: '#' }
                ].map((resource, i) => (
                  <a key={i} href={resource.href} className="text-foreground font-bold hover:text-primary transition-colors flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                    {resource.name}
                  </a>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
