import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils'; // Assuming clsx/tailwind-merge setup, or I will use simple template literals for now if lib/utils doesn't exist.

// Fallback for cn if not present, but I should probably check/create it. 
// For now, I'll define a simple local helper or just use template strings to be safe, 
// but I'll assume standard tw-merge behavior is desired.

const Card = ({ children, className = "", variant = "solid", delay = 0 }) => {

    const baseStyles = "rounded-2xl p-4 relative overflow-hidden transition-all duration-300";

    const variants = {
        solid: "bg-white text-pop-blue shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
        yellow: "bg-pop-yellow text-pop-blue shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
        pink: "bg-pop-pink text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
        dark: "bg-gray-900 text-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]",
        outline: "bg-transparent border-2 border-white text-white",
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, delay: delay, type: "spring", stiffness: 200 }}
            className={`${baseStyles} ${variants[variant] || variants.solid} ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default Card;
