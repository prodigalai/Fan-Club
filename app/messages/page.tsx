'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { MessageCircle, Send } from 'lucide-react';
import { useStore } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';

import { PaymentModal } from '@/components/payment-modal';
import { DollarSign } from 'lucide-react';

export default function MessagesPage() {
  const { chats, sendMessage, addNotification } = useStore();
  const { toast } = useToast();
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');
  const [isReplying, setIsReplying] = useState(false);

  // Payment Modal State
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(0);

  useEffect(() => {
    if (chats.length > 0 && !selectedChatId) {
      setSelectedChatId(chats[0].id);
    }
  }, [chats, selectedChatId]);

  const selectedChat = selectedChatId ? chats.find((c) => c.id === selectedChatId) : null;

  const handleSendMessage = async () => {
    if (!messageText.trim() || !selectedChatId) return;

    setIsReplying(true);
    sendMessage(selectedChatId, messageText);
    setMessageText('');

    toast({
      title: 'Message sent',
      description: 'Your message was delivered.',
    });

    // Simulate auto reply
    setTimeout(() => {
      if (selectedChatId) {
        sendMessage(selectedChatId, `Thanks for the message! I'll respond shortly.`);
        setIsReplying(false);
      }
    }, 1000);
  };

  const openTipModal = () => {
    setPaymentAmount(10); // Default tip
    setPaymentModalOpen(true);
  };

  const handlePaymentConfirm = () => {
    if (selectedChat) {
      addNotification({
        type: 'tip',
        username: 'You',
        avatar: selectedChat.avatar,
        message: `You sent a $${paymentAmount} tip to ${selectedChat.username}`,
        read: false,
      });
      sendMessage(selectedChat.id, `💸 Sent a $${paymentAmount} tip!`);
      toast({
        title: 'Tip Sent!',
        description: `You sent $${paymentAmount} to ${selectedChat.username}`,
      });
    }
    setPaymentModalOpen(false);
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <main className="flex-1 ml-72 flex h-screen">
        {/* Chat List */}
        <div className="w-96 border-r border-border/30 bg-card/20 flex flex-col">
          <div className="px-8 py-7 border-b border-border/30 bg-background/50 backdrop-blur-md">
            <h1 className="text-3xl font-black tracking-tight">Messages</h1>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-1">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChatId(chat.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 group ${selectedChatId === chat.id
                  ? 'bg-primary/10 shadow-lg shadow-primary/5'
                  : 'hover:bg-secondary/30'
                  }`}
              >
                <div className="relative">
                  <div className="relative h-14 w-14 rounded-full overflow-hidden ring-2 ring-primary/10">
                    <Image
                      src={chat.avatar || "/placeholder-user.jpg"}
                      alt={chat.username}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  {chat.unread && (
                    <div className="absolute top-0 right-0 w-4 h-4 bg-primary rounded-full border-[3px] border-background shadow-lg shadow-primary/50" />
                  )}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <h3 className={`font-black text-[1.05rem] truncate ${selectedChatId === chat.id ? 'text-primary' : 'text-foreground'}`}>
                    {chat.username}
                  </h3>
                  <p className="text-sm text-muted-foreground truncate font-medium mt-0.5">{chat.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col bg-background">
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="px-8 py-5 border-b border-border/30 bg-background/50 backdrop-blur-md flex items-center justify-between z-10">
                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden ring-2 ring-primary/20">
                    <Image
                      src={selectedChat.avatar || "/placeholder-user.jpg"}
                      alt={selectedChat.username}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="font-black text-xl tracking-tight text-foreground">{selectedChat.username}</h2>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <p className="text-xs font-bold text-primary uppercase tracking-widest">Active Now</p>
                    </div>
                  </div>
                </div>
                <button className="p-2.5 hover:bg-secondary/50 rounded-full transition-all text-muted-foreground hover:text-foreground">
                  <Image src="https://api.iconify.design/lucide:more-horizontal.svg?color=%238a9590" alt="more" width={24} height={24} />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-8 space-y-6 flex flex-col">
                {selectedChat.messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.senderId === 'current' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[70%] px-6 py-4 rounded-[1.5rem] shadow-sm transform transition-all hover:scale-[1.01] ${msg.senderId === 'current'
                        ? 'bg-primary text-primary-foreground rounded-tr-none font-medium'
                        : 'bg-card border border-border/40 text-foreground rounded-tl-none font-medium'
                        }`}
                    >
                      <p className="text-[1.05rem] leading-relaxed">{msg.text}</p>
                      <p className={`text-[0.65rem] font-bold mt-1 opacity-60 uppercase tracking-wider text-right ${msg.senderId === 'current' ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                {isReplying && (
                  <div className="flex justify-start">
                    <div className="bg-card border border-border/40 px-6 py-4 rounded-[1.5rem] rounded-tl-none">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" />
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-75" />
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-150" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Message Input */}
              <div className="p-8 bg-background">
                <div className="relative flex items-center gap-4 bg-secondary/30 border border-border/50 rounded-[2rem] p-2 pr-4 focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/5 transition-all">
                  <button
                    onClick={openTipModal}
                    className="w-12 h-12 rounded-full bg-green-500/10 hover:bg-green-500/20 flex items-center justify-center text-green-500 transition-colors ml-2"
                  >
                    <DollarSign className="w-6 h-6 stroke-[3]" />
                  </button>
                  <input
                    type="text"
                    placeholder="Type a message…"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                    className="flex-1 bg-transparent border-none px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none font-medium text-lg"
                    disabled={isReplying}
                  />
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-primary/10 rounded-full transition-all text-muted-foreground hover:text-primary">
                      <Image src="https://api.iconify.design/lucide:image.svg?color=%238a9590" alt="emoji" width={22} height={22} />
                    </button>
                    <Button
                      onClick={handleSendMessage}
                      disabled={!messageText.trim() || isReplying}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center p-0 shadow-lg shadow-primary/20 active:scale-90 transition-all border-none"
                    >
                      <Send className="w-5 h-5 ml-0.5" />
                    </Button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-background/50">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-8">
                <MessageCircle className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl font-black tracking-tight text-foreground mb-3">Your Messages</h2>
              <p className="text-muted-foreground text-lg max-w-sm font-medium">Select a conversation from the left or start a new message to your favorite creators.</p>
              <Button className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-6 rounded-2xl h-auto">
                Start New Conversation
              </Button>
            </div>
          )}
        </div>
      </main>

      <PaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        type="tip"
        amount={paymentAmount}
        recipientName={selectedChat?.username || 'Creator'}
        recipientAvatar={selectedChat?.avatar || '/placeholder-user.jpg'}
        onConfirm={handlePaymentConfirm}
      />
    </div>
  );
}
