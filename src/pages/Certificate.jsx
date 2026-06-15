import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, Button } from '../components/UI';
import { Award, ShieldCheck, Download, Share2, Sparkles } from 'lucide-react';

export const Certificate = () => {
    return (
        <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto">
            <div className="mb-12 text-center">
                <h2 className="text-4xl font-bold font-display text-white mb-2">Claim Your Achievement</h2>
                <p className="text-slate-400">You've successfully mastered the foundations of AI Ethics & Development.</p>
            </div>

            <GlassCard className="relative overflow-hidden !p-0 aspect-[1.414/1] flex flex-col items-center justify-center border-2 border-primary/20 shadow-[0_0_50px_rgba(139,92,246,0.1)]">
                {/* Decorative corner elements */}
                <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-primary rounded-tl-3xl opacity-50" />
                <div className="absolute top-0 right-0 w-32 h-32 border-t-4 border-r-4 border-primary rounded-tr-3xl opacity-50" />
                <div className="absolute bottom-0 left-0 w-32 h-32 border-b-4 border-l-4 border-primary rounded-bl-3xl opacity-50" />
                <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-primary rounded-br-3xl opacity-50" />

                {/* Watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
                    <Award className="w-[80%] h-[80%] rotate-12" />
                </div>

                <div className="relative z-10 text-center px-12 py-16">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-primary/20"
                    >
                        <Sparkles className="w-12 h-12 text-white" />
                    </motion.div>

                    <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Certificate of Excellence</span>
                    <h1 className="text-5xl font-display font-bold text-white mb-8">ALEX JOHNSON</h1>

                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />

                    <p className="text-slate-400 text-lg max-w-xl mx-auto mb-12">
                        This certifies that Alex has successfully completed the <br />
                        <span className="text-white font-bold">Future of AI Development Track</span> <br />
                        with an evaluation score of 98.5% on June 10, 2026.
                    </p>

                    <div className="flex items-center justify-center gap-12 text-slate-500">
                        <div className="text-sm text-center">
                            <div className="w-32 h-[1px] bg-white/10 mb-2 mx-auto" />
                            <p>Program Director</p>
                            <p className="font-display font-bold text-slate-300">Dr. Sarah AI</p>
                        </div>
                        <div className="text-sm text-center">
                            <div className="w-32 h-[1px] bg-white/10 mb-2 mx-auto" />
                            <p>Verification Hash</p>
                            <p className="font-mono text-[10px] text-slate-300 uppercase">edu-8492-ai-2026</p>
                        </div>
                    </div>
                </div>
            </GlassCard>

            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button className="w-full sm:w-auto">
                    <Download className="w-5 h-5" />
                    Download PDF
                </Button>
                <Button variant="outline" className="w-full sm:w-auto">
                    <Share2 className="w-5 h-5" />
                    Share to LinkedIn
                </Button>
                <div className="flex items-center gap-2 text-emerald-500 text-sm font-medium">
                    <ShieldCheck className="w-4 h-4" />
                    Verified by EduAI Blockchain
                </div>
            </div>
        </div>
    );
};
