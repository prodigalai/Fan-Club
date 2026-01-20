'use client';

import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { CreditCard, DollarSign, TrendingUp, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

const transactions = [
  {
    id: 1,
    type: 'earnings',
    description: 'Subscription from @alexchen',
    amount: '+$9.99',
    date: '2026-01-20',
    status: 'completed',
  },
  {
    id: 2,
    type: 'tip',
    description: 'Tip from @jordanlee',
    amount: '+$25.00',
    date: '2026-01-19',
    status: 'completed',
  },
  {
    id: 3,
    type: 'withdrawal',
    description: 'Withdrawal to bank account',
    amount: '-$500.00',
    date: '2026-01-18',
    status: 'completed',
  },
  {
    id: 4,
    type: 'subscription',
    description: 'Your subscription to @mayapatel',
    amount: '-$7.99',
    date: '2026-01-17',
    status: 'completed',
  },
  {
    id: 5,
    type: 'earnings',
    description: 'Subscription from @samtorres',
    amount: '+$12.99',
    date: '2026-01-16',
    status: 'completed',
  },
  {
    id: 6,
    type: 'tip',
    description: 'Tip from @creativeone',
    amount: '+$15.00',
    date: '2026-01-15',
    status: 'completed',
  },
];

export default function WalletPage() {
  const totalBalance = 1250.75;
  const monthlyEarnings = 456.23;
  const totalEarnings = 12450.0;

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />
      <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
        <div className="max-w-5xl mx-auto px-10 py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-black tracking-tighter mb-2">Wallet</h1>
            <p className="text-muted-foreground font-medium text-lg">Manage your funds, track earnings, and handle payouts.</p>
          </div>

          {/* Balance Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Total Balance */}
            <div className="group rounded-[2rem] border border-primary/20 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent p-8 shadow-xl shadow-primary/5 relative overflow-hidden transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <DollarSign className="w-24 h-24 text-primary" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-primary shadow-lg shadow-primary/20">
                    <DollarSign className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-[0.7rem] font-black text-primary uppercase tracking-[0.2em]">Total Balance</h3>
                </div>
                <p className="text-5xl font-black text-foreground tracking-tight">${totalBalance.toFixed(2)}</p>
                <div className="mt-8 flex gap-3">
                  <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-black rounded-2xl h-12 shadow-lg shadow-primary/20 active:scale-95 transition-all outline-none border-none">
                    ADD FUNDS
                  </Button>
                  <Button variant="outline" className="flex-1 border-white/10 bg-white/5 hover:bg-white/10 text-foreground font-black rounded-2xl h-12 active:scale-95 transition-all">
                    WITHDRAW
                  </Button>
                </div>
              </div>
            </div>

            {/* Monthly Earnings */}
            <div className="group rounded-[2rem] border border-border/40 bg-card/30 p-8 shadow-lg relative overflow-hidden transition-all duration-500 hover:border-primary/30">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-secondary/50">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-[0.7rem] font-black text-muted-foreground uppercase tracking-[0.2em]">This Month</h3>
                </div>
                <p className="text-5xl font-black text-foreground tracking-tight">${monthlyEarnings.toFixed(2)}</p>
                <p className="text-sm font-bold text-muted-foreground mt-4 flex items-center gap-2">
                  <span className="text-primary font-black">+12.5%</span> from last month
                </p>
              </div>
            </div>

            {/* Total Earnings */}
            <div className="group rounded-[2rem] border border-border/40 bg-card/30 p-8 shadow-lg relative overflow-hidden transition-all duration-500 hover:border-primary/30">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-secondary/50">
                    <CreditCard className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-[0.7rem] font-black text-muted-foreground uppercase tracking-[0.2em]">All Time</h3>
                </div>
                <p className="text-5xl font-black text-foreground tracking-tight">${(totalEarnings / 1000).toFixed(1)}K</p>
                <p className="text-sm font-bold text-muted-foreground mt-4">Total platform earnings</p>
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-card/20 rounded-[2.5rem] p-10 border border-border/30">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black tracking-tight">Recent Transactions</h2>
              <Button variant="ghost" className="text-primary font-black text-xs tracking-widest uppercase hover:bg-primary/10">
                View All
              </Button>
            </div>

            <div className="space-y-4">
              {transactions.map((transaction) => {
                const isPositive = transaction.amount.startsWith('+');
                return (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-5 rounded-2xl border border-border/30 bg-background/40 hover:bg-secondary/20 transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-5">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${isPositive ? 'bg-primary/20 text-primary' : 'bg-red-500/20 text-red-500'
                          }`}
                      >
                        {isPositive ? (
                          <ArrowDownLeft className="w-6 h-6" />
                        ) : (
                          <ArrowUpRight className="w-6 h-6" />
                        )}
                      </div>

                      <div>
                        <p className="font-black text-foreground group-hover:text-primary transition-colors">{transaction.description}</p>
                        <p className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-widest mt-1">{transaction.date}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p
                        className={`text-xl font-black tracking-tight ${isPositive ? 'text-primary' : 'text-red-500'
                          }`}
                      >
                        {transaction.amount}
                      </p>
                      <p className="text-[0.65rem] font-black text-muted-foreground uppercase tracking-widest mt-1">COMPLETED</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
