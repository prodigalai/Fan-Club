'use client';

import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { CreditCard, Plus, Trash2 } from 'lucide-react';

export default function CardsPage() {
  const cards = [
    {
      id: 1,
      type: 'Visa',
      lastFour: '4242',
      expiryMonth: 12,
      expiryYear: 2025,
      cardholderName: 'John Doe',
      isDefault: true,
    },
    {
      id: 2,
      type: 'Mastercard',
      lastFour: '5555',
      expiryMonth: 6,
      expiryYear: 2026,
      cardholderName: 'John Doe',
      isDefault: false,
    },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 ml-72 overflow-y-auto custom-scrollbar">
        <div className="max-w-3xl mx-auto px-10 py-12">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-black tracking-tighter mb-2">Your Cards</h1>
              <p className="text-muted-foreground font-medium">Manage your secure payment methods.</p>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-black h-14 px-8 rounded-2xl shadow-xl shadow-primary/20 flex items-center gap-3 active:scale-95 transition-all">
              <Plus className="w-6 h-6 stroke-[3]" />
              ADD CARD
            </Button>
          </div>

          {cards.length > 0 ? (
            <div className="space-y-6">
              {cards.map((card) => (
                <div key={card.id} className="group bg-card/30 border border-border/40 rounded-[2.5rem] p-8 hover:border-primary/40 hover:bg-secondary/20 transition-all duration-300 shadow-lg shadow-black/5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-8 flex-1">
                      <div className="w-20 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-xl shadow-primary/20 transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                        <CreditCard className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-black text-xl tracking-tight text-foreground">{card.type}</h3>
                          {card.isDefault && (
                            <span className="px-3 py-1 bg-primary/20 backdrop-blur-md rounded-full text-[0.6rem] font-black text-primary uppercase tracking-widest border border-primary/20">
                              DEFAULT
                            </span>
                          )}
                        </div>
                        <p className="text-xl font-black text-muted-foreground tracking-[0.2em] mb-2">•••• •••• •••• {card.lastFour}</p>
                        <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                          {card.cardholderName} <span className="mx-2 opacity-30">|</span> EXPIRES {card.expiryMonth}/{card.expiryYear}
                        </p>
                      </div>
                    </div>
                    <button className="p-4 hover:bg-red-500/10 rounded-2xl transition-all group/trash">
                      <Trash2 className="w-6 h-6 text-muted-foreground group-hover/trash:text-red-500 transition-colors" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-card/10 rounded-[3rem] border border-dashed border-border/30">
              <div className="w-24 h-24 rounded-full bg-secondary/30 flex items-center justify-center mx-auto mb-8">
                <CreditCard className="w-10 h-10 text-muted-foreground/50" />
              </div>
              <h2 className="text-2xl font-black text-foreground mb-3 tracking-tight">No cards added yet</h2>
              <p className="text-muted-foreground font-medium mb-10 max-w-sm mx-auto">Add a payment card to subscribe to your favorite creators and send tips.</p>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-black h-16 px-12 rounded-[2rem] shadow-2xl shadow-primary/20 active:scale-95 transition-all outline-none">
                ADD YOUR FIRST CARD
              </Button>
            </div>
          )}

          {/* Info Section */}
          <div className="mt-16 bg-secondary/10 border border-border/30 rounded-[2.5rem] p-10">
            <h2 className="text-[0.7rem] font-black text-primary uppercase tracking-[0.2em] mb-6">SECURE PAYMENTS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Your payment information is encrypted and secure with banking-level TLS.',
                'We support Visa, Mastercard, American Express and major debit cards.',
                'You can update or remove cards anytime from your secure vault.',
                'Recurring payments can be managed through subscription settings.'
              ].map((info, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground font-medium text-sm leading-relaxed">{info}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
