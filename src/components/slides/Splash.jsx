import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import Card from '../ui/Card';

export default function Splash({ onStart }) {
    // Sound hook call removed for now to ensure no errors if context is missing, 
    // but can be re-added if useSound is robust.

    return (
        <div className="h-full w-full flex flex-col items-center justify-between p-6 py-12 bg-pop-yellow relative overflow-hidden">

            {/* Background Decor */}
            <div className="absolute top-[-10%] right-[-20%] w-64 h-64 bg-pop-pink rounded-full mix-blend-multiply opacity-80 blur-xl animate-pulse" />
            <div className="absolute bottom-[-10%] left-[-20%] w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply opacity-80 blur-xl animate-pulse" />

            {/* Header Content */}
            <div className="z-10 text-center space-y-2 mt-8">
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="bg-black text-white px-3 py-1 text-sm font-bold uppercase tracking-widest rounded-full">
                        Banksathi
                    </span>
                </motion.div>

                <h1 className="text-6xl font-black text-pop-blue tracking-tighter leading-none">
                    REWIND
                    <br />
                    <span className="text-white text-stroke-3 text-7xl">2025</span>
                </h1>
            </div>

            {/* Central Card / Visual - NeoPOP Enhanced */}
            <Card
                variant="solid"
                className="w-full aspect-square flex items-center justify-center bg-white rotate-[-2deg] hover:rotate-0 transition-transform duration-300 shadow-[8px_8px_0px_#000,_4px_4px_0px_#FACC15] border-l-4 border-l-pop-pink border-r-4 border-r-pop-yellow"
            >
                <div className="text-center space-y-4 relative">
                    {/* Shimmer overlay */}
                    <div className="absolute inset-0 overflow-hidden rounded-2xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent animate-shimmer" />
                    </div>
                    <div className="text-6xl animate-bounce relative z-10">
                        ⏪
                    </div>
                    <p className="text-xl font-bold text-pop-blue relative z-10">
                        Your Year <br /> in Review
                    </p>
                </div>
            </Card>

            {/* CTA Button - NeoPOP Plunk Effect */}
            <div className="w-full z-10 mb-8">
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ y: 4, x: 4 }}
                    onClick={onStart}
                    className="w-full bg-pop-blue text-white font-black text-2xl py-6 rounded-2xl shadow-[8px_8px_0px_#000,_4px_4px_0px_#FACC15] hover:shadow-[6px_6px_0px_#000,_3px_3px_0px_#FACC15] active:shadow-[2px_2px_0px_#000] transition-all flex items-center justify-center gap-3 border-b-4 border-b-pop-green"
                >
                    <Play size={32} fill="currentColor" />
                    LET'S GO
                </motion.button>
            </div>
        </div>
    );
}
