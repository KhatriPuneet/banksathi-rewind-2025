import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Calendar, Flame } from 'lucide-react';
import Card from '../ui/Card';

export default function TimeActivity() {
    return (
        <div className="h-full w-full flex flex-col p-6 gap-4 bg-white pt-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>

            <div className="flex-none relative z-10">
                <h2 className="text-pop-blue font-bold tracking-widest uppercase text-[10px] sm:text-xs mb-1 bg-pop-yellow inline-block px-2 border-2 border-black shadow-[2px_2px_0px_#000]">TIME STATS</h2>
                <h1 className="text-4xl sm:text-5xl font-black text-pop-blue leading-none tracking-tighter">CLOCK<br />WATCHERS</h1>
            </div>

            <div className="flex-grow grid grid-cols-2 grid-rows-4 gap-2 sm:gap-3 text-black relative z-10 pb-4">

                {/* Main Hour Card (Big) - Spans 2 cols, 2 rows - NeoPOP Enhanced */}
                <Card variant="yellow" className="col-span-2 row-span-2 flex flex-col justify-center items-center text-center relative overflow-hidden border-4 border-black shadow-[8px_8px_0px_#000,_4px_4px_0px_#FD79A8] p-2 sm:p-4 border-b-4 border-b-pop-green">
                    {/* Shimmer overlay */}
                    <div className="absolute inset-0 overflow-hidden rounded-2xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent animate-shimmer" />
                    </div>
                    <Sun size={100} className="absolute -right-6 -top-6 opacity-20 rotate-12 text-black sm:w-[120px] sm:h-[120px]" strokeWidth={1.5} />
                    <div className="relative z-10 flex flex-col items-center">
                        <div className="bg-white text-black border-2 border-black px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-1 sm:mb-2 shadow-[2px_2px_0px_#000]">
                            Peak Activity
                        </div>
                        <div className="text-6xl sm:text-8xl font-black text-pop-blue leading-none tracking-tighter drop-shadow-sm">1 PM</div>
                        <p className="font-bold text-pop-blue/80 text-xs sm:text-sm mt-1 sm:mt-2 uppercase tracking-wide">Lunch Break Hustle 🍔</p>
                    </div>
                </Card>

                {/* Night Owl - Row 3 Col 1 - NeoPOP Enhanced */}
                <Card variant="dark" className="row-span-1 flex flex-col justify-between p-3 sm:p-4 border-4 border-black shadow-[4px_4px_0px_#000,_2px_2px_0px_#00B894] border-l-4 border-l-pop-green hover:rotate-[-1deg] transition-transform">
                    <div className="flex justify-between items-start">
                        <Moon size={20} className="text-pop-green sm:w-6 sm:h-6" fill="currentColor" />
                        <span className="bg-white text-black border border-black px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-black uppercase shadow-[1px_1px_0px_#000]">Owl</span>
                    </div>
                    <div>
                        <div className="text-2xl sm:text-3xl font-black text-pop-green leading-none">4:03</div>
                        <div className="text-[9px] sm:text-[10px] font-bold opacity-60 uppercase text-white tracking-wider">AM Peak</div>
                    </div>
                </Card>

                {/* Busiest Day - Row 3 Col 2 - NeoPOP Enhanced */}
                <Card variant="white" className="row-span-1 border-4 border-black text-pop-blue flex flex-col justify-between p-3 sm:p-4 bg-white shadow-[4px_4px_0px_#000,_2px_2px_0px_#A29BFE] border-r-4 border-r-pop-purple hover:rotate-[1deg] transition-transform">
                    <div className="flex justify-between items-start">
                        <Calendar size={20} className="sm:w-6 sm:h-6" />
                        <span className="bg-pop-pink text-white border border-black px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-black uppercase shadow-[1px_1px_0px_#000]">Busy</span>
                    </div>
                    <div>
                        <div className="text-2xl sm:text-3xl font-black leading-none">WED</div>
                        <div className="text-[9px] sm:text-[10px] font-bold opacity-60 uppercase tracking-wider">Top Day</div>
                    </div>
                </Card>

                {/* Streak (Horizontal) - Row 4 Spans 2 cols */}
                <Card variant="solid" className="col-span-2 row-span-1 bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-between px-4 sm:px-6 border-4 border-black shadow-[4px_4px_0px_#000]">
                    <div className="flex items-center gap-3 sm:gap-4">
                        <div className="bg-white/20 p-1.5 sm:p-2 rounded-full border-2 border-white/40"><Flame size={20} fill="white" className="sm:w-6 sm:h-6" /></div>
                        <div>
                            <div className="bg-black/20 inline-block px-2 py-0.5 rounded-full text-[8px] sm:text-[9px] font-black uppercase mb-0.5 sm:mb-1 border border-white/20">Legendary Streak</div>
                            <div className="text-3xl sm:text-4xl font-black leading-none tracking-tight">365 DAYS</div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-3xl sm:text-4xl font-black opacity-20 rotate-12">#1</div>
                    </div>
                </Card>

            </div>
        </div>
    );
}
