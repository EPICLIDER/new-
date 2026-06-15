import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, Button } from '../components/UI';
import { Star, BarChart, Users, PlayCircle } from 'lucide-react';

const courses = [
    {
        title: "Advanced Algebra & Calculus",
        category: "Math",
        rating: 4.9,
        students: "12k",
        level: "Advanced",
        progress: 0,
        color: "from-purple-500 to-blue-500"
    },
    {
        title: "Quantum Physics Essentials",
        category: "Science",
        rating: 4.8,
        students: "8k",
        level: "Intermediate",
        progress: 0,
        color: "from-blue-500 to-cyan-500"
    },
    {
        title: "Python for AI & ML",
        category: "IT & Programming",
        rating: 5.0,
        students: "25k",
        level: "Beginner",
        progress: 0,
        color: "from-emerald-500 to-teal-500"
    },
    {
        title: "IELTS Masterclass 2026",
        category: "Languages",
        rating: 4.7,
        students: "15k",
        level: "All Levels",
        progress: 0,
        color: "from-orange-500 to-rose-500"
    }
];

export const Courses = () => {
    return (
        <section className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">Featured Courses</h2>
                        <p className="text-slate-400">Master the most in-demand skills with our AI-guided curriculum.</p>
                    </div>
                    <Button variant="outline">View All Courses</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {courses.map((c, i) => (
                        <GlassCard key={i} delay={i * 0.1} className="group overflow-hidden !p-0 border-white/5">
                            <div className={`h-40 bg-gradient-to-br ${c.color} relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <PlayCircle className="w-12 h-12 text-white drop-shadow-lg" />
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="text-xs font-semibold px-2 py-1 rounded-md bg-white/5 text-slate-300 border border-white/10">
                                        {c.category}
                                    </span>
                                    <div className="flex items-center gap-1 text-yellow-500 text-sm">
                                        <Star className="w-3 h-3 fill-current" />
                                        <span>{c.rating}</span>
                                    </div>
                                </div>
                                <h3 className="text-lg font-bold text-white mb-4 group-hover:text-primary transition-colors">
                                    {c.title}
                                </h3>
                                <div className="flex items-center justify-between text-slate-400 text-sm mb-6">
                                    <div className="flex items-center gap-1">
                                        <Users className="w-4 h-4" />
                                        <span>{c.students}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <BarChart className="w-4 h-4" />
                                        <span>{c.level}</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary w-0 group-hover:w-full transition-all duration-1000 ease-out" />
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
};
