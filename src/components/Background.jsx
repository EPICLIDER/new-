import React from 'react';
import { motion } from 'framer-motion';

export const BackgroundParticles = () => {
    return (
        <div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-slate-950" />
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{
                        opacity: 0,
                        scale: 0,
                        x: Math.random() * 100 + "%",
                        y: Math.random() * 100 + "%"
                    }}
                    animate={{
                        opacity: [0, 0.3, 0],
                        scale: [0, 1, 0.5],
                        y: ["-10%", "110%"],
                    }}
                    transition={{
                        duration: Math.random() * 10 + 10,
                        repeat: Infinity,
                        delay: Math.random() * 20,
                        ease: "linear"
                    }}
                    className="absolute w-1 h-1 bg-primary rounded-full blur-sm"
                />
            ))}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px]" />
        </div>
    );
};
