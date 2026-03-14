import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, ArrowRight } from 'lucide-react';

const products = [
    {
        id: 1,
        name: "Azure Mist",
        tagline: "Turquoise Bliss",
        price: "$12.00",
        image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2114&auto=format&fit=crop",
        color: "from-cyan-500/20 to-blue-500/20"
    },
    {
        id: 2,
        name: "Crimson Flow",
        tagline: "Vitality Boost",
        price: "$14.00",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=2048&auto=format&fit=crop",
        color: "from-rose-500/20 to-purple-500/20"
    },
    {
        id: 3,
        name: "Solar Flare",
        tagline: "Energy Infusion",
        price: "$10.00",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2070&auto=format&fit=crop",
        color: "from-amber-500/20 to-orange-500/20"
    },
    {
        id: 4,
        name: "Midnight Brew",
        tagline: "Focus & Clarity",
        price: "$15.00",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop",
        color: "from-indigo-500/20 to-slate-500/20"
    }
];

const FeaturedDrinks = () => {
    return (
        <section id="products" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-4xl md:text-6xl font-black mb-4"
                        >
                            CRAFTED FOR <br />
                            <span className="text-gradient">THE CURIOUS.</span>
                        </motion.h2>
                        <p className="text-slate-400 max-w-md">
                            Each beverage is a masterpiece of molecular mixology, designed to defy expectations and elevate your state of mind.
                        </p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="flex gap-4"
                    >
                        <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                            <ArrowRight size={20} className="rotate-180" />
                        </button>
                        <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors text-primary-500">
                            <ArrowRight size={20} />
                        </button>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product, idx) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative"
                        >
                            <div className={`relative aspect-[3/4] rounded-3xl overflow-hidden bg-gradient-to-br ${product.color} border border-white/10`}>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover mix-blend-overlay group-hover:scale-110 transition-transform duration-700"
                                />

                                {/* Overlay Controls */}
                                <div className="absolute inset-0 p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent">
                                    <div className="flex justify-end">
                                        <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:text-rose-500 transition-colors">
                                            <Heart size={20} />
                                        </button>
                                    </div>
                                    <button className="w-full py-3 glass rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-500 transition-colors">
                                        <ShoppingCart size={18} />
                                        Add to Cart
                                    </button>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-bold">{product.name}</h3>
                                    <p className="text-slate-500 text-sm">{product.tagline}</p>
                                </div>
                                <div className="text-xl font-black text-primary-500">{product.price}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedDrinks;
