import React from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="glass-dark rounded-[40px] p-8 md:p-16 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 blur-[100px] -mr-48 -mt-48" />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-black mb-8">
                                LET'S START A <br />
                                <span className="text-gradient">NEW VISION.</span>
                            </h2>
                            <p className="text-slate-400 text-lg mb-12">
                                Questions about our molecular technology or looking for a wholesale partnership? Our team is ready to assist you.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4 text-slate-300">
                                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                                        <MapPin size={20} className="text-primary-500" />
                                    </div>
                                    <span>101 Gravity Blvd, Neo City, 2077</span>
                                </div>
                                <div className="flex items-center gap-4 text-slate-300">
                                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                                        <Phone size={20} className="text-primary-500" />
                                    </div>
                                    <span>+1 (555) 000-GRAVITY</span>
                                </div>
                                <div className="flex items-center gap-4 text-slate-300">
                                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                                        <Mail size={20} className="text-primary-500" />
                                    </div>
                                    <span>hello@gravityx.com</span>
                                </div>
                            </div>
                        </div>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary-500 transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary-500 transition-colors"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
                                <textarea
                                    rows="4"
                                    placeholder="Tell us about your project..."
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                                ></textarea>
                            </div>
                            <button className="btn-primary w-full py-5 flex items-center justify-center gap-3">
                                Send Message
                                <Send size={20} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
