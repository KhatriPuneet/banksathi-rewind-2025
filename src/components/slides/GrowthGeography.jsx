import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Map, ArrowUpRight, Sparkles, Compass } from 'lucide-react';
import Card from '../ui/Card';

export default function GrowthGeography() {
    return (
        <div className="h-full w-full flex flex-col p-6 gap-4 bg-pop-yellow pt-16 relative overflow-hidden">

            {/* Decorative Elements */}
            <div className="absolute top-[10%] right-[-10%] w-32 h-32 bg-pop-pink rounded-full mix-blend-multiply opacity-60 blur-xl animate-pulse" />
            <div className="absolute bottom-[20%] left-[-10%] w-40 h-40 bg-white rounded-full mix-blend-overlay opacity-40 blur-xl" />

            <div className="flex-none flex justify-between items-end relative z-10">
                <div>
                    <span className="bg-black text-white px-3 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded-full mb-2 inline-block">
                        Level 2
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-black leading-[0.9] text-pop-blue tracking-tighter">
                        GROWTH &<br />
                        <span className="text-white bg-black/10 px-1 italic">GEOGRAPHY</span>
                    </h1>
                </div>
                <Compass size={32} className="text-pop-blue animate-bounce sm:w-10 sm:h-10" strokeWidth={3} />
            </div>

            <div className="flex-grow grid grid-cols-1 gap-3 mt-4 relative z-10 pb-4">

                {/* Rajasthan Card - NeoPOP Enhanced */}
                <Card
                    variant="pink"
                    className="flex flex-col justify-between min-h-[160px] sm:min-h-[180px] p-4 shadow-[8px_8px_0px_#000,_4px_4px_0px_#FACC15] border-l-4 border-l-pop-yellow rotate-[1deg] hover:rotate-0 transition-transform"
                    delay={0.1}
                >
                    <div className="absolute top-[-20px] right-[-20px] opacity-20 rotate-12 text-black">
                        <Map size={120} className="sm:w-[150px] sm:h-[150px]" />
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-2 bg-black/20 w-fit px-3 py-1 rounded-full">
                            <ArrowUpRight size={12} className="sm:w-[14px] sm:h-[14px]" />
                            <span className="text-[9px] sm:text-[10px] font-bold uppercase">Highest Growth</span>
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-black text-white leading-none">
                            RAJASTHAN
                        </h2>
                        <div className="mt-2 text-[10px] sm:text-xs font-bold bg-white text-pop-pink w-fit px-2 py-1 transform -rotate-2 shadow-sm rounded-sm">
                            The Kings of Growth 👑
                        </div>
                    </div>
                </Card>

                {/* Deoli Card - NeoPOP Enhanced */}
                <Card
                    variant="solid"
                    className="flex flex-col justify-center items-center text-center relative py-6 shadow-[6px_6px_0px_#000,_3px_3px_0px_#A29BFE] border-r-4 border-r-pop-purple overflow-hidden"
                    delay={0.2}
                >
                    {/* Shimmer overlay */}
                    <div className="absolute inset-0 overflow-hidden rounded-2xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent animate-shimmer" />
                    </div>
                    {/* Sticker */}
                    <div className="absolute top-0 right-2 bg-pop-blue text-white text-[9px] sm:text-[10px] font-bold px-2 py-1 rounded-full transform rotate-6 border-2 border-white z-20 shadow-md">
                        NEW UNLOCKED!
                    </div>

                    <Sparkles className="text-pop-yellow mb-2 sm:w-10 sm:h-10" size={32} fill="currentColor" />
                    <h2 className="text-3xl sm:text-4xl font-black tracking-tighter text-pop-blue">
                        DEOLI, UP
                    </h2>
                    <p className="font-bold opacity-60 text-[10px] sm:text-xs uppercase tracking-wider">
                        Small City, Big Dreams
                    </p>
                </Card>

            </div>
        </div>
    );
}
