import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, Button } from '../components/UI';
import { ShoppingBag, Coins, Sparkles, Zap, Lock, Palette } from 'lucide-react';

const items = [
    {
        title: "Double XP Booster",
        desc: "Earn 2x XP for the next 24 hours.",
        price: 500,
        icon: <Zap className="w-6 h-6 text-yellow-500" />,
        tag: "Trending"
    },
    {
        title: "Neon Profile Theme",
        desc: "Unlock a custom neon-themed dashboard skin.",
        price: 1200,
        icon: <Palette className="w-6 h-6 text-primary" />,
        tag: "Exclusive"
    },
    {
        title: "Grammar Masterclass",
        desc: "Unlock a hidden premium language course.",
        price: 2500,
        icon: <Lock className="w-6 h-6 text-secondary" />,
        tag: "Premium"
    },
    {
        title: "EduAI Stickers",
        desc: "Personalize your chat interface with icons.",
        price: 200,
        icon: <Sparkles className="w-6 h-6 text-accent" />,
        tag: "Fun"
    }
];

export const Shop = () => {
    return (
        <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2 text-primary">
                        <ShoppingBag className="w-5 h-5" />
                        <span className="font-bold uppercase tracking-wider text-sm">Reward Shop</span>
                    </div>
                    <h2 className="text-4xl font-bold font-display text-white mb-2">Exchange Your Coins</h2>
                    <p className="text-slate-400">Unlock perks, boosters, and exclusive content with your hard-earned EduAI coins.</p>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10">
                    <Coins className="w-6 h-6 text-yellow-500" />
                    <span className="text-2xl font-bold text-white font-mono">840</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {items.map((item, i) => (
                    <GlassCard key={i} delay={i * 0.1} className="flex flex-col h-full group">
                        <div className="mb-6 flex justify-between items-start">
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                                {item.icon}
                            </div>
                            <span className="text-xs font-bold px-2 py-1 rounded bg-primary/20 text-primary border border-primary/20">
                                {item.tag}
                            </span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                        <p className="text-slate-400 text-sm mb-8 flex-1 leading-relaxed">
                            {item.desc}
                        </p>
                        <Button variant="outline" className="w-full flex justify-between items-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all">
                            <span>Purchase</span>
                            <div className="flex items-center gap-1 font-mono">
                                <Coins className="w-4 h-4 text-yellow-500 group-hover:text-white" />
                                {item.price}
                            </div>
                        </Button>
                    </GlassCard>
                ))}
            </div>
        </div>
    );
};
