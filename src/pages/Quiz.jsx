import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, Button } from '../components/UI';
import { CheckCircle2, XCircle, Timer, Award, ChevronRight, HelpCircle } from 'lucide-react';

const questions = [
    {
        question: "What is the primary function of React's useEffect hook?",
        options: [
            "To perform side effects in functional components",
            "To style components",
            "To create new components",
            "To manage global state"
        ],
        correct: 0
    },
    {
        question: "Which CSS property is used to create glassmorphism effects?",
        options: [
            "background-color",
            "backdrop-filter",
            "box-shadow",
            "opacity"
        ],
        correct: 1
    }
];

export const Quiz = () => {
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState(null);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const handleSelect = (idx) => {
        if (feedback) return;
        setSelected(idx);
    };

    const handleCheck = () => {
        const isCorrect = selected === questions[current].correct;
        setFeedback(isCorrect ? 'correct' : 'incorrect');
        if (isCorrect) setScore(score + 1);

        setTimeout(() => {
            if (current < questions.length - 1) {
                setCurrent(current + 1);
                setSelected(null);
                setFeedback(null);
            } else {
                setShowResult(true);
            }
        }, 1500);
    };

    if (showResult) {
        return (
            <div className="pt-24 pb-12 px-4 max-w-2xl mx-auto">
                <GlassCard className="text-center py-12">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                        <Award className="w-10 h-10" />
                    </motion.div>
                    <h2 className="text-3xl font-bold text-white mb-2">Quiz Completed!</h2>
                    <p className="text-slate-400 mb-8">You scored {score} out of {questions.length}</p>
                    <div className="grid grid-cols-2 gap-4 mb-8 text-center">
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                            <p className="text-slate-500 text-sm">Accuracy</p>
                            <p className="text-2xl font-bold text-white">{(score / questions.length) * 100}%</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                            <p className="text-slate-500 text-sm">XP Earned</p>
                            <p className="text-2xl font-bold text-primary">+{score * 50}</p>
                        </div>
                    </div>
                    <Button className="w-full">Back to Dashboard</Button>
                </GlassCard>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-12 px-4 max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2 text-slate-400">
                    <HelpCircle className="w-5 h-5" />
                    <span>Question {current + 1} of {questions.length}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-slate-300">
                    <Timer className="w-4 h-4" />
                    <span>00:45</span>
                </div>
            </div>

            <div className="mb-8 h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((current) / questions.length) * 100}%` }}
                    className="h-full bg-primary"
                />
            </div>

            <GlassCard className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-8">{questions[current].question}</h3>
                <div className="space-y-4">
                    {questions[current].options.map((opt, i) => (
                        <button
                            key={i}
                            onClick={() => handleSelect(i)}
                            className={`w-full p-5 rounded-xl border transition-all text-left flex items-center justify-between group ${selected === i
                                    ? 'bg-primary/20 border-primary text-white'
                                    : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20'
                                } ${feedback === 'correct' && i === questions[current].correct ? 'bg-emerald-500/20 border-emerald-500 !text-emerald-500' : ''
                                } ${feedback === 'incorrect' && selected === i ? 'bg-rose-500/20 border-rose-500 !text-rose-500' : ''
                                }`}
                        >
                            <span className="font-medium">{opt}</span>
                            {feedback === 'correct' && i === questions[current].correct && <CheckCircle2 className="w-5 h-5" />}
                            {feedback === 'incorrect' && selected === i && <XCircle className="w-5 h-5" />}
                            {selected === i && !feedback && <div className="w-2 h-2 rounded-full bg-primary" />}
                        </button>
                    ))}
                </div>
            </GlassCard>

            <Button
                disabled={selected === null || feedback !== null}
                onClick={handleCheck}
                className="w-full h-14 text-lg"
            >
                {feedback ? 'Checking...' : 'Confirm Answer'}
            </Button>
        </div>
    );
};
