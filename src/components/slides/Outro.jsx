import React from 'react';
import { motion } from 'framer-motion';
import { Share2, Download, RefreshCcw, Heart } from 'lucide-react';
import Card from '../ui/Card';

export default function Outro() {
    return (
        <div className="h-full w-full flex flex-col p-6 bg-pop-blue relative overflow-hidden pt-12 items-center justify-center">
            {/* Background radial gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#2a2a3e_0%,_#1E1E2E_100%)]" />
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />

            <div className="relative z-10 flex-grow flex flex-col items-center justify-center text-center gap-4 w-full max-w-sm">

                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", bounce: 0.6 }}
                    className="w-24 h-24 bg-pop-pink border-4 border-white rounded-full flex items-center justify-center mb-2 shadow-[0_0_20px_rgba(253,121,168,0.5)] relative overflow-hidden"
                >
                    {/* Shimmer overlay */}
                    <div className="absolute inset-0 overflow-hidden rounded-full">
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent animate-shimmer" />
                    </div>
                    <Heart size={48} fill="black" className="text-black animate-pulse relative z-10" />
                </motion.div>

                <h1 className="text-6xl font-black text-pop-yellow leading-[0.9] tracking-tighter drop-shadow-md">
                    THAT'S<br />
                    <span className="text-white">A WRAP!</span>
                </h1>

                <Card variant="outline" className="w-full bg-white/5 border-white/10 backdrop-blur-sm py-4 px-6 rounded-2xl">
                    <p className="text-xl font-bold text-white mb-1">2025 was legendary.</p>
                    <p className="text-xs opacity-60 text-white font-medium uppercase tracking-wider">Thanks for being our partner.</p>
                </Card>

                <div className="w-full grid gap-3 mt-4">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ y: 4, x: 4 }}
                        className="bg-pop-green text-black border-2 border-black font-black py-4 px-6 rounded-xl uppercase tracking-wider flex items-center justify-center gap-2 shadow-[6px_6px_0px_#000,_3px_3px_0px_#FACC15] hover:shadow-[4px_4px_0px_#000,_2px_2px_0px_#FACC15] active:shadow-[2px_2px_0px_#000] transition-all border-l-4 border-l-pop-yellow border-r-4 border-r-pop-pink"
                    >
                        <Share2 size={20} className="stroke-[3px]" /> Share Story
                    </motion.button>

                    <motion.button
                        whileTap={{ y: 2, x: 2 }}
                        className="bg-black text-white border-2 border-white/20 font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-900 transition-colors shadow-[4px_4px_0px_rgba(255,255,255,0.1)] hover:shadow-[2px_2px_0px_rgba(255,255,255,0.1)]"
                    >
                        <Download size={20} /> Save Image
                    </motion.button>
                </div>

                <button
                    onClick={() => window.location.reload()}
                    className="mt-6 text-white/40 font-bold text-[10px] uppercase flex items-center gap-2 hover:text-pop-yellow transition-colors tracking-widest"
                >
                    <RefreshCcw size={12} /> Replay Rewind 2025
                </button>

            </div>
        </div>
    );
}
