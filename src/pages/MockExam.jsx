import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, Button } from '../components/UI';
import { Timer, AlertCircle, FileText, ChevronRight, BarChart, CheckCircle } from 'lucide-react';

export const MockExam = () => {
    const [started, setStarted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes

    useEffect(() => {
        if (started && timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
            return () => clearInterval(timer);
        }
    }, [started, timeLeft]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (!started) {
        return (
            <div className="pt-24 pb-12 px-4 max-w-3xl mx-auto">
                <GlassCard className="text-center py-16">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-primary/20 text-primary">
                        <FileText className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-4">Official Mock Exam</h2>
                    <p className="text-slate-400 mb-10 max-w-md mx-auto">
                        This simulation mimics the real IELTS/CEFR exam environment. Please ensure you have a quiet place and a stable connection.
                    </p>
                    <div className="grid grid-cols-2 gap-6 mb-10">
                        <div className="flex flex-col items-center">
                            <Timer className="w-6 h-6 text-slate-500 mb-2" />
                            <span className="text-white font-bold">30 Minutes</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <CheckCircle className="w-6 h-6 text-slate-500 mb-2" />
                            <span className="text-white font-bold">40 Questions</span>
                        </div>
                    </div>
                    <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl mb-12 flex items-start gap-3 text-left">
                        <AlertCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                        <p className="text-orange-200 text-sm">Once you start, the timer cannot be paused. Your results will be saved and added to your portfolio.</p>
                    </div>
                    <Button onClick={() => setStarted(true)} className="w-full h-14 text-lg">Start Examination</Button>
                </GlassCard>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-12 px-4 max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
            <div className="lg:col-span-2 flex-1">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-white">Question 14</h2>
                    <div className="flex items-center gap-4">
                        <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white font-mono flex items-center gap-2">
                            <Timer className="w-4 h-4 text-primary" />
                            <span className={timeLeft < 60 ? 'text-rose-500 animate-pulse' : ''}>{formatTime(timeLeft)}</span>
                        </div>
                        <Button variant="outline" className="text-sm">Finish Later</Button>
                    </div>
                </div>

                <GlassCard className="mb-8 p-12">
                    <p className="text-slate-300 italic text-lg leading-relaxed mb-8 border-l-2 border-primary pl-6">
                        "The rapid advancement of artificial intelligence has sparked intense debate regarding its social implications. While some argue that AI will revolutionize industry efficiency, others fear widespread job displacement."
                    </p>
                    <h3 className="text-xl font-bold text-white mb-8">According to the passage, what is a primary concern for critics of AI?</h3>
                    <div className="space-y-4">
                        {["Increased industrial efficiency", "Environmental impact", "Widespread job displacement", "Educational transformation"].map((opt, i) => (
                            <button key={i} className="w-full p-4 rounded-xl border border-white/10 bg-white/5 text-slate-400 text-left hover:border-primary/50 hover:bg-white/10 transition-all">
                                {opt}
                            </button>
                        ))}
                    </div>
                </GlassCard>

                <div className="flex justify-between items-center">
                    <Button variant="outline">Previous</Button>
                    <Button>Save & Next <ChevronRight className="w-5 h-5" /></Button>
                </div>
            </div>

            <div className="w-full lg:w-80 shrink-0">
                <GlassCard>
                    <h4 className="text-white font-bold mb-6">Question Map</h4>
                    <div className="grid grid-cols-5 gap-2">
                        {[...Array(40)].map((_, i) => (
                            <button
                                key={i}
                                className={`w-full aspect-square rounded-lg flex items-center justify-center text-xs font-bold border transition-all ${i < 13 ? 'bg-primary/20 border-primary text-primary' :
                                        i === 13 ? 'bg-white/10 border-white/30 text-white' :
                                            'bg-white/5 border-white/5 text-slate-600'
                                    }`}
                            >
                                {i + 1}
                            </button>
                        ))}
                    </div>
                    <div className="mt-8 space-y-3">
                        <div className="flex items-center gap-3 text-xs text-slate-500">
                            <div className="w-3 h-3 rounded bg-primary/20 border border-primary/20" />
                            <span>Answered</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-slate-500">
                            <div className="w-3 h-3 rounded bg-white/10 border border-white/30" />
                            <span>Current</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-slate-500">
                            <div className="w-3 h-3 rounded bg-white/5 border border-white/5" />
                            <span>Remaining</span>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};
