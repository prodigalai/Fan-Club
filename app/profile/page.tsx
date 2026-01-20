'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { PaymentModal } from '@/components/payment-modal';
import { Heart, MessageCircle, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const dummyPosts = [
  {
    id: 1,
    image: '/creator-1.jpg',
    likes: 1240,
    comments: 89,
    title: 'Beautiful sunset photography',
  },
  {
    id: 2,
    image: '/creator-2.jpg',
    likes: 2100,
    comments: 156,
    title: 'Studio session highlights',
  },
  {
    id: 3,
    image: '/creator-3.jpg',
    likes: 890,
    comments: 45,
    title: 'Behind the scenes',
  },
  {
    id: 4,
    image: '/creator-4.jpg',
    likes: 1560,
    comments: 120,
    title: 'Latest content drop',
  },
  {
    id: 5,
    image: '/creator-1.jpg',
    likes: 2340,
    comments: 200,
    title: 'Fan collaboration project',
  },
  {
    id: 6,
    image: '/creator-2.jpg',
    likes: 1670,
    comments: 95,
    title: 'Q&A session recap',
  },
];

export default function ProfilePage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('posts');
  const [isFollowing, setIsFollowing] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<{ name: string; price: number } | null>(null);

  const handleSubscribe = (name: string, price: string) => {
    setSelectedTier({ name, price: parseFloat(price) });
    setPaymentModalOpen(true);
  };

  const handlePaymentConfirm = () => {
    toast({
      title: 'Subscription Active!',
      description: `You are now subscribed to ${selectedTier?.name}.`,
    });
    setPaymentModalOpen(false);
  };

  const profileData = {
    username: 'CreativeVision',
    handle: '@creativevision',
    avatar: '/creator-1.jpg',
    bio: 'Professional creator | Photographer | Content Creator | Building amazing experiences',
    followers: '125K',
    following: '342',
    postsCount: 284,
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />
      <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
        {/* Profile Header */}
        <div className="relative border-b border-border/30 bg-card/20 pb-10">
          {/* Cover Image Placeholder */}
          <div className="h-64 w-full bg-gradient-to-br from-primary/20 via-secondary/40 to-background relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://api.iconify.design/lucide:camera.svg?color=%2312824c')] opacity-5 bg-center bg-no-repeat scale-150" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>

          <div className="max-w-5xl mx-auto px-10 -mt-20 relative z-10">
            <div className="flex flex-col md:flex-row gap-8 items-end">
              <div className="relative h-40 w-40 rounded-[2.5rem] overflow-hidden flex-shrink-0 border-[6px] border-background shadow-2xl ring-4 ring-primary/10">
                <Image
                  src={profileData.avatar || "/placeholder-user.jpg"}
                  alt={profileData.username}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 pb-2">
                <div className="flex flex-wrap items-center gap-5 mb-4">
                  <div>
                    <h1 className="text-4xl font-black tracking-tighter text-foreground">{profileData.username}</h1>
                    <p className="text-primary font-bold tracking-wide mt-1 uppercase text-xs">{profileData.handle}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 rounded-2xl h-11 shadow-lg shadow-primary/20">
                      Edit Profile
                    </Button>
                    <Button variant="outline" className="border-border/50 bg-secondary/30 hover:bg-secondary/50 rounded-2xl h-11 w-11 p-0">
                      <Share2 className="w-5 h-5 text-muted-foreground" />
                    </Button>
                  </div>
                </div>

                <p className="text-foreground/90 font-medium leading-relaxed max-w-2xl mb-6 text-lg">{profileData.bio}</p>

                <div className="flex gap-10">
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-foreground tracking-tight">{profileData.followers}</span>
                    <span className="text-[0.7rem] font-black text-muted-foreground uppercase tracking-widest mt-0.5">Followers</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-foreground tracking-tight">{profileData.following}</span>
                    <span className="text-[0.7rem] font-black text-muted-foreground uppercase tracking-widest mt-0.5">Following</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-foreground tracking-tight">{profileData.postsCount}</span>
                    <span className="text-[0.7rem] font-black text-muted-foreground uppercase tracking-widest mt-0.5">Posts</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border/30 sticky top-0 z-20 bg-background/90 backdrop-blur-md">
          <div className="max-w-5xl mx-auto">
            <div className="flex gap-12 px-10">
              {['posts', 'media', 'about'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-6 font-black uppercase text-xs tracking-[0.2em] transition-all relative ${activeTab === tab
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                    }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full shadow-[0_-4px_12px_rgba(18,130,76,0.5)]" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-5xl mx-auto p-10 pb-32">
          {activeTab === 'posts' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Main Feed Column */}
              <div className="lg:col-span-2 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {dummyPosts.map((post) => (
                    <div
                      key={post.id}
                      className="group cursor-pointer rounded-[2.5rem] overflow-hidden border border-border/40 bg-card hover:border-primary/40 transition-all duration-300 shadow-lg shadow-black/10"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden">
                        <Image
                          src={post.image || "/placeholder-user.jpg"}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-10">
                          <div className="flex items-center gap-2.5 text-white font-black">
                            <Heart className="w-6 h-6 fill-white" />
                            <span className="text-lg">{post.likes}</span>
                          </div>
                          <div className="flex items-center gap-2.5 text-white font-black">
                            <MessageCircle className="w-6 h-6 fill-white" />
                            <span className="text-lg">{post.comments}</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-6 bg-secondary/10">
                        <p className="font-black text-foreground text-sm tracking-tight group-hover:text-primary transition-colors">{post.title.toUpperCase()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tiers Sidebar Column */}
              <div className="space-y-8">
                <h3 className="text-[0.65rem] font-black text-primary uppercase tracking-[0.4em] mb-4">Subscription Tiers</h3>
                {[
                  {
                    name: 'Bronze Access',
                    price: '9.99',
                    color: 'from-orange-400 to-orange-700',
                    features: ['Daily Photo Feed', 'DM Access', 'Bronze Badge']
                  },
                  {
                    name: 'Silver VIP',
                    price: '24.99',
                    color: 'from-gray-300 to-gray-500',
                    features: ['Bronze Features', 'Weekly Exclusive Video', 'Priority DMs', 'Silver Badge']
                  },
                  {
                    name: 'Gold Elite',
                    price: '49.99',
                    color: 'from-yellow-400 to-yellow-600',
                    features: ['All Silver Features', 'Personalized Video', 'Video Call Option', 'Gold Badge']
                  }
                ].map((tier, idx) => (
                  <div key={idx} className="bg-card/30 border border-border/40 rounded-[2.5rem] p-8 hover:border-primary/30 transition-all group relative overflow-hidden">
                    <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${tier.color} opacity-10 blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform`} />
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-6">
                        <h4 className="font-black text-foreground text-xl tracking-tighter uppercase">{tier.name}</h4>
                        <span className="text-primary font-black text-xl tracking-tighter">${tier.price}</span>
                      </div>
                      <ul className="space-y-3 mb-8">
                        {tier.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-2.5 text-xs font-bold text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                            {f.toUpperCase()}
                          </li>
                        ))}
                      </ul>
                      <Button
                        onClick={() => handleSubscribe(tier.name, tier.price)}
                        className="w-full bg-secondary/40 hover:bg-primary text-foreground hover:text-primary-foreground font-black rounded-2xl h-12 transition-all group-hover:shadow-lg group-hover:shadow-primary/20"
                      >
                        SUBSCRIBE
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'media' && (
            <div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {dummyPosts.map((post) => (
                  <div
                    key={post.id}
                    className="relative aspect-square rounded-2xl overflow-hidden border border-border/40 cursor-pointer group shadow-md"
                  >
                    <Image
                      src={post.image || "/placeholder-user.jpg"}
                      alt="Media"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500 brightness-75 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="max-w-3xl">
              <div className="space-y-8">
                <div className="rounded-[2rem] border border-border/40 bg-card/30 p-10 shadow-lg">
                  <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                    <span className="w-2 h-8 bg-primary rounded-full" />
                    BIO
                  </h3>
                  <p className="text-foreground/80 font-medium leading-relaxed text-lg">{profileData.bio}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="rounded-[2rem] border border-border/40 bg-card/30 p-10 shadow-lg">
                    <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                      <span className="w-2 h-8 bg-primary rounded-full" />
                      CONTACT
                    </h3>
                    <div className="space-y-4">
                      <div className="flex flex-col">
                        <span className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">Email</span>
                        <span className="text-foreground font-bold">contact@creator.com</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">Website</span>
                        <span className="text-primary font-black underline decoration-2 underline-offset-4">www.creator.com</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">Location</span>
                        <span className="text-foreground font-bold">Creative Hub, USA</span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[2rem] border border-border/40 bg-card/30 p-10 shadow-lg">
                    <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                      <span className="w-2 h-8 bg-primary rounded-full" />
                      SOCIALS
                    </h3>
                    <div className="space-y-4">
                      <div className="flex flex-col">
                        <span className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">Instagram</span>
                        <span className="text-foreground font-bold hover:text-primary cursor-pointer transition-colors">@creativevision</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">Twitter</span>
                        <span className="text-foreground font-bold hover:text-primary cursor-pointer transition-colors">@creative_vision</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">TikTok</span>
                        <span className="text-foreground font-bold hover:text-primary cursor-pointer transition-colors">@creativevision</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
