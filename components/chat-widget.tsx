'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useStore, Message as StoreMessage } from '@/lib/store';
import {
    MessageSquare,
    ChevronUp,
    ChevronDown,
    Search,
    MoreHorizontal,
    Edit,
    X,
    Minus,
    Send,
    Plus,
    Image as ImageIcon,
    Smile
} from 'lucide-react';

interface ChatWindowProps {
    chatId: string;
    onClose: () => void;
}

function ChatWindow({ chatId, onClose }: ChatWindowProps) {
    const { chats, sendMessage } = useStore();
    const chat = chats.find(c => c.id === chatId);
    const [inputText, setInputText] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [chat?.messages]);

    if (!chat) return null;

    const handleSend = () => {
        if (!inputText.trim()) return;
        sendMessage(chatId, inputText);
        setInputText('');
    };

    return (
        <div className="w-80 h-[450px] bg-card/95 backdrop-blur-md border border-border border-b-0 rounded-t-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
            {/* Header */}
            <div className="px-4 py-3 border-b border-border/20 flex items-center justify-between bg-primary/5">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-primary/20">
                            <Image src={chat.avatar} alt={chat.username} fill className="object-cover" />
                        </div>
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-background" />
                    </div>
                    <div>
                        <h4 className="font-black text-xs text-foreground tracking-tight truncate max-w-[120px]">{chat.username}</h4>
                        <p className="text-[10px] font-bold text-primary uppercase tracking-tighter">Online</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-primary/10 rounded-lg transition-colors text-muted-foreground hover:text-primary">
                        <MoreHorizontal className="w-4 h-4" />
                    </button>
                    <button onClick={onClose} className="p-1.5 hover:bg-primary/10 rounded-lg transition-colors text-muted-foreground hover:text-primary">
                        <X className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Messages Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-card/50">
                {chat.messages.map((msg, i) => {
                    const isMe = msg.senderId === 'current';
                    return (
                        <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs font-medium shadow-sm leading-relaxed ${isMe ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-secondary/50 text-foreground rounded-tl-none'
                                }`}>
                                {msg.text}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-border/10 bg-card/80">
                <div className="flex items-center gap-2 mb-2 px-1">
                    <button className="p-1.5 hover:bg-primary/10 rounded-lg transition-colors text-muted-foreground hover:text-primary">
                        <Plus className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 hover:bg-primary/10 rounded-lg transition-colors text-muted-foreground hover:text-primary">
                        <ImageIcon className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 hover:bg-primary/10 rounded-lg transition-colors text-muted-foreground hover:text-primary">
                        <Smile className="w-4 h-4" />
                    </button>
                </div>
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Type a message..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        className="flex-1 bg-secondary/30 border border-transparent focus:border-primary/30 rounded-xl px-4 py-2 text-xs font-bold outline-none transition-all placeholder:text-muted-foreground/30"
                    />
                    <button
                        onClick={handleSend}
                        disabled={!inputText.trim()}
                        className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/20 disabled:opacity-30 disabled:shadow-none hover:scale-105 active:scale-95 transition-all"
                    >
                        <Send className="w-4 h-4 stroke-[3]" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export function ChatWidget() {
    const { chats } = useStore();
    const [isMinimized, setIsMinimized] = useState(true);
    const [activeChatIds, setActiveChatIds] = useState<string[]>([]);

    const unreadCount = chats.filter(chat => chat.unread).length;

    const toggleChat = (chatId: string) => {
        if (activeChatIds.includes(chatId)) {
            setActiveChatIds(prev => prev.filter(id => id !== chatId));
        } else {
            // Limit to 3 active chats like LinkedIn
            setActiveChatIds(prev => [...prev.slice(-2), chatId]);
        }
    };

    return (
        <div className="fixed bottom-0 right-8 z-[100] flex flex-row-reverse items-end gap-3 pointer-events-none">
            {/* Messaging List */}
            <div className="w-80 shadow-2xl transition-all duration-300 pointer-events-auto">
                {/* Header Bar */}
                <div
                    onClick={() => setIsMinimized(!isMinimized)}
                    className="bg-card/95 backdrop-blur-md border border-border border-b-0 rounded-t-2xl px-5 py-4 flex items-center justify-between cursor-pointer hover:bg-secondary/20 transition-all border-primary/20 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]"
                >
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <MessageSquare className="w-4 h-4 text-primary" />
                            </div>
                            {unreadCount > 0 && (
                                <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-[10px] font-black text-primary-foreground rounded-full flex items-center justify-center ring-2 ring-background">
                                    {unreadCount}
                                </div>
                            )}
                        </div>
                        <span className="font-black text-sm tracking-tight text-foreground uppercase">Messaging</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 mr-2 scale-90">
                            <button className="p-1.5 hover:bg-primary/10 rounded-lg transition-colors text-muted-foreground hover:text-primary">
                                <MoreHorizontal className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 hover:bg-primary/10 rounded-lg transition-colors text-muted-foreground hover:text-primary">
                                <Edit className="w-4 h-4" />
                            </button>
                        </div>
                        {isMinimized ? (
                            <ChevronUp className="w-5 h-5 text-primary stroke-[3]" />
                        ) : (
                            <ChevronDown className="w-5 h-5 text-primary stroke-[3]" />
                        )}
                    </div>
                </div>

                {/* Expanded List Content */}
                {!isMinimized && (
                    <div className="bg-card/95 backdrop-blur-md border border-border h-[450px] flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
                        {/* Search */}
                        <div className="p-4 border-b border-border/10">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                                <input
                                    type="text"
                                    placeholder="Search messages..."
                                    className="w-full bg-secondary/30 border border-transparent focus:border-primary/30 rounded-xl pl-10 pr-4 py-2.5 text-xs font-bold outline-none transition-all placeholder:text-muted-foreground/30"
                                />
                            </div>
                        </div>

                        {/* Chat List */}
                        <div className="flex-1 overflow-y-auto custom-scrollbar">
                            {chats.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                                    <MessageSquare className="w-12 h-12 text-muted-foreground/20 mb-4" />
                                    <p className="text-sm font-black text-muted-foreground/40 uppercase tracking-widest">No messages yet</p>
                                </div>
                            ) : (
                                chats.map((chat) => (
                                    <div
                                        key={chat.id}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleChat(chat.id);
                                        }}
                                        className={`px-5 py-4 hover:bg-primary/5 cursor-pointer transition-all flex gap-4 border-b border-border/10 last:border-0 group ${activeChatIds.includes(chat.id) ? 'bg-primary/5' : ''
                                            }`}
                                    >
                                        <div className="relative flex-shrink-0">
                                            <div className="w-12 h-12 rounded-2xl overflow-hidden ring-2 ring-primary/5 group-hover:ring-primary/20 transition-all duration-300 rotate-2 group-hover:rotate-0">
                                                <Image
                                                    src={chat.avatar}
                                                    alt={chat.username}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-background shadow-lg" />
                                        </div>
                                        <div className="flex-1 min-w-0 pt-0.5">
                                            <div className="flex justify-between items-start mb-1">
                                                <h4 className="font-black text-[0.95rem] text-foreground tracking-tight truncate group-hover:text-primary transition-colors">{chat.username}</h4>
                                                <span className="text-[0.65rem] font-black text-muted-foreground/40 uppercase tracking-tighter">12:45PM</span>
                                            </div>
                                            <p className={`text-xs truncate transition-colors ${chat.unread ? 'font-black text-foreground' : 'font-bold text-muted-foreground/60'}`}>
                                                {chat.lastMessage}
                                            </p>
                                        </div>
                                        {chat.unread && (
                                            <div className="w-2.5 h-2.5 rounded-full bg-primary mt-4 flex-shrink-0 shadow-lg shadow-primary/20" />
                                        )}
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer Link */}
                        <div className="p-4 border-t border-border/10">
                            <button
                                className="w-full py-3 text-[0.65rem] font-black text-primary hover:text-primary-foreground hover:bg-primary rounded-xl transition-all uppercase tracking-[0.2em] border border-primary/20"
                            >
                                See all in messenger
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Active Chat Windows (to the left of list) */}
            {activeChatIds.map(chatId => (
                <div key={chatId} className="pointer-events-auto">
                    <ChatWindow
                        chatId={chatId}
                        onClose={() => setActiveChatIds(prev => prev.filter(id => id !== chatId))}
                    />
                </div>
            ))}
        </div>
    );
}
