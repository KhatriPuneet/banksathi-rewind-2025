import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, User } from 'lucide-react';
import confetti from 'canvas-confetti';
import Card from '../ui/Card';

const POWERSQUAD_NAMES_TOP = ["Aditya R.", "Sneha K.", "Rahul M.", "Priya S.", "Amit B.", "Kavita J.", "Vikram S.", "Rohit P.", "Anjali D.", "Suresh K."];
const POWERSQUAD_NAMES_BOTTOM = ["Manish T.", "Riya G.", "Arjun K.", "Neha S.", "Deepak L.", "Meera R.", "Sanjay P.", "Varun S.", "Pooja M.", "Karan B."];

export default function CommunityHeroes() {
    useEffect(() => {
        const duration = 2 * 1000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 2,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#FD79A8', '#FACC15', '#00B894']
            });
            confetti({
                particleCount: 2,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#FD79A8', '#FACC15', '#00B894']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }, []);

    return (
        <div className="h-full w-full flex flex-col bg-pop-pink relative overflow-hidden">

            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff20_1px,transparent_1px),linear-gradient(to_bottom,#ffffff20_1px,transparent_1px)] bg-[length:40px_40px]" />

            {/* Top Ticker */}
            <div className="bg-pop-yellow border-b-4 border-black py-1.5 sm:py-2 relative z-20 transform -rotate-1 shadow-lg mt-12 sm:mt-16 mb-2">
                <div className="flex overflow-hidden">
                    <motion.div
                        className="flex gap-4 items-center whitespace-nowrap"
                        animate={{ x: [0, -1000] }}
                        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    >
                        {[...POWERSQUAD_NAMES_TOP, ...POWERSQUAD_NAMES_TOP, ...POWERSQUAD_NAMES_TOP].map((name, i) => (
                            <span key={i} className="text-black font-black uppercase text-xs sm:text-sm border-2 border-black px-2 py-0.5 rounded-full bg-white">
                                ⚡ {name}
                            </span>
                        ))}
                    </motion.div>
                </div>
            </div>

            <div className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6 relative z-10 w-full">
                <div className="flex-none text-center mb-2 sm:mb-4 relative z-10">
                    <div className="inline-block bg-white text-black border-2 border-black px-3 py-1 rounded-full transform rotate-2 shadow-[3px_3px_0px_#000]">
                        <h2 className="font-black tracking-widest uppercase text-[10px] sm:text-xs">HALL OF FAME</h2>
                    </div>
                </div>

                {/* Spotlight Card - NeoPOP Enhanced */}
                <Card variant="dark" className="w-full border-4 border-pop-yellow flex flex-col items-center justify-center relative overflow-visible shadow-[10px_10px_0px_#000,_6px_6px_0px_#FACC15,_3px_3px_0px_#FD79A8] p-4 sm:p-6 border-l-4 border-l-pop-pink border-r-4 border-r-pop-green">

                    <div className="absolute top-[-20px] sm:top-[-25px] left-1/2 -translate-x-1/2 bg-pop-yellow text-black border-2 border-black px-3 py-0.5 rounded-full z-20 font-black text-[10px] sm:text-xs uppercase shadow-sm whitespace-nowrap">
                        Advisor of the Year
                    </div>

                    <div className="absolute top-0 right-0 p-2 sm:p-4">
                        <Star size={32} className="text-pop-yellow animate-spin-slow sm:w-[40px] sm:h-[40px]" fill="currentColor" />
                    </div>

                    <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-full border-4 border-pop-yellow overflow-hidden mb-3 sm:mb-4 relative z-10 shadow-lg">
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center relative">
                            {/* Shimmer overlay on avatar */}
                            <div className="absolute inset-0 overflow-hidden rounded-full">
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent animate-shimmer" />
                            </div>
                            <User size={50} className="text-gray-400 sm:w-[60px] sm:h-[60px] relative z-10" />
                        </div>
                    </div>

                    <h1 className="text-4xl sm:text-5xl font-black text-white leading-none mb-1">MUKESH</h1>
                    <div className="bg-white text-black font-bold px-3 py-0.5 rounded-full text-[10px] sm:text-xs border-2 border-black transform -rotate-1">
                        📍 Deoli, UP
                    </div>

                    <div className="mt-4 sm:mt-6 grid grid-cols-2 gap-2 sm:gap-3 w-full">
                        <div className="bg-white/10 p-2 sm:p-3 rounded-xl border border-white/20 backdrop-blur-md shadow-[3px_3px_0px_rgba(250,204,21,0.3)] hover:rotate-[-1deg] transition-transform">
                            <div className="text-xl sm:text-2xl font-black text-pop-yellow">8,422</div>
                            <div className="text-[8px] sm:text-[9px] font-bold uppercase text-white/60">Referrals</div>
                        </div>
                        <div className="bg-white/10 p-2 sm:p-3 rounded-xl border border-white/20 backdrop-blur-md shadow-[3px_3px_0px_rgba(0,184,148,0.3)] hover:rotate-[1deg] transition-transform">
                            <div className="text-xl sm:text-2xl font-black text-pop-green">100%</div>
                            <div className="text-[8px] sm:text-[9px] font-bold uppercase text-white/60">Month Active</div>
                        </div>
                    </div>
                </Card>
            </div>


            {/* Bottom Ticker */}
            <div className="bg-pop-blue border-t-4 border-black py-1.5 sm:py-2 relative z-20 transform rotate-1 shadow-lg mb-4 sm:mb-8">
                <div className="flex overflow-hidden">
                    <motion.div
                        className="flex gap-4 items-center whitespace-nowrap"
                        animate={{ x: [-1000, 0] }} // Reverse direction
                        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                    >
                        {[...POWERSQUAD_NAMES_BOTTOM, ...POWERSQUAD_NAMES_BOTTOM, ...POWERSQUAD_NAMES_BOTTOM].map((name, i) => (
                            <span key={i} className="text-white font-black uppercase text-xs sm:text-sm border-2 border-white/20 px-2 py-0.5 rounded-full bg-white/10">
                                🚀 {name}
                            </span>
                        ))}
                    </motion.div>
                </div>
            </div>

        </div>
    );
}
