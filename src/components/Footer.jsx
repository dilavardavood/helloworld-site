import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { featureFlags } from '../config/featureFlags';


const Footer = () => {
    return (
        <footer className="bg-[#020205] border-t border-[rgba(255,255,255,0.05)] pt-12 pb-6">
            <div className="container grid md:grid-cols-4 gap-10 md:gap-8 mb-12 md:mb-8">
                {/* Brand Info */}
                <div className="md:col-span-1 flex flex-col items-center md:items-start text-center md:text-left">
                    <div className="flex items-center gap-2 mb-4">
                        <img src="/assets/main-logo.png" alt="Hello-World Logo" className="h-8 object-contain" />
                        <span className="font-['Orbitron'] text-[var(--color-primary)] font-bold text-lg md:text-xl">
                            HELLO-WORLD
                        </span>
                    </div>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed max-w-sm">
                        Providing top-tier CCTV and security automation solutions for a safer tomorrow. Future-ready protection for your home and business.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                    <ul className="flex flex-col gap-2 text-sm text-[var(--color-text-muted)]">
                        <li><a href="#" className="hover:text-[var(--color-primary)] transition-colors">Home</a></li>
                        <li><a href="#services" className="hover:text-[var(--color-primary)] transition-colors">Services</a></li>
                        <li><a href="#products" className="hover:text-[var(--color-primary)] transition-colors">Products</a></li>
                        {featureFlags.showContactSection && <li><a href="#contact" className="hover:text-[var(--color-primary)] transition-colors">Contact</a></li>}
                    </ul>

                </div>

                {/* Contact Info */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <h4 className="text-lg font-bold mb-4">Contact Us</h4>
                    <ul className="flex flex-col gap-4 text-sm text-[var(--color-text-muted)]">
                        <li className="flex items-center gap-3 justify-center md:justify-start">
                            <MapPin size={16} className="text-[var(--color-primary)] shrink-0" />
                            <span>Thriprayar, Thrissur , Kerala</span>
                        </li>
                        <li className="flex items-start gap-3 justify-center md:justify-start">
                            <Phone size={16} className="text-[var(--color-primary)] mt-1 shrink-0" />
                            <span className="text-left md:text-left">+91 9272581421, +91 8075749351</span>
                        </li>
                        <li className="flex items-center gap-3 justify-center md:justify-start">
                            <Mail size={16} className="text-[var(--color-primary)] shrink-0" />
                            <span>helloworldsolutions2024@gmail.com</span>
                        </li>
                    </ul>
                </div>

                {/* Newsletter/Social */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <h4 className="text-lg font-bold mb-4">Follow Us</h4>
                    <div className="flex gap-4">
                        <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-[var(--color-primary)] hover:text-black transition-all">
                            <Facebook size={20} />
                        </a>
                        <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-[var(--color-primary)] hover:text-black transition-all">
                            <Twitter size={20} />
                        </a>
                        <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-[var(--color-primary)] hover:text-black transition-all">
                            <Instagram size={20} />
                        </a>
                    </div>
                </div>
            </div>

            <div className="container border-t border-[rgba(255,255,255,0.05)] pt-6 text-center text-xs text-[var(--color-text-muted)]">
                © {new Date().getFullYear()} Hello-World Solutions. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
