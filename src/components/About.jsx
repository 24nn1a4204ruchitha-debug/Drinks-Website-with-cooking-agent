import React from 'react';
import { motion } from 'framer-motion';
import { Microscope, Zap, ShieldCheck } from 'lucide-react';

const About = () => {
    const features = [
        {
            icon: <Microscope className="text-primary-500" size={32} />,
            title: "Molecular Precision",
            desc: "Every molecule is balanced to provide the ultimate sensory profile and hydration efficiency."
        },
        {
            icon: <Zap className="text-secondary-500" size={32} />,
            title: "Instant Bioavailability",
            desc: "Absorption happens 3x faster than traditional beverages through our proprietary ionic tech."
        },
        {
            icon: <ShieldCheck className="text-accent-500" size={32} />,
            title: "Purity Guaranteed",
            desc: "Zero artificial sugars, zero fillers. Only pure, high-performance ingredients from Earth's edge."
        }
    ];

    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="aspect-square rounded-full border border-white/5 flex items-center justify-center relative"
                        >
                            <div className="absolute inset-0 rounded-full border border-dashed border-white/10 animate-[spin_20s_linear_infinite]" />
                            <img
                                src="https://images.unsplash.com/photo-1574126154517-d1e0d89ef734?q=80&w=2048&auto=format&fit=crop"
                                alt="Molecular Drink"
                                className="w-[80%] h-[80%] object-cover rounded-full drop-shadow-2xl"
                            />
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                className="absolute -top-4 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-full text-xs font-bold tracking-widest whitespace-nowrap"
                            >
                                SCIENCE MEETS ART
                            </motion.div>
                        </motion.div>
                    </div>

                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-black mb-8 leading-tight"
                        >
                            WE'RE NOT JUST A DRINK. <br />
                            <span className="text-gradient">WE'RE AN EVOLUTION.</span>
                        </motion.h2>

                        <p className="text-slate-400 text-lg mb-12">
                            Born from the desire to push human potential, GravityX combines advanced hydration science with artisanal craft. We believe your beverage should do more than just quench thirst—it should fuel your ambition.
                        </p>

                        <div className="space-y-8">
                            {features.map((feat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.2 }}
                                    className="flex gap-6"
                                >
                                    <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center shrink-0">
                                        {feat.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-2">{feat.title}</h4>
                                        <p className="text-slate-500">{feat.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
