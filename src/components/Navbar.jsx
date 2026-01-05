import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { featureFlags } from '../config/featureFlags';


const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'Home', href: '#' },
        { name: 'Services', href: '#services' },
        { name: 'Products', href: '#products' },
        ...(featureFlags.showContactSection ? [{ name: 'Contact', href: '#contact' }] : []),
    ];


    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-[#050510]/90 backdrop-blur-lg border-b border-white/10 h-20 flex items-center">
            <div className="container flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="bg-white/5 p-1.5 rounded-lg border border-white/10">
                        <img src="/assets/main-logo.png" alt="Hello-World Logo" className="h-8 w-auto object-contain" />
                    </div>
                    <span className="font-['Orbitron'] text-[var(--color-primary)] font-bold text-lg md:text-xl tracking-tight">
                        HELLO-WORLD
                    </span>
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-10">
                    {links.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                className="text-xs lg:text-sm uppercase tracking-[0.2em] font-medium text-white/70 hover:text-[var(--color-primary)] transition-all duration-300 relative group"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[var(--color-primary)] transition-all duration-300 group-hover:w-full"></span>
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Cta / Mobile Menu Button */}
                <div className="flex items-center gap-4">
                    <button className="hidden lg:block px-5 py-2 border border-[var(--color-primary)] text-[var(--color-primary)] text-xs font-['Orbitron'] uppercase tracking-widest hover:bg-[var(--color-primary)] hover:text-black transition-all">
                        Get Started
                    </button>
                    <button
                        className="md:hidden text-white/80 hover:text-[var(--color-primary)] focus:outline-none p-2"
                        onClick={toggleMenu}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="absolute top-20 left-0 w-full bg-[#050510] border-b border-white/10 md:hidden flex flex-col items-center py-8 gap-8 shadow-2xl overflow-hidden"
                >
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="text-lg uppercase tracking-[0.3em] text-white/80 hover:text-[var(--color-primary)] transition-colors duration-300 font-['Orbitron']"
                        >
                            {link.name}
                        </a>
                    ))}
                    <button className="px-8 py-3 bg-[var(--color-primary)] text-black text-sm font-['Orbitron'] uppercase tracking-widest font-bold">
                        Get Started
                    </button>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
