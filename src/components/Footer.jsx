import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Github, Linkedin, ArrowUp } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-dark-950 pt-24 pb-12 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 lg:col-span-2">
                        <div className="flex items-center gap-2 mb-8">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-500 to-secondary-500 flex items-center justify-center p-2 shadow-lg shadow-primary-500/20">
                                <div className="w-full h-full border-2 border-white rounded-md" />
                            </div>
                            <span className="text-2xl font-heading font-black tracking-tighter text-white">
                                GRAVITY<span className="text-primary-500">X</span>
                            </span>
                        </div>
                        <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
                            Redefining hydration through science and design. Join us on our mission to fuel the extraordinary within every human.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Twitter, Github, Linkedin].map((Icon, i) => (
                                <motion.a
                                    key={i}
                                    href="#"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    className="w-12 h-12 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white hover:border-primary-500 transition-colors"
                                >
                                    <Icon size={20} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-8">Navigation</h4>
                        <ul className="space-y-4">
                            {['Home', 'Products', 'Our Science', 'Contact', 'Press Kit'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-8">Newsletter</h4>
                        <p className="text-slate-400 mb-6">Stay updated with our latest releases and scientific breakthroughs.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 w-full focus:outline-none focus:border-primary-500 transition-colors"
                            />
                            <button className="bg-primary-500 text-white p-2 rounded-xl hover:bg-primary-600 transition-colors">
                                <ArrowUp className="rotate-90" size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} GravityX Inc. All rights reserved.
                    </div>
                    <div className="flex gap-8 text-sm text-slate-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    </div>
                    <button
                        onClick={scrollToTop}
                        className="w-12 h-12 rounded-full glass border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors group"
                    >
                        <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
