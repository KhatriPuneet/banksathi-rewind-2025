import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Laugh, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import Card from '../ui/Card';

gsap.registerPlugin(TextPlugin);

const SEARCH_OPTIONS = [
    { id: 'lemon', text: 'Lemon Demat', emoji: '🍋' },
    { id: 'credit', text: 'Credit Card Tips', emoji: '💳' },
    { id: 'cashback', text: 'Cashback Hacks', emoji: '💰' },
    { id: 'investment', text: 'Investment Guide', emoji: '📈' }
];

export default function FunSearch({ next, pauseAutoPlay }) {
    const [showWink, setShowWink] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        const tl = gsap.timeline();
        tl.to(".search-cursor", { opacity: 0, repeat: -1, yoyo: true, duration: 0.5 });
        tl.to(".search-text", {
            duration: 1.5,
            text: "Lemon",
            delay: 0.5,
            onComplete: () => setShowWink(true)
        });
    }, []);

    const handleGuess = (optionId) => {
        if (!revealed) {
            setSelectedOption(optionId);
            // Pause auto-play when user starts interacting
            if (pauseAutoPlay) pauseAutoPlay();
        }
    };

    const handleReveal = () => {
        setRevealed(true);
        // Auto-advance after 2 seconds to let user see the result
        setTimeout(() => {
            if (next) next();
        }, 2000);
    };

    const correctAnswer = 'lemon';

    return (
        <div className="h-full w-full flex flex-col p-6 gap-4 bg-pop-green pt-16 relative overflow-hidden">

            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff20_25%,transparent_25%,transparent_75%,#ffffff20_75%,#ffffff20),linear-gradient(45deg,#ffffff20_25%,transparent_25%,transparent_75%,#ffffff20_75%,#ffffff20)] bg-[length:20px_20px] bg-[position:0_0,10px_10px] opacity-20" />

            <div className="flex-none relative z-10">
                <h2 className="bg-black text-white inline-block px-3 py-1 font-bold uppercase text-[10px] mb-2 skew-x-12 border border-white tracking-widest">JUST FOR FUN</h2>
                <h1 className="text-5xl font-black text-pop-blue leading-none tracking-tighter">SEARCH<br /><span className="text-white text-stroke-black">HISTORY</span></h1>
            </div>

            <div className="flex-grow flex flex-col justify-center gap-4 relative z-10">

                {/* Search Bar Container - NeoPOP Enhanced */}
                <Card variant="solid" className="bg-white border-4 border-black py-4 px-4 flex items-center gap-3 relative overflow-visible transform -rotate-2 shadow-[8px_8px_0px_#000,_4px_4px_0px_#FACC15] border-l-4 border-l-pop-pink border-r-4 border-r-pop-yellow">
                    <Search size={28} strokeWidth={4} className="text-gray-400" />
                    <div className="text-2xl font-black font-mono text-black">
                        <span className="search-text"></span><span className="search-cursor">|</span>
                    </div>

                    <AnimatePresence>
                        {showWink && !revealed && (
                            <motion.div
                                initial={{ scale: 0, rotate: 15 }}
                                animate={{ scale: 1, rotate: 15 }}
                                className="absolute -right-2 -bottom-8 bg-pop-pink border-2 border-black text-white px-3 py-1 rounded-full z-20 font-bold text-xs shadow-lg"
                            >
                                What did they search? 🤔
                            </motion.div>
                        )}
                    </AnimatePresence>
                </Card>

                {/* Quiz Options */}
                {!revealed && (
                    <div className="grid grid-cols-2 gap-3">
                        {SEARCH_OPTIONS.map((option) => (
                            <motion.button
                                key={option.id}
                                whileTap={{ y: 2, x: 2 }}
                                onClick={() => handleGuess(option.id)}
                                className={`
                                    p-4 rounded-xl font-black text-sm uppercase border-4 border-black
                                    transition-all relative overflow-hidden
                                    ${selectedOption === option.id
                                        ? 'bg-pop-yellow text-black shadow-[4px_4px_0px_#000,_2px_2px_0px_#FD79A8] scale-95'
                                        : 'bg-white text-pop-blue shadow-[6px_6px_0px_#000,_3px_3px_0px_#FACC15] hover:shadow-[8px_8px_0px_#000,_4px_4px_0px_#FACC15] hover:-translate-y-1'
                                    }
                                    ${selectedOption === option.id ? 'border-l-4 border-l-pop-pink border-r-4 border-r-pop-green' : ''}
                                `}
                            >
                                <span className="text-2xl block mb-1">{option.emoji}</span>
                                {option.text}
                            </motion.button>
                        ))}
                    </div>
                )}

                {/* Reveal Button - NeoPOP Style */}
                {selectedOption && !revealed && (
                    <motion.button
                        initial={{ scale: 0, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ y: 4, x: 4 }}
                        onClick={handleReveal}
                        className="w-full bg-pop-blue text-white font-black text-xl py-5 rounded-2xl uppercase tracking-wider shadow-[8px_8px_0px_#000,_4px_4px_0px_#FACC15] hover:shadow-[6px_6px_0px_#000,_3px_3px_0px_#FACC15] active:shadow-[2px_2px_0px_#000] transition-all border-b-4 border-b-pop-green flex items-center justify-center gap-2"
                    >
                        <Sparkles size={24} fill="currentColor" />
                        Tap to Reveal
                    </motion.button>
                )}

                {/* Result Card - NeoPOP Enhanced */}
                {revealed && (
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                    >
                        <Card
                            variant="dark"
                            className={`border-4 p-6 relative min-h-[180px] flex flex-col justify-center shadow-[8px_8px_0px_#000,_4px_4px_0px_#A29BFE] border-b-4 overflow-hidden
                                ${selectedOption === correctAnswer ? 'border-pop-green' : 'border-pop-pink'}
                            `}
                        >
                            {/* Shimmer overlay */}
                            <div className="absolute inset-0 overflow-hidden rounded-2xl">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent animate-shimmer" />
                            </div>

                            <div className="flex items-center gap-2 mb-3 relative z-10">
                                <div className={`p-1 rounded-md border border-black ${selectedOption === correctAnswer ? 'bg-pop-green text-black' : 'bg-pop-pink text-white'}`}>
                                    <Laugh size={16} />
                                </div>
                                <span className="font-bold uppercase tracking-widest text-[10px] text-gray-400">
                                    {selectedOption === correctAnswer ? '✅ CORRECT!' : '❌ WRONG!'}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold leading-tight text-white relative z-10">
                                Found <span className="text-pop-yellow font-black text-3xl block mt-1 leading-none">"Lemonn Demat" 😉</span>
                            </h3>

                            <p className="text-sm text-white/60 mt-3 relative z-10">
                                One user compared cards <span className="text-pop-yellow font-black">557 TIMES</span>
                            </p>

                            <div className="absolute -bottom-3 -right-3 bg-white text-black font-bold text-[10px] px-2 py-1 transform rotate-6 border-2 border-black uppercase">
                                TAB HOARDER!
                            </div>
                        </Card>
                    </motion.div>
                )}

            </div>
        </div>
    );
}
