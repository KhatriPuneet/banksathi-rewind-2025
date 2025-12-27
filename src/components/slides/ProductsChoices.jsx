import React, { useState, useEffect } from 'react';
import { motion, useSpring, useTransform, animate } from 'framer-motion';
import { CreditCard, CheckCircle, XCircle, Trophy } from 'lucide-react';
import Card from '../ui/Card';

function CountUp({ to }) {
    const count = useSpring(0, { duration: 1.5, bounce: 0 });
    const rounded = useTransform(count, (latest) => Math.round(latest) + "x");

    useEffect(() => {
        animate(count, to);
    }, [count, to]);

    return <motion.span>{rounded}</motion.span>;
}

export default function ProductsChoices({ next }) {
    const [selected, setSelected] = useState(null);
    const [showResult, setShowResult] = useState(false);

    const handleChoice = (choice) => {
        if (choice === 'lifetime') {
            setSelected('lifetime');
            // Shake effect handled by CSS class/logic below, resetting state shortly
            setTimeout(() => setSelected(null), 800);
            return;
        }
        setSelected(choice);
        setTimeout(() => setShowResult(true), 1000);
    };

    return (
        <div className="h-full w-full flex flex-col p-6 gap-4 bg-pop-blue pt-16 relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:20px_20px]" />

            <div className="flex-none relative z-10">
                <h2 className="text-pop-pink font-bold tracking-widest uppercase text-xs mb-2 bg-white inline-block px-2 py-0.5 rounded-sm transform -skew-x-12 border-2 border-pop-pink shadow-[4px_4px_0px_#000]">
                    Quiz Time
                </h2>
                <h1 className="text-4xl font-black text-white leading-tight">
                    WHAT DID INDIA<br />
                    <span className="text-pop-yellow">SEARCH MOST?</span>
                </h1>
            </div>

            {!showResult ? (
                <div className="flex-grow flex flex-col gap-4 justify-center relative z-10">
                    {['lifetime', 'rupay'].map((choice, i) => (
                        <Card
                            key={choice}
                            variant={selected === choice ? (choice === 'rupay' ? 'yellow' : 'pink') : 'solid'}
                            className={`cursor-pointer border-4 group transition-all duration-200 py-6 relative overflow-visible
                                ${selected === choice ? 'border-white shadow-[0px_0px_20px_rgba(255,255,255,0.4)]' : 'border-black hover:border-pop-yellow shadow-[6px_6px_0px_#000,_3px_3px_0px_#FACC15] hover:shadow-[8px_8px_0px_#000,_4px_4px_0px_#FACC15] hover:-translate-y-1'}
                                ${selected === 'lifetime' && choice === 'lifetime' ? 'shake-animation' : ''}
                                ${choice === 'lifetime' ? 'border-b-4 border-b-pop-pink' : 'border-b-4 border-b-pop-green'}
                            `}
                            onClick={() => handleChoice(choice)}
                        >
                            <div className="flex items-center justify-between">
                                <span className={`text-xl font-black uppercase tracking-tight ${selected === choice
                                    ? (choice === 'rupay' ? 'text-pop-blue' : 'text-white')
                                    : 'text-pop-blue'
                                    }`}>
                                    {choice === 'lifetime' ? 'Lifetime Free Cards' : 'RuPay Credit Cards'}
                                </span>
                                {selected === choice && (
                                    choice === 'rupay' ? <CheckCircle size={28} className="text-pop-blue" /> : <XCircle size={28} className="text-white" />
                                )}
                                {!selected && <div className="w-6 h-6 rounded-full border-2 border-pop-blue/20" />}
                            </div>
                        </Card>
                    ))}
                    <p className="text-center text-xs font-bold text-white/40 uppercase tracking-widest mt-4 animate-pulse">
                        Tap to guess
                    </p>
                </div>
            ) : (
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex-grow flex flex-col items-center justify-center text-center relative z-10"
                >
                    <motion.div
                        animate={{
                            boxShadow: ["8px_8px_0px_#000,_4px_4px_0px_#FACC15", "10px_10px_0px_#000,_6px_6px_0px_#FACC15", "8px_8px_0px_#000,_4px_4px_0px_#FACC15"]
                        }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                        <Card variant="dark" className="w-full flex-grow flex flex-col items-center justify-center border-4 border-pop-yellow relative overflow-hidden border-l-4 border-l-pop-pink border-r-4 border-r-pop-green">

                            {/* Confetti / Burst Background */}
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.2)_0%,transparent_70%)] animate-pulse" />

                            <div className="bg-pop-yellow text-black font-black text-sm px-4 py-1 rounded-full border-2 border-black mb-6 animate-bounce shadow-[4px_4px_0px_rgba(0,0,0,0.5)] relative z-10">
                                <Trophy size={14} className="inline mr-1" /> WINNER!
                            </div>

                            {/* Heart Morph Animation Container */}
                            <motion.div
                                initial={{ scale: 0, borderRadius: "100%", rotate: 0 }}
                                animate={{ scale: 1, borderRadius: "20%", rotate: [0, -10, 10, 0] }}
                                transition={{
                                    type: "spring",
                                    bounce: 0.6,
                                    rotate: { delay: 0.5, repeat: Infinity, repeatDelay: 2 }
                                }}
                                className="bg-pop-pink w-40 h-40 flex items-center justify-center mb-6 relative shadow-[0px_10px_30px_rgba(253,121,168,0.5)]"
                                style={{
                                    clipPath: "path('M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z')",
                                    transformOrigin: "center center",
                                    scale: 3 // Scaling up the SVG coordinate space context if needed, or just container
                                }}
                            >
                                {/* Inner content of heart needs to be separate to avoiding clipping issues if possible, or just centered text */}
                            </motion.div>

                            {/* Text Overlay for 6x (Absolute to sit on top of the heart) */}
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -mt-4 z-20">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.4, type: "spring" }}
                                    className="text-white font-black text-6xl drop-shadow-md"
                                >
                                    <CountUp to={6} />
                                </motion.div>
                            </div>


                            <h2 className="text-4xl font-black text-white mb-1 leading-none relative z-10 mt-2">CUSTOMERS <br /> PREFERRED</h2>
                            <h3 className="text-2xl font-black text-pop-yellow mb-4 bg-black/40 px-3 py-1 rounded leading-none relative z-10">RUPAY CARDS</h3>

                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest relative z-10">
                                More than Lifetime Free
                            </p>

                            {/* Shimmer on heart */}
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 overflow-hidden rounded-full -mt-4">
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent animate-shimmer" />
                            </div>

                            <div className="mt-6 flex flex-wrap justify-center gap-2 relative z-10">
                                <span className="bg-white/10 text-[10px] font-bold px-3 py-1 rounded-full border border-white/20 text-white/80">HDFC Tata Neu</span>
                                <span className="bg-white/10 text-[10px] font-bold px-3 py-1 rounded-full border border-white/20 text-white/80">SBI SimplyClick</span>
                            </div>
                        </Card>
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
}
