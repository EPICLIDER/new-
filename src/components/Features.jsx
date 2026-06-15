import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/UI';
import { MessageSquare, Calendar, BarChart3, Trophy, GraduationCap } from 'lucide-react';

const features = [
    {
        icon: <MessageSquare className="w-6 h-6 text-primary" />,
        title: "AI Teacher",
        desc: "Interactive chat interface that explains complex topics simply and answer questions 24/7."
    },
    {
        icon: <Calendar className="w-6 h-6 text-secondary" />,
        title: "Smart Planner",
        desc: "Adaptive study schedules that adjust based on your progress and learning speed."
    },
    {
        icon: <BarChart3 className="w-6 h-6 text-accent" />,
        title: "Progress Tracking",
        desc: "Detailed analytics and insights into your strengths and areas for improvement."
    },
    {
        icon: <Trophy className="w-6 h-6 text-yellow-500" />,
        title: "Gamification",
        desc: "Earn coins, unlock achievements, and climb the leaderboard as you learn."
    },
    {
        icon: <GraduationCap className="w-6 h-6 text-neon-blue" />,
        title: "Mock Exams",
        desc: "Full-length simulations with instant feedback and certificate generation."
    }
];

export const Features = () => {
    return (
        <section className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">Future of Education</h2>
                    <p className="text-slate-400">Everything you need to master any subject with the power of Artificial Intelligence.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((f, i) => (
                        <GlassCard key={i} delay={i * 0.1} className="flex flex-col gap-4">
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 shadow-inner">
                                {f.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white">{f.title}</h3>
                            <p className="text-slate-400 leading-relaxed">{f.desc}</p>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
};
