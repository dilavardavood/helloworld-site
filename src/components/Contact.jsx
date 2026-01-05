import React from 'react';
import { Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 relative bg-[#050510] border-t border-[rgba(255,255,255,0.05)]">
            <div className="container max-w-4xl mx-auto">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4">Get In <span className="text-[var(--color-primary)]">Touch</span></h2>
                    <p className="text-[var(--color-text-muted)] px-4">
                        Ready to secure your future? Contact us for a free consultation.
                    </p>
                </div>

                <div className="bg-[rgba(255,255,255,0.02)] p-6 md:p-12 rounded-3xl border border-[rgba(255,255,255,0.05)] backdrop-blur-sm mx-4 sm:mx-0">
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm text-[var(--color-text-muted)] uppercase tracking-wide">Name</label>
                                <input type="text" className="w-full bg-[#0a0a15] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors text-white" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-[var(--color-text-muted)] uppercase tracking-wide">Email</label>
                                <input type="email" className="w-full bg-[#0a0a15] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors text-white" placeholder="john@example.com" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-[var(--color-text-muted)] uppercase tracking-wide">Subject</label>
                            <input type="text" className="w-full bg-[#0a0a15] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors text-white" placeholder="Security Inquiry" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-[var(--color-text-muted)] uppercase tracking-wide">Message</label>
                            <textarea className="w-full bg-[#0a0a15] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 h-32 focus:outline-none focus:border-[var(--color-primary)] transition-colors text-white resize-none" placeholder="Tell us about your requirements..." />
                        </div>

                        <button className="btn-primary w-full flex items-center justify-center gap-2 py-4 mt-4">
                            Send Message
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
