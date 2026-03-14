import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingCart, Search, Moon, Sun } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isDark, setIsDark] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => {
        setIsDark(!isDark);
        document.documentElement.classList.toggle('light');
    };

    const navLinks = [
        { name: 'Products', href: '#products' },
        { name: 'Story', href: '#about' },
        { name: 'Experience', href: '#' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'py-3 glass-dark shadow-2xl backdrop-blur-xl' : 'py-6 bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 cursor-pointer"
                >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-500 to-secondary-500 flex items-center justify-center p-2 shadow-lg shadow-primary-500/20">
                        <div className="w-full h-full border-2 border-white rounded-md animate-pulse-slow" />
                    </div>
                    <span className="text-2xl font-heading font-black tracking-tighter transition-colors text-white light:text-slate-900">
                        GRAVITY<span className="text-primary-500">X</span>
                    </span>
                </motion.div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link, i) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group light:text-slate-600 light:hover:text-slate-900"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-300 group-hover:w-full" />
                        </motion.a>
                    ))}
                </div>

                {/* Action Icons */}
                <div className="flex items-center gap-4">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={toggleTheme}
                        className="p-2 cursor-pointer text-slate-300 hover:text-primary-500 transition-colors light:text-slate-600"
                    >
                        {isDark ? <Sun size={22} /> : <Moon size={22} />}
                    </motion.button>

                    <div className="hidden sm:flex items-center gap-4">
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="p-2 cursor-pointer text-slate-300 hover:text-primary-500 transition-colors light:text-slate-600"
                        >
                            <Search size={22} />
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="p-2 cursor-pointer text-slate-300 hover:text-primary-500 transition-colors relative light:text-slate-600"
                        >
                            <ShoppingCart size={22} />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-accent-500 rounded-full" />
                        </motion.div>
                    </div>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 text-white light:text-slate-900"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-full left-0 w-full glass-dark py-8 px-6 border-t border-white/10"
                    >
                        <div className="flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-2xl font-heading font-bold text-white hover:text-primary-500 transition-colors light:text-slate-900"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <button className="btn-primary w-full mt-4">
                                Shop Collection
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
