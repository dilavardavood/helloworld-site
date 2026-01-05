import React from 'react';
import { motion } from 'framer-motion';

const products = [
    {
        id: 1,
        name: "Hawk-Eye 4K",
        category: "CCTV Camera",
        image: "/assets/products/cctv-4k.png"
    },
    {
        id: 2,
        name: "SecureGate Pro",
        category: "Smart Biometric Lock",
        image: "/assets/products/smart-lock.png"
    },
    {
        id: 3,
        name: "Sentinel Hub",
        category: "Security Hub",
        image: "/assets/products/control-hub.png"
    },
    {
        id: 4,
        name: "NightWatch 360",
        category: "Outdoor Surveillance",
        image: "/assets/products/dome-camera.png"
    }
];

const Products = () => {
    return (
        <section id="products" className="py-16 md:py-20 bg-[#020205]">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 md:mb-16 gap-6 md:gap-8"
                >
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black mb-3 md:mb-4 uppercase tracking-tighter">Explore <span className="text-[var(--color-primary)]">Products</span></h2>
                        <p className="text-white/50 text-base md:text-lg font-light max-w-md mx-auto md:mx-0">Next-generation technology for uncompromised safety.</p>
                    </div>
                    <button className="text-[var(--color-primary)] border-b-2 border-[var(--color-primary)]/30 pb-1 hover:border-[var(--color-primary)] hover:text-white transition-all text-xs md:text-sm font-['Orbitron'] uppercase tracking-widest py-2">
                        View All Catalog
                    </button>
                </motion.div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {products.map((product) => (
                        <motion.div
                            key={product.id}
                            whileHover={{ y: -10 }}
                            className="bg-[rgba(255,255,255,0.02)] rounded-2xl overflow-hidden group shadow-lg shadow-black/50 border border-white/5 flex flex-col h-full"
                        >
                            <div className="h-40 md:h-64 bg-[#0a0a15] p-4 md:p-6 flex items-center justify-center relative shrink-0">
                                <div className="absolute inset-0 bg-gradient-to-t from-[#000] to-transparent opacity-0 group-hover:opacity-40 transition-opacity" />
                                <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="p-4 md:p-6 flex flex-col flex-grow">
                                <span className="text-[10px] md:text-xs text-[var(--color-text-muted)] uppercase tracking-wider">{product.category}</span>
                                <h3 className="text-sm md:text-lg font-bold mt-1 md:mt-2 group-hover:text-[var(--color-primary)] transition-colors leading-tight">{product.name}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;
