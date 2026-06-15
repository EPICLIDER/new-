import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { Courses } from '../components/Courses';
import { BackgroundParticles } from '../components/Background';
import { Button } from '../components/UI';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => (
    <footer className="py-20 px-4 border-t border-white/10 bg-slate-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">E</span>
                    </div>
                    <span className="text-2xl font-bold neon-text">EduAI</span>
                </div>
                <p className="text-slate-400 max-w-sm mb-8">
                    The world's most advanced AI-powered educational platform. Empowering students to learn faster and smarter.
                </p>
                <div className="flex gap-4">
                    <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-slate-400 hover:text-white">
                        <Twitter className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-slate-400 hover:text-white">
                        <Github className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-slate-400 hover:text-white">
                        <Linkedin className="w-5 h-5" />
                    </a>
                </div>
            </div>
            <div>
                <h4 className="text-white font-bold mb-6">Platform</h4>
                <ul className="space-y-4 text-slate-400">
                    <li><a href="#" className="hover:text-white transition-colors">Courses</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">AI Teacher</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Mock Exams</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Rewards</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-bold mb-6">Company</h4>
                <ul className="space-y-4 text-slate-400">
                    <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
            </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
            © 2026 EduAI Inc. All rights reserved.
        </div>
    </footer>
);

export const Home = () => {
    return (
        <div className="min-h-screen">
            <BackgroundParticles />
            <Navbar />
            <main>
                <Hero />
                <Features />
                <Courses />
            </main>
            <Footer />
        </div>
    );
};
