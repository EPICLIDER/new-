import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/UI';
import { Zap, Target, Coins, TrendingUp, BookOpen, Clock, ChevronRight } from 'lucide-react';

const StatCard = ({ icon, label, value, color }) => (
    <GlassCard className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl bg-${color}/10 flex items-center justify-center border border-${color}/20 text-${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-slate-400 text-sm">{label}</p>
            <h4 className="text-2xl font-bold text-white">{value}</h4>
        </div>
    </GlassCard>
);

const Option = ({ children }) => <option className="bg-slate-900 text-white">{children}</option>;

export const Dashboard = () => {
    return (
        <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                <div>
                    <h2 className="text-3xl font-bold font-display text-white mb-1">Welcome back, Alex! 👋</h2>
                    <p className="text-slate-400 text-lg">You've completed <span className="text-primary font-bold">85%</span> of your weekly goals.</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                    <Zap className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="text-white font-bold">12 Day Streak</span>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <StatCard icon={<TrendingUp className="w-6 h-6" />} label="Current XP" value="12,450" color="primary" />
                <StatCard icon={<Target className="w-6 h-6" />} label="Lessons Done" value="48" color="secondary" />
                <StatCard icon={<Coins className="w-6 h-6" />} label="Coins Balance" value="840" color="yellow-500" />
                <StatCard icon={<Clock className="w-6 h-6" />} label="Study Hours" value="124h" color="accent" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <GlassCard className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold text-white">Your Progress</h3>
                        <select className="bg-white/5 border border-white/10 text-slate-300 rounded-lg px-3 py-1 outline-none text-sm">
                            <Option>This Week</Option>
                            <Option>This Month</Option>
                        </select>
                    </div>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                                <div className="w-full bg-white/5 rounded-t-lg relative overflow-hidden h-full">
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${h}%` }}
                                        transition={{ duration: 1, delay: i * 0.1 }}
                                        className="absolute bottom-0 w-full bg-gradient-to-t from-primary/50 to-primary group-hover:to-neon-purple transition-all"
                                    />
                                </div>
                                <span className="text-xs text-slate-500">Day {i + 1}</span>
                            </div>
                        ))}
                    </div>
                </GlassCard>

                <div className="space-y-6">
                    <GlassCard>
                        <h3 className="text-lg font-bold text-white mb-6">Recent Rewards</h3>
                        <div className="space-y-4">
                            {[
                                { title: "Quiz Master", points: "+50 XP", time: "2h ago" },
                                { title: "Daily Login", points: "+10 XP", time: "5h ago" },
                                { title: "Course Completed", points: "+200 XP", time: "1d ago" }
                            ].map((r, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                                    <div>
                                        <p className="text-white font-medium text-sm">{r.title}</p>
                                        <p className="text-slate-500 text-xs">{r.time}</p>
                                    </div>
                                    <span className="text-primary font-bold">{r.points}</span>
                                </div>
                            ))}
                        </div>
                    </GlassCard>

                    <GlassCard className="bg-gradient-to-br from-primary/20 to-secondary/20 border-primary/20">
                        <h3 className="text-lg font-bold text-white mb-2">Claim Daily Bonus!</h3>
                        <p className="text-slate-400 text-sm mb-6">You have 100 bonus coins waiting for you. Don't let your streak break.</p>
                        <Button className="w-full">Claim Reward</Button>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
};
