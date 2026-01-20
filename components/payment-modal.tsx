'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Check, CreditCard, Lock, Zap } from 'lucide-react';
import Image from 'next/image';

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    type: 'tip' | 'unlock';
    amount: number;
    recipientName: string;
    recipientAvatar: string;
    onConfirm: () => void;
}

export function PaymentModal({
    isOpen,
    onClose,
    type,
    amount,
    recipientName,
    recipientAvatar,
    onConfirm,
}: PaymentModalProps) {
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handlePayment = async () => {
        setIsProcessing(true);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsProcessing(false);
        setIsSuccess(true);
        setTimeout(() => {
            onConfirm();
            setIsSuccess(false);
            onClose();
        }, 1000);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md bg-background border-border/50 rounded-[2.5rem] p-0 overflow-hidden shadow-2xl">
                <div className="relative h-32 bg-gradient-to-br from-primary/20 via-background to-background">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full border-4 border-background bg-card shadow-xl overflow-hidden relative">
                            <Image src={recipientAvatar} alt={recipientName} fill className="object-cover" />
                        </div>
                    </div>
                </div>

                <div className="px-8 pb-8 text-center -mt-6 relative z-10">
                    <h2 className="text-2xl font-black text-foreground tracking-tight mb-1">{recipientName}</h2>
                    <p className="text-primary font-bold text-sm uppercase tracking-widest mb-8">
                        {type === 'tip' ? 'Send Tip' : 'Unlock Content'}
                    </p>

                    <div className="bg-card/50 border border-border/50 rounded-3xl p-6 mb-8">
                        <p className="text-muted-foreground font-bold text-xs uppercase tracking-[0.2em] mb-2">Total Amount</p>
                        <p className="text-5xl font-black text-foreground tracking-tighter">${amount.toFixed(2)}</p>
                    </div>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-4 p-4 rounded-2xl border border-primary/30 bg-primary/5 cursor-pointer">
                            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                                <CreditCard className="w-5 h-5 text-primary-foreground" />
                            </div>
                            <div className="flex-1 text-left">
                                <p className="font-black text-foreground text-sm">Visa ending in 4242</p>
                                <p className="text-xs text-muted-foreground font-bold">Default Method</p>
                            </div>
                            <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                                <Check className="w-3 h-3 text-white" />
                            </div>
                        </div>

                        <button className="w-full text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider">
                            Change Payment Method
                        </button>
                    </div>

                    <Button
                        onClick={handlePayment}
                        disabled={isProcessing || isSuccess}
                        className={`w-full h-16 rounded-[2rem] font-black text-xl shadow-xl transition-all active:scale-95 ${isSuccess ? 'bg-green-500 hover:bg-green-600' : 'bg-primary hover:bg-primary/90'
                            }`}
                    >
                        {isProcessing ? (
                            <span className="flex items-center gap-2">
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                PROCESSING...
                            </span>
                        ) : isSuccess ? (
                            <span className="flex items-center gap-2">
                                <Check className="w-6 h-6 stroke-[3]" />
                                PAID
                            </span>
                        ) : (
                            <span className="flex items-center gap-2">
                                {type === 'tip' ? <Zap className="w-5 h-5 fill-white" /> : <Lock className="w-5 h-5" />}
                                {type === 'tip' ? `SEND $${amount}` : 'UNLOCK NOW'}
                            </span>
                        )}
                    </Button>

                    <p className="mt-6 text-[10px] text-muted-foreground/40 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                        <Lock className="w-3 h-3" />
                        Secure 256-bit Encrypted Payment
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    );
}
