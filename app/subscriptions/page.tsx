'use client';

import Image from 'next/image';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';

const subscriptions = [
  {
    id: 1,
    name: 'Alex Chen',
    handle: '@alexchen',
    avatar: '/creator-1.jpg',
    category: 'Photography',
    status: 'Active',
    renewDate: '2026-02-15',
    price: '$9.99/month',
  },
  {
    id: 2,
    name: 'Jordan Lee',
    handle: '@jordanlee',
    avatar: '/creator-2.jpg',
    category: 'Music',
    status: 'Active',
    renewDate: '2026-02-10',
    price: '$4.99/month',
  },
  {
    id: 3,
    name: 'Maya Patel',
    handle: '@mayapatel',
    avatar: '/creator-3.jpg',
    category: 'Gaming',
    status: 'Expiring Soon',
    renewDate: '2026-01-25',
    price: '$7.99/month',
  },
  {
    id: 4,
    name: 'Sam Torres',
    handle: '@samtorres',
    avatar: '/creator-4.jpg',
    category: 'Fitness',
    status: 'Active',
    renewDate: '2026-03-05',
    price: '$12.99/month',
  },
  {
    id: 5,
    name: 'Creative Creator',
    handle: '@creativeone',
    avatar: '/creator-1.jpg',
    category: 'Art & Design',
    status: 'Active',
    renewDate: '2026-02-20',
    price: '$6.99/month',
  },
];

export default function SubscriptionsPage() {
  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />
      <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
        <div className="max-w-4xl mx-auto px-8 py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-black tracking-tighter mb-2">Subscriptions</h1>
            <p className="text-muted-foreground font-medium text-lg">Manage your active creator connections and memberships.</p>
          </div>

          <div className="space-y-6">
            {subscriptions.map((subscription) => (
              <div
                key={subscription.id}
                className="group flex items-center justify-between p-6 rounded-[2rem] border border-border/40 bg-card/30 hover:border-primary/40 hover:bg-secondary/20 transition-all duration-300 shadow-lg shadow-black/10"
              >
                <div className="flex items-center gap-6">
                  <div className="relative h-20 w-20 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-primary/10">
                    <Image
                      src={subscription.avatar || "/placeholder-user.jpg"}
                      alt={subscription.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-black text-xl tracking-tight group-hover:text-primary transition-colors">{subscription.name}</h3>
                    <p className="text-primary font-bold text-sm tracking-wide mt-0.5">{subscription.handle}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="px-3 py-1 bg-secondary/50 rounded-full text-[0.65rem] font-black text-muted-foreground uppercase tracking-widest border border-border/30">
                        {subscription.category}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right flex flex-col items-end gap-3">
                  <div>
                    <p className="font-black text-2xl text-foreground tracking-tight">{subscription.price}</p>
                    <p className="text-[0.7rem] font-bold text-muted-foreground uppercase tracking-[0.15em] mt-1 text-right">
                      {subscription.status === 'Expiring Soon' ? (
                        <span className="text-red-500">Expiring {subscription.renewDate}</span>
                      ) : (
                        <>Renews {subscription.renewDate}</>
                      )}
                    </p>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-black px-8 py-5 rounded-2xl h-auto shadow-lg shadow-primary/20 active:scale-95 transition-all">
                    RENEW
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {subscriptions.length === 0 && (
            <div className="text-center py-24">
              <div className="w-20 h-20 rounded-full bg-secondary/30 flex items-center justify-center mx-auto mb-6">
                <Image src="https://api.iconify.design/lucide:users.svg?color=%238a9590" alt="users" width={32} height={32} />
              </div>
              <p className="text-foreground font-black text-xl mb-2">No active subscriptions</p>
              <p className="text-muted-foreground font-medium">Explore the home feed to find amazing creators to follow.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
