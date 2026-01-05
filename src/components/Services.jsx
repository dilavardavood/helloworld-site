import React from 'react';
import { motion } from 'framer-motion';
import { Cctv, Lock, Cpu, Wifi, ShieldAlert } from 'lucide-react';

const services = [
    {
        icon: <Cctv size={32} />,
        title: "Advanced CCTV",
        desc: "High-definition surveillance with night vision and AI motion detection."
    },
    {
        icon: <Lock size={32} />,
        title: "Smart Locks",
        desc: "Biometric and remote-access entry systems for ultimate control."
    },
    {
        icon: <Cpu size={32} />,
        title: "Automation",
        desc: "Integrated smart home and office automation for efficiency."
    },
    {
        icon: <ShieldAlert size={32} />,
        title: "Intrusion Alarms",
        desc: "Instant alerts and police dispatch integration."
    },
    {
        icon: <Wifi size={32} />,
        title: "Remote Monitoring",
        desc: "24/7 access to your security feed from anywhere in the world."
    }
];

const Services = () => {
    return (
        <section id="services" className="py-20 relative bg-[#050510]">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 md:mb-20"
                >
                    <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter">Our <span className="text-[var(--color-primary)]">Services</span></h2>
                    <p className="text-white/50 max-w-2xl mx-auto text-lg font-light leading-relaxed px-4">
                        Comprehensive security solutions tailored to your specific needs. From futuristic installation to reliable maintenance.
                    </p>
                </motion.div>

                <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} service={service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const ServiceCard = ({ service, index }) => {
    // We'll use a local state or just responsive classes to handle the "mobile" look
    // On grids of 3, we definitely need the compact look.
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] p-4 md:p-8 rounded-xl md:rounded-2xl hover:border-[var(--color-primary)] hover:bg-[rgba(255,204,153,0.05)] transition-all duration-300 group h-full flex flex-col"
        >
            <div className="mb-3 md:mb-6 p-2 md:p-4 bg-[rgba(255,255,255,0.05)] rounded-full w-fit text-[var(--color-primary)] group-hover:scale-110 transition-transform duration-300">
                {React.cloneElement(service.icon, { size: 20, className: "md:w-8 md:h-8" })}
            </div>
            <h3 className="font-bold mb-1.5 md:mb-3 group-hover:text-[var(--color-primary)] transition-colors text-[10px] sm:text-xs md:text-xl leading-tight">{service.title}</h3>
            <p className="text-[var(--color-text-muted)] leading-relaxed text-[8px] sm:text-[10px] md:text-base line-clamp-3 md:line-clamp-none">
                {service.desc}
            </p>
        </motion.div>
    );
};

export default Services;
