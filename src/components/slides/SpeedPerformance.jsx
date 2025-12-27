import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Timer, Award } from 'lucide-react';
import gsap from 'gsap';
import Card from '../ui/Card';

export default function SpeedPerformance() {
    // Racing bar animation
    useEffect(() => {
        gsap.to(".race-bar", {
            width: "100%",
            duration: 2.4,
            ease: "power2.inOut",
            repeat: -1,
            repeatDelay: 0.5
        });
    }, []);

    return (
        <div className="h-full w-full flex flex-col p-6 gap-4 bg-pop-blue pt-16 relative overflow-hidden">
            <div className="absolute top-[-20%] left-[-20%] w-64 h-64 bg-pop-yellow rounded-full mix-blend-overlay opacity-10 blur-3xl animate-pulse" />

            <div className="flex-none relative z-10">
                <h2 className="text-pop-yellow font-bold tracking-widest uppercase text-xs mb-1 bg-black inline-block px-2 skew-x-12 border border-pop-yellow">SPEED RUN</h2>
                <h1 className="text-5xl font-black italic text-white leading-none tracking-tighter">FASTEST<br />FINGERS</h1>
            </div>

            <div className="flex-grow flex flex-col gap-4 relative z-10">

                {/* Speedometer Card - NeoPOP Enhanced */}
                <Card variant="dark" className="border-2 border-pop-yellow py-8 flex-grow flex flex-col items-center justify-center relative overflow-hidden shadow-[10px_10px_0px_#000,_5px_5px_0px_#FACC15,_2px_2px_0px_#00B894] border-l-4 border-l-pop-yellow border-r-4 border-r-pop-green">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]" />

                    <div className="relative z-10 text-center">
                        <Zap size={56} className="text-pop-yellow mx-auto mb-2 animate-pulse" fill="currentColor" />
                        <div className="text-7xl font-black text-white italic tracking-tighter leading-none">2.4s</div>
                        <div className="text-[10px] font-bold bg-pop-yellow text-black px-2 py-0.5 uppercase transform -skew-x-12 inline-block mt-2">Lead to Approval</div>
                    </div>

                    {/* Racing visual with shimmer */}
                    <div className="absolute bottom-0 left-0 w-full h-3 bg-gray-800 overflow-hidden">
                        <div className="race-bar h-full bg-gradient-to-r from-pop-yellow to-pop-green box-shadow-[0_0_10px_#FACC15] relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                        </div>
                    </div>
                </Card>

                {/* Comparison Grid */}
                <div className="grid grid-cols-2 gap-3 h-40">
                    <Card variant="solid" className="flex flex-col justify-between h-full bg-white text-pop-blue shadow-[4px_4px_0px_#000,_2px_2px_0px_#FD79A8] border-b-4 border-b-pop-pink hover:rotate-[-1deg] transition-transform">
                        <Award size={28} className="text-pop-pink" />
                        <div>
                            <div className="font-black text-xl uppercase leading-none">AU Small<br />Finance</div>
                            <div className="text-[9px] font-bold opacity-60 mt-1 uppercase">Fastest Partner</div>
                        </div>
                    </Card>

                    <Card variant="solid" className="bg-pop-green text-black flex flex-col justify-center items-center text-center h-full shadow-[4px_4px_0px_#000,_2px_2px_0px_#00B894] border-r-4 border-r-pop-green hover:rotate-[1deg] transition-transform">
                        <Timer size={28} className="mb-1" />
                        <div className="text-4xl font-black leading-none">42%</div>
                        <div className="text-[9px] font-bold uppercase opacity-80">Faster this year</div>
                    </Card>
                </div>

            </div>
        </div>
    );
}
