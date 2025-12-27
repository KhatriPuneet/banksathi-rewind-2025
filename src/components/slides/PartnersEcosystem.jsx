import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, Zap } from 'lucide-react';

const PARTNERS = [
    "HDFC Bank", "SBI Card", "Axis Bank", "ICICI Bank", "AU Bank",
    "Standard Chartered", "IDFC First", "IndusInd Bank", "YES Bank",
    "Kotak Mahindra", "Bajaj Finserv", "Aditya Birla", "Tata Neu"
];

const ScrollingRow = ({ partners, speed = 20, reverse = false, color = '#FACC15' }) => (
    <div className="flex overflow-hidden py-2 select-none -mx-8 rotate-1 scale-110">
        <div
            className={`flex gap-4 animate-scroll whitespace-nowrap ${reverse ? 'flex-row-reverse' : ''}`}
            style={{
                animation: `scrollText ${speed}s linear infinite`,
                animationDirection: reverse ? 'reverse' : 'normal'
            }}
        >
            {[...partners, ...partners].map((p, i) => (
                <div
                    key={i}
                    className="px-4 py-3 bg-pop-blue text-white border-2 border-white rounded-xl font-bold text-lg uppercase tracking-tight shadow-[3px_3px_0px_#000]"
                    style={{
                        backgroundColor: i % 2 === 0 ? '#1E1E2E' : color,
                        color: i % 2 === 0 ? color : '#1E1E2E'
                    }}
                >
                    {p}
                </div>
            ))}
        </div>
    </div>
);

export default function PartnersEcosystem() {
    return (
        <div className="h-full w-full flex flex-col p-6 gap-4 relative overflow-hidden bg-pop-purple pt-16">
            {/* Background noise/pattern */}
            <div className="absolute inset-0 bg-pop-blue/10 z-0 bg-[radial-gradient(circle_at_center,_black_1px,_transparent_1px)] bg-[length:16px_16px] opacity-20" />

            <div className="relative z-10 mb-2">
                <h1 className="text-5xl font-black text-white leading-none tracking-tighter drop-shadow-md">
                    POWER<br />
                    <span className="text-pop-yellow text-stroke-black">SQUAD</span>
                </h1>
                <div className="bg-black text-white inline-block px-3 py-1 font-bold rounded-full mt-2 transform -rotate-1 text-xs border border-white">
                    <Handshake size={14} className="inline mr-1" /> 50+ Partners
                </div>
            </div>

            <div className="flex-grow flex flex-col justify-center gap-6 relative z-10 w-full overflow-hidden">
                {/* Ticker 1 */}
                <div className="transform rotate-2 w-[120%] -ml-6">
                    <ScrollingRow partners={PARTNERS.slice(0, 7)} speed={25} color="#FD79A8" />
                </div>

                {/* Ticker 2 */}
                <div className="transform -rotate-2 w-[120%] -ml-6">
                    <ScrollingRow partners={PARTNERS.slice(5, 12)} speed={28} reverse color="#FACC15" />
                </div>

                {/* Ticker 3 */}
                <div className="transform rotate-1 w-[120%] -ml-6">
                    <ScrollingRow partners={PARTNERS.slice(2, 9)} speed={30} color="#00B894" />
                </div>
            </div>

            <div className="relative z-10 bg-black text-white p-4 rounded-2xl border-4 border-white transform shadow-[6px_6px_0px_#000,_3px_3px_0px_#FACC15] border-l-4 border-l-pop-yellow border-r-4 border-r-pop-pink">
                <div className="flex items-center gap-3">
                    <div className="bg-pop-yellow p-3 rounded-full text-black border-2 border-black shadow-sm h-12 w-12 flex items-center justify-center">
                        <Zap size={24} fill="black" />
                    </div>
                    <div>
                        <div className="font-black text-xl uppercase leading-none tracking-tight">Collaborating</div>
                        <div className="text-xs font-bold opacity-70 uppercase tracking-widest mt-0.5 text-pop-yellow">TO EMPOWER INDIA</div>
                    </div>
                </div>
            </div>

        </div>
    );
}
