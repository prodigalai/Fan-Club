'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Lock, Play } from 'lucide-react';

const previewCreators = [
  {
    username: 'alex.photo',
    category: 'Photography',
    image: '/creator-1.jpg',
    banner: '/hero-background.jpg',
    type: 'Subscribe',
  },
  {
    username: 'fit.with.maya',
    category: 'Fitness',
    image: '/creator-4.jpg',
    banner: '/creator-4.jpg',
    type: 'Subscribe',
  },
  {
    username: 'jordanbeats',
    category: 'Music',
    image: '/creator-2.jpg',
    banner: '/creator-2.jpg',
    type: 'Free',
  },
  {
    username: 'gg.maya',
    category: 'Gaming',
    image: '/creator-3.jpg',
    banner: '/creator-3.jpg',
    type: 'Subscribe',
  },
];

const freePreviewMedia = [
  { kind: 'image' as const, src: '/creator-1.jpg', label: 'Free photo preview' },
  { kind: 'image' as const, src: '/creator-3.jpg', label: 'Free photo preview' },
  { kind: 'video' as const, src: '/creator-2.jpg', label: 'Free video preview' }, // thumbnail image
  { kind: 'video' as const, src: '/hero-background.jpg', label: 'Free video preview' }, // thumbnail image
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation Bar - minimal, auth focused */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground font-black text-lg italic shadow-lg shadow-primary/25">
              f
            </div>
            <span className="hidden text-2xl font-black tracking-tighter sm:inline">fansly</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/login">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
              >
                Log in
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Sign up
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* HERO: content-first locked preview */}
        <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-background via-background to-background py-16 sm:py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8">
            {/* Hero text */}
            <div className="max-w-xl space-y-6">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Private posts, videos, and messages — members only
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground">
                Most content is private and only visible after you log in. Subscribe to unlock posts and support creators directly.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/signup">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Create account to view full content
                  </Button>
                </Link>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Members-only feed. Nothing is fully visible without login.
                </p>
              </div>
            </div>

            {/* Blurred dashboard-style preview */}
            <div className="relative w-full max-w-2xl rounded-3xl border border-border/80 bg-secondary/40 p-3 shadow-2xl shadow-black/60 overflow-hidden">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-background/60 via-transparent to-background/40 pointer-events-none" />
              <div className="flex gap-3">
                {/* Fake sidebar */}
                <div className="hidden w-32 shrink-0 rounded-2xl bg-sidebar/80 border border-border/60 p-3 space-y-3 sm:block">
                  <div className="h-8 w-20 rounded-xl bg-muted/70" />
                  <div className="h-2 w-16 rounded-full bg-muted/60" />
                  <div className="h-2 w-14 rounded-full bg-muted/40" />
                  <div className="h-2 w-24 rounded-full bg-muted/40" />
                  <div className="h-2 w-18 rounded-full bg-muted/40" />
                  <div className="h-2 w-16 rounded-full bg-muted/40" />
                  <div className="h-2 w-12 rounded-full bg-muted/40" />
                </div>

                {/* Fake feed + suggestions */}
                <div className="flex-1 grid grid-cols-3 gap-3">
                  {/* Feed column */}
                  <div className="col-span-2 max-h-[320px] overflow-hidden">
                    <div className="space-y-2.5 pr-1">
                      {/* Post 1: text post (members only) */}
                      <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-3">
                        <div className="mb-2 flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full bg-muted/70" />
                          <div className="space-y-1">
                            <div className="h-2 w-24 rounded-full bg-muted/60" />
                            <div className="h-2 w-10 rounded-full bg-muted/40" />
                          </div>
                          <div className="ml-auto rounded-full border border-border/60 bg-black/30 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                            Members only
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="h-2 w-[92%] rounded-full bg-muted/50" />
                          <div className="h-2 w-[78%] rounded-full bg-muted/40" />
                          <div className="h-2 w-[60%] rounded-full bg-muted/30" />
                        </div>
                        <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
                          <Lock className="h-3 w-3" />
                          <span>Log in to read the full post.</span>
                        </div>
                      </div>

                      {/* Post 2: blurred video post */}
                      <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-3">
                        <div className="mb-2 flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full bg-muted/70" />
                          <div className="space-y-1">
                            <div className="h-2 w-20 rounded-full bg-muted/60" />
                            <div className="h-2 w-12 rounded-full bg-muted/40" />
                          </div>
                          <div className="ml-auto rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                            Subscribe to unlock
                          </div>
                        </div>
                        <div className="relative h-32 overflow-hidden rounded-xl bg-muted/40">
                          <div className="absolute inset-0 bg-gradient-to-tr from-background/60 to-transparent" />
                          <div className="absolute inset-0 blur-md saturate-150 bg-[url('/creator-3.jpg')] bg-cover bg-center opacity-70" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 border border-white/10 backdrop-blur">
                              <Play className="h-5 w-5 fill-white text-white" />
                            </span>
                          </div>
                          <div className="absolute bottom-3 left-3 flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
                              <Lock className="h-3 w-3" />
                              Locked video
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Post 3: short caption (cut off) */}
                      <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-3">
                        <div className="mb-2 flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full bg-muted/70" />
                          <div className="space-y-1">
                            <div className="h-2 w-16 rounded-full bg-muted/60" />
                            <div className="h-2 w-10 rounded-full bg-muted/40" />
                          </div>
                        </div>
                        <div className="h-2 w-[55%] rounded-full bg-muted/40" />
                        <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
                          <Lock className="h-3 w-3" />
                          <span>Locked post</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Suggestions column */}
                  <div className="space-y-3">
                    <div className="h-3 w-20 rounded-full bg-muted/60" />
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 rounded-xl border border-border/60 bg-card/80 p-2"
                      >
                        <div className="h-7 w-7 rounded-full bg-muted/70" />
                        <div className="flex-1 space-y-1">
                          <div className="h-2 w-16 rounded-full bg-muted/60" />
                          <div className="h-2 w-10 rounded-full bg-muted/40" />
                        </div>
                        <div className="h-5 w-10 rounded-full bg-primary/70" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Global lock overlay */}
              <div className="pointer-events-none absolute inset-0 flex items-end justify-between rounded-3xl border border-primary/40 bg-gradient-to-t from-background/80 via-background/20 to-transparent px-5 pb-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                  <Lock className="h-4 w-4 text-primary" />
                  <span>Locked feed — log in to view full content.</span>
                </div>
                <Link href="/login" className="pointer-events-auto">
                  <Button
                    size="sm"
                    className="h-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-xs sm:text-sm"
                  >
                    Log in
                  </Button>
                </Link>
              </div>

              {/* Scroll fade to imply more content below */}
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 rounded-b-3xl bg-gradient-to-t from-background via-background/40 to-transparent" />
            </div>
          </div>
        </section>

        {/* Free previews (unblurred) */}
        <section className="border-b border-border/60 bg-background py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold">Free previews</h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  A few posts are visible for free. Sign up to unlock everything.
                </p>
              </div>
              <Link href="/signup" className="hidden sm:inline-flex">
                <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Unlock full feed
                </Button>
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {freePreviewMedia.map((m, idx) => (
                <Link
                  key={`${m.kind}-${idx}`}
                  href="/signup"
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card/70 shadow-lg shadow-black/40"
                >
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={m.src}
                      alt={m.label}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
                    {m.kind === 'video' ? (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/60 border border-white/10 backdrop-blur">
                          <Play className="h-6 w-6 fill-white text-white" />
                        </span>
                      </div>
                    ) : null}
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <span className="rounded-full bg-emerald-900/50 text-emerald-100 border border-emerald-700/50 px-2 py-0.5 text-[10px] font-semibold">
                        Free
                      </span>
                      <span className="text-[11px] text-white/90">{m.kind === 'video' ? 'Video preview' : 'Photo preview'}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Creator grid preview */}
        <section className="border-b border-border/60 bg-background py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold">Preview creators</h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Creators control who can see their content. Most profiles are private until you sign up.
                </p>
              </div>
              <Link href="/signup" className="hidden sm:inline-flex">
                <Button size="sm" variant="outline" className="border-border bg-transparent text-foreground">
                  Sign up to explore
                </Button>
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {previewCreators.map((creator) => {
                const isFree = creator.type === 'Free';
                return (
                <Link
                  key={creator.username}
                  href="/signup"
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card/80 shadow-lg shadow-black/40 transition-transform hover:-translate-y-1 hover:border-primary/60"
                >
                  <div className="relative h-32 w-full overflow-hidden rounded-2xl">
                    <Image
                      src={creator.banner || '/placeholder.jpg'}
                      alt={creator.username}
                      fill
                      className={`object-cover scale-105 brightness-75 transition-all ${
                        isFree ? 'blur-0 group-hover:blur-[1px]' : 'blur-sm group-hover:blur-md'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />

                    {/* Video-style overlay with play icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      {isFree ? (
                        <div className="flex items-center gap-2 rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                          <span>Free preview</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 rounded-full bg-black/70 px-3 py-1 text-[11px] font-medium text-white">
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/90">
                            <Play className="h-3 w-3 fill-primary-foreground text-primary-foreground" />
                          </span>
                          <span>Video &amp; photo posts locked</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 px-3 pb-3 pt-2">
                    <div className="relative h-9 w-9 overflow-hidden rounded-full border border-border">
                      <Image
                        src={creator.image || '/placeholder-user.jpg'}
                        alt={creator.username}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold truncate">@{creator.username}</p>
                          <p className="text-xs text-muted-foreground truncate">{creator.category}</p>
                        </div>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            creator.type === 'Free'
                              ? 'bg-emerald-900/60 text-emerald-100 border border-emerald-700/70'
                              : 'bg-primary/15 text-primary border border-primary/40'
                          }`}
                        >
                          {creator.type}
                        </span>
                      </div>
                      <p className="mt-2 text-[11px] text-muted-foreground">
                        {isFree ? 'Some posts are free to preview. Sign up to unlock full access.' : 'Sign up to see full posts, stories, and DMs.'}
                      </p>
                    </div>
                  </div>
                </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Minimal footer */}
      <footer className="border-t border-border/70 bg-background/95 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 text-[11px] text-muted-foreground sm:px-6 lg:px-8 sm:text-xs">
          <p className="truncate">&copy; 2026 Creator Platform.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms
            </Link>
            <Link href="/support" className="hover:text-foreground transition-colors">
              Support
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
