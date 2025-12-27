import React from 'react';
import { motion } from 'framer-motion';

export default function SlideWrapper({ children }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
                duration: 0.3,
                ease: "easeInOut"
            }}
            className="h-full w-full relative overflow-hidden bg-transparent"
        >
            {/* The background is now handled by BentoWrapper or the individual slide if needed */}

            <div className="relative z-10 h-full w-full flex flex-col">
                {children}
            </div>
        </motion.div>
    );
}
