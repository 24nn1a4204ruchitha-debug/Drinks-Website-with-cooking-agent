import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full -z-10">
                <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-primary-500/20 blur-[120px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-secondary-500/10 blur-[150px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="relative z-10 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 mb-8"
                    >
                        <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Next Gen Hydration</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-6xl md:text-8xl font-black mb-6 leading-none"
                    >
                        DEFEAT <br />
                        <span className="text-gradient">GRAVITY.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-slate-400 mb-10 max-w-lg mx-auto lg:mx-0"
                    >
                        Experience the world's most sophisticated artisanal beverage collection. Crafted with precision, designed for the extraordinary.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start"
                    >
                        <button className="btn-primary flex items-center gap-2">
                            Explore Collection
                            <ArrowRight size={20} />
                        </button>
                        <button className="flex items-center gap-3 font-semibold text-white hover:text-primary-500 transition-colors group">
                            <span className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10">
                                <Play size={18} fill="currentColor" />
                            </span>
                            Our Story
                        </button>
                    </motion.div>

                    <div className="mt-16 flex items-center gap-8 justify-center lg:justify-start opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        <div className="text-sm font-bold uppercase tracking-widest text-slate-500">Trusted By</div>
                        <div className="flex gap-6 font-black text-xl italic text-slate-600">
                            <span>VORTEX</span>
                            <span>AURA</span>
                            <span>ZENITH</span>
                        </div>
                    </div>
                </div>

                {/* Floating Product Image Container */}
                <div className="relative h-[600px] flex items-center justify-center">
                    {/* Background glowing circle */}
                    <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute w-[400px] h-[400px] bg-primary-500/10 rounded-full blur-3xl"
                    />

                    {/* Main Floating Image */}
                    <motion.div
                        animate={{
                            y: [0, -40, 0],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="relative z-10"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2070&auto=format&fit=crop"
                            alt="Floating Bottle"
                            className="w-full max-w-[320px] drop-shadow-[0_35px_35px_rgba(14,165,233,0.3)] filter brightness-110"
                        />

                        {/* Floating Bubbles/Elements */}
                        <motion.div
                            animate={{ y: [0, -100, 0], x: [0, 20, 0], opacity: [0, 1, 0] }}
                            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                            className="absolute top-0 right-0 w-4 h-4 rounded-full bg-primary-500/40 blur-sm"
                        />
                        <motion.div
                            animate={{ y: [0, -150, 0], x: [0, -30, 0], opacity: [0, 0.8, 0] }}
                            transition={{ duration: 7, repeat: Infinity, delay: 2 }}
                            className="absolute bottom-20 left-0 w-6 h-6 rounded-full bg-secondary-500/30 blur-sm"
                        />
                        <motion.div
                            animate={{ scale: [0, 1.5, 0], opacity: [0, 0.5, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute top-1/2 left-1/2 w-32 h-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary-500/20"
                        />
                    </motion.div>

                    {/* Parallax Tag */}
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                        className="absolute top-[20%] right-[10%] glass px-4 py-2 rounded-xl backdrop-blur-xl border border-white/20 z-20"
                    >
                        <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">Natural Sugar</div>
                        <div className="text-lg font-black text-white">0.0%</div>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 20, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-[20%] left-[5%] glass px-4 py-2 rounded-xl backdrop-blur-xl border border-white/20 z-20"
                    >
                        <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">Hydration</div>
                        <div className="text-lg font-black text-white">100%</div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
