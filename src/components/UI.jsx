import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({ children, className = "", delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className={`glass-card p-6 ${className}`}
        >
            {children}
        </motion.div>
    );
};

export const Button = ({ children, className = "", variant = "primary", ...props }) => {
    const variants = {
        primary: "btn-gradient",
        outline: "border border-white/20 hover:bg-white/10 text-white px-6 py-3 rounded-lg font-semibold transition-all active:scale-95",
        ghost: "text-white/70 hover:text-white px-4 py-2 transition-all",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
};
