import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/UI';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm mb-8 backdrop-blur-md">
                        <Sparkles className="w-4 h-4 text-neon-blue" />
                        <span>AI-Powered Learning for the Future</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 tracking-tight">
                        Your Personal <br />
                        <span className="neon-text">AI Teacher</span>
                    </h1>

                    <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Learn smarter with AI-powered courses, adaptive tests, and personalized study plans tailored just for you.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button className="w-full sm:w-auto text-lg group">
                            Start Learning Free
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button variant="outline" className="w-full sm:w-auto text-lg">
                            Explore Courses
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
