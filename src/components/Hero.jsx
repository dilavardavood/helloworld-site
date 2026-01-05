import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Shield } from 'lucide-react';
import { featureFlags } from '../config/featureFlags';

const Hero = () => {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-transparent to-[#050510] z-10" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_0%,_transparent_30%)] opacity-10 blur-3xl animate-pulse" />

                {/* Grid Effect */}
                <div
                    className="absolute inset-0 z-0 opacity-[0.15]"
                    style={{
                        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
                        backgroundSize: '60px 60px',
                        transform: 'perspective(1000px) rotateX(60deg) translateY(-200px) scale(2)',
                    }}
                />
            </div>

            <div className="container relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-24">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="flex-[1.2] text-center lg:text-left"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 md:mb-8 border border-white/10 rounded-full bg-white/5 text-[var(--color-primary)] text-xs font-bold uppercase tracking-[0.2em]"
                        >
                            <Shield size={14} className="animate-pulse" />
                            <span>Future-Ready Security Systems</span>
                        </motion.div>

                        <h1 className="text-3xl sm:text-5xl md:text-6xl xl:text-8xl font-black mb-6 md:mb-8 leading-[1.1] font-['Orbitron']">
                            Protecting <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-white">Your World</span>
                        </h1>

                        <p className="text-white/60 text-base md:text-xl mb-8 md:mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light px-4 md:px-0">
                            High-caliber CCTV surveillance, smart automation, and integrated security solutions designed for modern homes and futuristic enterprises.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 md:gap-5 justify-center lg:justify-start px-6 sm:px-0">
                            <a href="#products" className="btn-primary group flex items-center gap-3 justify-center text-sm px-8 py-4">
                                Explore Products
                                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                            {featureFlags.showContactSection && (
                                <a href="#contact" className="px-8 py-4 border border-white/10 text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm uppercase tracking-widest font-['Orbitron'] flex items-center justify-center">
                                    Contact Sales
                                </a>
                            )}
                        </div>
                    </motion.div>

                    {/* Visual/Image Section */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                        className="flex-1 w-full max-w-sm md:max-w-lg lg:max-w-none relative"
                    >
                        {/* Glowing platform */}
                        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-10 bg-[var(--color-primary)] rounded-full blur-[60px] opacity-20" />

                        <div className="relative z-10 w-full aspect-square md:aspect-video lg:aspect-square bg-gradient-to-br from-white/10 to-transparent backdrop-blur-md border border-white/10 rounded-[2rem] flex items-center justify-center p-4 md:p-12 overflow-hidden group shadow-2xl">
                            <motion.img
                                src="/assets/brand-2.png"
                                alt="Security Camera"
                                className="w-full h-full object-contain filter drop-shadow-[0_20px_50px_rgba(255,204,153,0.3)] transition-transform duration-700 group-hover:scale-105"
                                animate={{ y: [0, -15, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            />

                            {/* Decorative elements */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-secondary)]/10 blur-3xl rounded-full" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[var(--color-primary)]/10 blur-3xl rounded-full" />
                        </div>

                        {/* Status Floaties */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1 }}
                            className="absolute -top-5 right-2 md:right-10 bg-[#0a0a15] p-3 md:p-5 rounded-2xl border border-white/10 flex items-center gap-3 md:gap-4 shadow-2xl backdrop-blur-sm"
                        >
                            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                                <Shield className="w-5 h-5 md:w-6 md:h-6" />
                            </div>
                            <div>
                                <p className="text-[8px] md:text-[10px] uppercase tracking-widest text-white/40 mb-1">Live Status</p>
                                <p className="text-xs md:text-sm font-bold text-green-400">System Secure</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
