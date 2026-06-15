import React, { useState } from 'react';
import { Menu, X, BookOpen, MessageSquare, LayoutDashboard, ShoppingBag, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/50 backdrop-blur-xl border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                            <Award className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold neon-text">EduAI</span>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <a href="#" className="text-slate-300 hover:text-white transition-colors">Courses</a>
                        <a href="#" className="text-slate-300 hover:text-white transition-colors">Features</a>
                        <a href="#" className="text-slate-300 hover:text-white transition-colors">Pricing</a>
                        <button className="btn-gradient">Get Started</button>
                    </div>

                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-slate-300">
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-slate-900 border-b border-white/10"
                    >
                        <div className="px-4 py-6 space-y-4 flex flex-col">
                            <a href="#" className="text-slate-300 hover:text-white">Courses</a>
                            <a href="#" className="text-slate-300 hover:text-white">Features</a>
                            <a href="#" className="text-slate-300 hover:text-white">Pricing</a>
                            <button className="btn-gradient w-full">Get Started</button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
