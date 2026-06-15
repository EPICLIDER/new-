import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, Button } from '../components/UI';
import { Send, Bot, User, Sparkles, ChevronLeft, Mic } from 'lucide-react';

const Message = ({ text, sender, isBot }) => (
    <motion.div
        initial={{ opacity: 0, x: isBot ? -20 : 20 }}
        animate={{ opacity: 1, x: 0 }}
        className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-6`}
    >
        <div className={`flex gap-3 max-w-[80%] ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isBot ? 'bg-primary/20 text-primary border border-primary/20' : 'bg-slate-800 text-slate-300 border border-white/10'}`}>
                {isBot ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
            </div>
            <div className={`p-4 rounded-2xl ${isBot ? 'bg-white/5 border border-white/10 rounded-tl-none text-slate-200' : 'bg-primary text-white rounded-tr-none'}`}>
                <p className="leading-relaxed">{text}</p>
            </div>
        </div>
    </motion.div>
);

export const AIChat = () => {
    const [messages, setMessages] = useState([
        { text: "Hello Alex! I'm your AI Teacher. How can I help you today? Whether it's Calculus or React, I'm here to explain.", sender: "bot", isBot: true },
        { text: "Can you explain how React hooks work in simple terms?", sender: "user", isBot: false },
        { text: "Think of React hooks like 'superpowers' for your components. Before hooks, only big 'class' components could remember things. Now, with hooks like useState, any component can have its own memory!", sender: "bot", isBot: true },
    ]);
    const [input, setInput] = useState("");
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages([...messages, { text: input, sender: "user", isBot: false }]);
        setInput("");

        // Simulate bot response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                text: "That's a great question! Let me break that down for you...",
                sender: "bot",
                isBot: true
            }]);
        }, 1000);
    };

    return (
        <div className="pt-24 pb-8 h-screen flex flex-col max-w-5xl mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400">
                        <ChevronLeft />
                    </button>
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            AI Learning Assistant
                            <Sparkles className="w-4 h-4 text-primary" />
                        </h2>
                        <p className="text-slate-500 text-xs flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            Online | Powered by EduAI-Large
                        </p>
                    </div>
                </div>
                <Button variant="outline" className="hidden sm:flex">Export Session</Button>
            </div>

            <GlassCard className="flex-1 flex flex-col !p-0 overflow-hidden mb-6">
                <div
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto p-6 scroll-smooth"
                >
                    {messages.map((m, i) => (
                        <Message key={i} {...m} />
                    ))}
                </div>

                <div className="p-4 bg-white/5 border-t border-white/10">
                    <div className="relative flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask anything..."
                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary/50 transition-all"
                        />
                        <div className="flex gap-2">
                            <button className="p-3 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-primary transition-colors">
                                <Mic className="w-5 h-5" />
                            </button>
                            <button
                                onClick={handleSend}
                                className="p-3 rounded-xl bg-primary text-white hover:opacity-90 transition-all active:scale-95"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </GlassCard>
        </div>
    );
};
