import React, { useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { Users, IndianRupee, MapPin } from 'lucide-react';
import Card from '../ui/Card';

function Counter({ value, suffix = "" }) {
    const count = useSpring(0, { stiffness: 50, damping: 20 });
    const rounded = useTransform(count, (latest) => Math.round(latest) + suffix);

    useEffect(() => {
        count.set(value);
    }, [value, count]);

    return <motion.span>{rounded}</motion.span>;
}

export default function ScaleImpact() {
    return (
        <div className="h-full w-full flex flex-col p-6 gap-4 bg-pop-pink pt-16">

            {/* Decorative Elements */}
            <div className="absolute top-[-5%] left-[-10%] w-40 h-40 bg-white rounded-full mix-blend-overlay opacity-20" />

            <div className="flex-none relative z-10">
                <span className="bg-black text-white px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full mb-2 inline-block">
                    Level 1
                </span>
                <h1 className="text-4xl sm:text-5xl font-black leading-[0.9] text-white tracking-tighter">
                    SCALE &<br />
                    <span className="text-pop-blue">IMPACT</span>
                </h1>
            </div>

            {/* Bento Grid Layout - Optimized for Mobile Portrait (Aspect 9:19) */}
            <div className="flex-grow grid grid-cols-2 grid-rows-3 gap-3 mt-2 pb-8">

                {/* Main Stats Card - Advisors - NeoPOP Enhanced */}
                <Card
                    variant="yellow"
                    className="col-span-2 row-span-1 flex flex-col justify-center items-center text-center py-4 sm:py-6 shadow-[6px_6px_0px_#000,_3px_3px_0px_#FD79A8] border-b-4 border-b-pop-green relative overflow-hidden"
                    delay={0.1}
                >
                    {/* Shimmer overlay */}
                    <div className="absolute inset-0 overflow-hidden rounded-2xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent animate-shimmer" />
                    </div>
                    <h3 className="text-4xl sm:text-5xl font-black tracking-tighter flex items-center justify-center gap-2 relative z-10">
                        <Users size={32} strokeWidth={3} className="text-black/80 sm:w-10 sm:h-10" />
                        <Counter value={100} suffix="K+" />
                    </h3>
                    <p className="font-bold uppercase tracking-widest text-[10px] sm:text-xs mt-1 border-2 border-black px-2 py-0.5 rounded-full inline-block">
                        Advisors
                    </p>
                </Card>

                {/* Wealth Card - NeoPOP Enhanced */}
                <Card
                    variant="dark"
                    className="row-span-2 flex flex-col justify-between p-3 sm:p-4 shadow-[4px_4px_0px_#000,_2px_2px_0px_#00B894] border-l-4 border-l-pop-green hover:rotate-[1deg] transition-transform"
                    delay={0.2}
                >
                    <div className="bg-pop-green w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-black shadow-sm">
                        <IndianRupee size={18} strokeWidth={3} className="sm:w-5 sm:h-5" />
                    </div>
                    <div>
                        <div className="text-2xl sm:text-3xl font-black text-white leading-none mb-1">
                            ₹<Counter value={100} />Cr
                        </div>
                        <div className="text-[9px] sm:text-[10px] font-bold text-white/60 uppercase leading-tight">
                            Earned by Advisors
                        </div>
                    </div>
                </Card>

                {/* Pincodes Card - NeoPOP Enhanced */}
                <Card
                    variant="solid"
                    className="row-span-2 flex flex-col justify-between p-3 sm:p-4 shadow-[4px_4px_0px_#000,_2px_2px_0px_#A29BFE] border-r-4 border-r-pop-purple hover:rotate-[-1deg] transition-transform"
                    delay={0.3}
                >
                    <div className="bg-pop-purple w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white shadow-sm self-end">
                        <MapPin size={18} strokeWidth={3} className="sm:w-5 sm:h-5" />
                    </div>
                    <div>
                        <div className="text-2xl sm:text-3xl font-black text-pop-blue leading-none mb-1">
                            1900+
                        </div>
                        <div className="text-[9px] sm:text-[10px] font-bold text-pop-blue/60 uppercase leading-tight">
                            Pincodes Served
                        </div>
                    </div>
                </Card>

            </div>
        </div>
    );
}
