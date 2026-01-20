'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import {
  Check,
  DollarSign,
  Users,
  BarChart3,
  Shield,
  TrendingUp,
  Zap,
  ArrowRight,
  Camera,
  Upload,
  CreditCard,
  Building2,
  CheckCircle2
} from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export default function BecomeCreatorPage() {
  const [step, setStep] = useState<'landing' | 'info' | 'identity' | 'payout' | 'success'>('landing');
  const { toast } = useToast();

  const handleNextStep = (next: typeof step) => {
    setStep(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (step === 'success') {
    return (
      <div className="flex h-screen bg-background text-foreground">
        <Sidebar />
        <main className="flex-1 ml-72 flex items-center justify-center p-10 bg-[radial-gradient(circle_at_top_right,_var(--primary-glow)_0%,_transparent_50%)]">
          <div className="max-w-xl w-full text-center animate-in zoom-in-95 duration-500">
            <div className="w-24 h-24 rounded-[2.5rem] bg-primary flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-primary/30 rotate-3">
              <CheckCircle2 className="w-12 h-12 text-primary-foreground stroke-[3]" />
            </div>
            <h1 className="text-5xl font-black tracking-tighter mb-4 text-foreground uppercase">You're In!</h1>
            <p className="text-xl text-muted-foreground font-medium mb-12">Your application has been submitted and is being reviewed by our team. Most accounts are approved within 2 hours.</p>
            <Button
              onClick={() => window.location.href = '/dashboard'}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xl py-8 rounded-[2rem] shadow-xl shadow-primary/20 active:scale-95 transition-all uppercase tracking-widest"
            >
              Back to Dashboard
            </Button>
          </div>
        </main>
      </div>
    );
  }

  if (step === 'info' || step === 'identity' || step === 'payout') {
    return (
      <div className="flex min-h-screen bg-background text-foreground">
        <Sidebar />
        <main className="flex-1 ml-72 p-10 flex flex-col items-center bg-[radial-gradient(circle_at_bottom_left,_var(--primary-glow)_0%,_transparent_40%)]">
          {/* Progress Header */}
          <div className="w-full max-w-4xl mb-16">
            <div className="flex justify-between items-center mb-6 px-2">
              <span className={`text-[0.65rem] font-black uppercase tracking-[0.3em] ${step === 'info' ? 'text-primary' : 'text-muted-foreground/40'}`}>01. Profile</span>
              <span className={`text-[0.65rem] font-black uppercase tracking-[0.3em] ${step === 'identity' ? 'text-primary' : 'text-muted-foreground/40'}`}>02. Identity</span>
              <span className={`text-[0.65rem] font-black uppercase tracking-[0.3em] ${step === 'payout' ? 'text-primary' : 'text-muted-foreground/40'}`}>03. Payout</span>
            </div>
            <div className="h-1.5 w-full bg-secondary/30 rounded-full overflow-hidden flex">
              <div className={`h-full bg-primary transition-all duration-700 shadow-[0_0_15px_rgba(18,130,76,0.6)] ${step === 'info' ? 'w-1/3' : step === 'identity' ? 'w-2/3' : 'w-full'
                }`} />
            </div>
          </div>

          <div className="w-full max-w-2xl bg-card/20 border border-border/30 rounded-[3.5rem] p-12 shadow-2xl backdrop-blur-md">
            {step === 'info' && (
              <div className="space-y-10 animate-in slide-in-from-right-10 duration-500">
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase">Creator Identity</h2>
                  <p className="text-muted-foreground font-medium">This is how your fans will see you.</p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-widest ml-1">Creator Handle</label>
                    <div className="relative group">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 text-primary font-black text-lg">@</span>
                      <input
                        type="text"
                        placeholder="your_handle"
                        className="w-full bg-secondary/30 border border-transparent focus:border-primary/30 rounded-2xl pl-12 pr-6 py-5 text-lg font-bold outline-none transition-all placeholder:text-muted-foreground/30 focus:bg-secondary/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-widest ml-1">Content Category</label>
                    <select className="w-full bg-secondary/30 border border-transparent focus:border-primary/30 rounded-2xl px-6 py-5 text-lg font-bold outline-none transition-all appearance-none cursor-pointer focus:bg-secondary/50">
                      <option className="bg-background">Photography</option>
                      <option className="bg-background">Lifestyle</option>
                      <option className="bg-background">Gaming</option>
                      <option className="bg-background">Fitness</option>
                      <option className="bg-background">Art & Design</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-widest ml-1">Professional Bio</label>
                    <textarea
                      placeholder="Tell your future fans what makes your content unique..."
                      className="w-full bg-secondary/30 border border-transparent focus:border-primary/30 rounded-3xl px-6 py-5 text-lg font-medium outline-none transition-all min-h-[150px] resize-none focus:bg-secondary/50"
                    />
                  </div>
                </div>

                <Button
                  onClick={() => handleNextStep('identity')}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black text-lg py-8 rounded-[2rem] shadow-xl shadow-primary/20 flex items-center justify-center gap-3 group active:scale-95 transition-all uppercase tracking-widest"
                >
                  Confirm & Continue
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            )}

            {step === 'identity' && (
              <div className="space-y-10 animate-in slide-in-from-right-10 duration-500">
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase">Verify Identity</h2>
                  <p className="text-muted-foreground font-medium">We require a valid ID to maintain platform safety.</p>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <div className="group p-10 rounded-[2.5rem] border-2 border-dashed border-border/40 bg-secondary/20 flex flex-col items-center justify-center text-center hover:border-primary/40 transition-all cursor-pointer">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                      <Camera className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <h4 className="text-lg font-black text-foreground mb-1 uppercase tracking-tight">Front of ID</h4>
                    <p className="text-sm text-muted-foreground font-medium">Passport, Driver's License or Government ID</p>
                  </div>

                  <div className="group p-10 rounded-[2.5rem] border-2 border-dashed border-border/40 bg-secondary/20 flex flex-col items-center justify-center text-center hover:border-primary/40 transition-all cursor-pointer">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                      <Upload className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <h4 className="text-lg font-black text-foreground mb-1 uppercase tracking-tight">Handheld Selfie</h4>
                    <p className="text-sm text-muted-foreground font-medium">Hold your ID and a paper with today's date</p>
                  </div>
                </div>

                <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-3xl flex gap-4">
                  <Shield className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
                  <p className="text-xs font-bold text-amber-500/90 leading-relaxed uppercase tracking-wider">Your documents are encrypted and only used for verification. They are never shared or made public.</p>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={() => setStep('info')}
                    variant="outline"
                    className="flex-1 bg-transparent border-border/50 text-foreground font-black text-lg py-8 rounded-[2rem] hover:bg-secondary/30 active:scale-95 transition-all uppercase tracking-widest"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => handleNextStep('payout')}
                    className="flex-[2] bg-primary hover:bg-primary/90 text-primary-foreground font-black text-lg py-8 rounded-[2rem] shadow-xl shadow-primary/20 flex items-center justify-center gap-3 group active:scale-95 transition-all uppercase tracking-widest"
                  >
                    Next Step
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            )}

            {step === 'payout' && (
              <div className="space-y-10 animate-in slide-in-from-right-10 duration-500">
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase">Payout Settings</h2>
                  <p className="text-muted-foreground font-medium">Where should we send your earnings?</p>
                </div>

                <div className="space-y-4">
                  <div className="group p-6 rounded-3xl border border-primary/40 bg-primary/5 flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                        <Building2 className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-black text-foreground uppercase tracking-tight">Bank Transfer</h4>
                        <p className="text-xs text-muted-foreground font-bold">Payouts every 24-48 hours</p>
                      </div>
                    </div>
                    <div className="w-6 h-6 rounded-full border-4 border-primary bg-primary" />
                  </div>

                  <div className="group p-6 rounded-3xl border border-border/40 bg-transparent flex items-center justify-between opacity-50 cursor-pointer hover:opacity-80 transition-opacity">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-secondary/50 flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div>
                        <h4 className="font-black text-foreground uppercase tracking-tight">PayPal</h4>
                        <p className="text-xs text-muted-foreground font-bold">Payouts weekly</p>
                      </div>
                    </div>
                    <div className="w-6 h-6 rounded-full border-4 border-secondary" />
                  </div>
                </div>

                <div className="space-y-6 pt-4">
                  <div className="space-y-3">
                    <label className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-widest ml-1">Sort Code / ABA</label>
                    <input
                      type="text"
                      placeholder="XXXXXX"
                      className="w-full bg-secondary/30 border border-transparent focus:border-primary/30 rounded-2xl px-6 py-5 text-lg font-black outline-none transition-all placeholder:text-muted-foreground/30 focus:bg-secondary/50"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-widest ml-1">Account Number</label>
                    <input
                      type="password"
                      placeholder="XXXXXXXXXXXX"
                      className="w-full bg-secondary/30 border border-transparent focus:border-primary/30 rounded-2xl px-6 py-5 text-lg font-black outline-none transition-all placeholder:text-muted-foreground/30 focus:bg-secondary/50"
                    />
                  </div>
                </div>

                <Button
                  onClick={() => handleNextStep('success')}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xl py-8 rounded-[2.5rem] shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 group active:scale-95 transition-all uppercase tracking-widest"
                >
                  <Zap className="w-6 h-6 fill-primary-foreground" />
                  Submit Application
                </Button>
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }

  const benefits = [
    {
      icon: DollarSign,
      title: 'Earn Money',
      description: 'Get paid directly by your fans through tips, subscriptions, and exclusive content',
    },
    {
      icon: Users,
      title: 'Build Community',
      description: 'Connect with your most loyal supporters and build meaningful relationships',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Track your growth with detailed insights and engagement metrics',
    },
    {
      icon: Shield,
      title: 'Content Protection',
      description: 'Protect your content with advanced security and copyright protection',
    },
    {
      icon: TrendingUp,
      title: 'Growth Tools',
      description: 'Access promotional tools to help grow your audience',
    },
    {
      icon: Zap,
      title: 'Priority Support',
      description: 'Get dedicated support from our creator success team',
    },
  ];

  const steps = [
    {
      number: 1,
      title: 'Create Your Profile',
      description: 'Set up your creator profile with your bio, avatar, and banner',
    },
    {
      number: 2,
      title: 'Verify Identity',
      description: 'Submit your government ID for a safe community experience',
    },
    {
      number: 3,
      title: 'Set Payouts',
      description: 'Connect your bank account to receive your daily earnings',
    },
    {
      number: 4,
      title: 'Start Earning',
      description: 'Upload your content and start earning from your fans',
    },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
        {/* Hero Section */}
        <div className="bg-gradient-to-b from-primary/20 via-primary/5 to-transparent pt-32 pb-24 border-b border-border/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 blur-[200px] rounded-full -mr-96 -mt-96 opacity-30 animate-pulse" />
          <div className="max-w-5xl mx-auto px-10 relative z-10">
            <h1 className="text-7xl font-black text-foreground mb-8 tracking-tighter leading-none uppercase">START EARNING<br /><span className="text-primary italic">THE TOP %</span>.</h1>
            <p className="text-2xl text-muted-foreground mb-12 max-w-2xl font-medium leading-relaxed">
              The industry's leading platform for creators to monetize their talent. Keep more of what you earn with our 85/15 split.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Button
                onClick={() => handleNextStep('info')}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xl font-black h-20 px-12 rounded-[2.5rem] shadow-[0_20px_50px_rgba(18,130,76,0.3)] active:scale-95 transition-all uppercase tracking-widest flex items-center gap-4 group"
              >
                APPLY TO BE A CREATOR
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Button>
              <div className="flex items-center gap-4 px-8 border border-border/40 rounded-[2.5rem] bg-card/20 backdrop-blur-md">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background overflow-hidden relative">
                      <Image src={`/creator-${i}.jpg`} alt="creator" fill className="object-cover" />
                    </div>
                  ))}
                </div>
                <span className="text-sm font-black whitespace-nowrap uppercase tracking-widest">JOIN 50K+ CREATORS</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-10 py-24">
          {/* Benefits Section */}
          <section className="mb-40">
            <h2 className="text-[0.7rem] font-black text-primary uppercase tracking-[0.4em] mb-16 flex items-center gap-6">
              <span className="h-px bg-primary/30 flex-1"></span>
              THE CREATOR ADVANTAGE
              <span className="h-px bg-primary/30 flex-1"></span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {benefits.map((benefit, idx) => {
                const Icon = benefit.icon;
                return (
                  <div key={idx} className="group bg-card/10 border border-border/20 rounded-[3rem] p-10 hover:border-primary/40 hover:bg-secondary/20 transition-all duration-500 shadow-xl shadow-black/5 hover:-translate-y-2">
                    <div className="w-20 h-20 rounded-[1.5rem] bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-inner">
                      <Icon className="w-10 h-10 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-black text-foreground mb-4 tracking-tighter uppercase">{benefit.title}</h3>
                    <p className="text-muted-foreground font-medium leading-relaxed text-[17px]">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Statistics Section */}
          <section className="mb-40">
            <div className="p-16 rounded-[4rem] bg-gradient-to-br from-secondary/30 to-card/50 border border-border/30 relative overflow-hidden group shadow-2xl">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
                <div className="text-center group-hover:translate-x-2 transition-transform duration-500">
                  <p className="text-6xl font-black text-primary mb-2 tracking-tighter">$12M+</p>
                  <p className="text-xs font-black text-muted-foreground uppercase tracking-[0.3em]">Paid Out This Month</p>
                </div>
                <div className="text-center transition-transform duration-500">
                  <p className="text-6xl font-black text-foreground mb-2 tracking-tighter">85/15</p>
                  <p className="text-xs font-black text-muted-foreground uppercase tracking-[0.3em]">Leading Revenue Split</p>
                </div>
                <div className="text-center group-hover:-translate-x-2 transition-transform duration-500">
                  <p className="text-6xl font-black text-foreground mb-2 tracking-tighter">4.2M</p>
                  <p className="text-xs font-black text-muted-foreground uppercase tracking-[0.3em]">Monthly Active Fans</p>
                </div>
              </div>
            </div>
          </section>

          {/* How It Works Section */}
          <section className="mb-40">
            <div className="flex flex-col md:flex-row gap-24 items-start">
              <div className="flex-1">
                <h2 className="text-[0.65rem] font-black text-primary uppercase tracking-[0.5em] mb-4">Workflow</h2>
                <h3 className="text-5xl font-black text-foreground mb-16 tracking-tighter uppercase">Simple steps to success</h3>
                <div className="space-y-16">
                  {steps.map((step) => (
                    <div key={step.number} className="flex gap-10 group">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-[1.5rem] bg-secondary/50 text-primary border border-border/20 flex items-center justify-center font-black text-2xl group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-500 shadow-inner group-hover:rotate-6">
                          {step.number}
                        </div>
                      </div>
                      <div className="flex-1 pt-2">
                        <h3 className="text-2xl font-black text-foreground mb-3 group-hover:text-primary transition-colors tracking-tight uppercase">{step.title}</h3>
                        <p className="text-muted-foreground font-medium leading-relaxed text-lg">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 sticky top-32">
                <div className="w-full aspect-square bg-gradient-to-br from-primary/10 to-transparent rounded-[4rem] p-16 border border-border/20 relative overflow-hidden group shadow-2xl flex items-center justify-center">
                  <div className="relative z-10 text-center">
                    <div className="w-32 h-32 rounded-[2rem] bg-primary/20 backdrop-blur-md flex items-center justify-center mx-auto mb-10 border border-primary/30 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700">
                      <TrendingUp className="w-16 h-16 text-primary" />
                    </div>
                    <h4 className="text-6xl font-black text-foreground mb-4 tracking-tighter">$250K+</h4>
                    <p className="text-sm font-black text-muted-foreground uppercase tracking-[0.3em] max-w-[180px] mx-auto leading-relaxed opacity-60">High-earning creator potential</p>
                  </div>
                  <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="mb-24">
            <div className="bg-primary p-20 rounded-[4rem] text-center relative overflow-hidden shadow-[0_40px_100px_rgba(18,130,76,0.3)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.2)_0%,_transparent_60%)]" />
              <div className="relative z-10">
                <h2 className="text-6xl font-black text-primary-foreground mb-8 tracking-tighter uppercase leading-none">Your future starts here</h2>
                <p className="text-primary-foreground/80 font-bold text-xl mb-12 max-w-2xl mx-auto">Join the 1% of creators who take control of their brand and earnings. Applications are free and take less than 5 minutes.</p>
                <Button
                  onClick={() => handleNextStep('info')}
                  className="bg-white text-primary hover:bg-white/90 text-2xl font-black h-24 px-16 rounded-[2.5rem] shadow-2xl active:scale-95 transition-all uppercase tracking-[0.1em]"
                >
                  APPLY NOW
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
