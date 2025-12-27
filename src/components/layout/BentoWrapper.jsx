import React from 'react';
import { motion } from 'framer-motion';

const BentoWrapper = ({ children, className = "" }) => {
    return (
        // Mobile: Full screen, no padding. Desktop: Centered, padded background.
        <div className={`h-dvh w-full bg-pop-blue flex items-center justify-center sm:p-4 selection:bg-pop-pink selection:text-white ${className}`}>

            {/* Main Frame:
                - Mobile: w-full, h-full, no rounded corners, no border.
                - Desktop: max-w-[420px], aspect-[9/19] (or max-h-[90vh]), rounded, border.
            */}
            <div className="w-full h-full sm:h-auto sm:max-h-[90vh] sm:w-[420px] sm:aspect-[9/19] bg-pop-blue relative overflow-hidden sm:rounded-[2.5rem] sm:shadow-2xl sm:border-8 sm:border-gray-900 sm:ring-2 sm:ring-gray-800">

                {/* Content Container */}
                <div className="absolute inset-0 flex flex-col h-full w-full overflow-hidden">
                    {/* Persistent Logo */}
                    <div className="absolute top-6 left-6 z-50 w-24 pointer-events-none mix-blend-difference filter invert grayscale contrast-200">
                        <img src="/src/assets/logo.png" alt="BankSathi" className="w-full opacity-80" />
                    </div>
                    {children}
                </div>

                {/* Status Bar Prevention (Visual only, desktop only or subtle on mobile) */}
                <div className="absolute top-0 w-full h-8 bg-gradient-to-b from-black/20 to-transparent pointer-events-none z-50"></div>
            </div>
        </div>
    );
};

export default BentoWrapper;
