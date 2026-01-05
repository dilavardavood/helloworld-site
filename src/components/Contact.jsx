import React, { useState, useRef } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { emailConfig } from '../config/emailConfig';

const Contact = () => {
    const form = useRef();
    const [isSending, setIsSending] = useState(false);
    const [status, setStatus] = useState(null); // 'success', 'error'

    const handleSend = async (e) => {
        e.preventDefault();

        if (emailConfig.SERVICE_ID === 'YOUR_SERVICE_ID') {
            alert('Please configure your EmailJS credentials in src/config/emailConfig.js');
            return;
        }

        setIsSending(true);
        setStatus(null);

        try {
            await emailjs.sendForm(
                emailConfig.SERVICE_ID,
                emailConfig.TEMPLATE_ID,
                form.current,
                emailConfig.PUBLIC_KEY
            );
            setStatus('success');
            form.current.reset();
        } catch (error) {
            console.error('EmailJS Error:', error);
            setStatus('error');
        } finally {
            setIsSending(false);
            // Clear status after 5 seconds
            setTimeout(() => setStatus(null), 5000);
        }
    };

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
                    <form ref={form} className="space-y-6" onSubmit={handleSend}>
                        {/* Hidden field for to_name in the template */}
                        <input type="hidden" name="to_name" value="Hello-World Solutions Team" />

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm text-[var(--color-text-muted)] uppercase tracking-wide">Name</label>
                                <input
                                    name="from_name"
                                    type="text"
                                    required
                                    className="w-full bg-[#0a0a15] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors text-white"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-[var(--color-text-muted)] uppercase tracking-wide">Email</label>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    className="w-full bg-[#0a0a15] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors text-white"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm text-[var(--color-text-muted)] uppercase tracking-wide">Phone Number</label>
                                <input
                                    name="phone"
                                    type="tel"
                                    required
                                    className="w-full bg-[#0a0a15] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors text-white"
                                    placeholder="+91 00000 00000"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-[var(--color-text-muted)] uppercase tracking-wide">Subject</label>
                                <input
                                    name="subject"
                                    type="text"
                                    required
                                    className="w-full bg-[#0a0a15] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors text-white"
                                    placeholder="Security Inquiry"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-[var(--color-text-muted)] uppercase tracking-wide">Message</label>
                            <textarea
                                name="message"
                                required
                                className="w-full bg-[#0a0a15] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 h-32 focus:outline-none focus:border-[var(--color-primary)] transition-colors text-white resize-none"
                                placeholder="Tell us about your requirements..."
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSending}
                            className={`btn-primary w-full flex items-center justify-center gap-2 py-4 mt-4 transition-all ${isSending ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {isSending ? (
                                <>Sending...</>
                            ) : status === 'success' ? (
                                <><CheckCircle size={18} /> Message Sent!</>
                            ) : status === 'error' ? (
                                <><AlertCircle size={18} /> Error Sending</>
                            ) : (
                                <>
                                    Send Message
                                    <Send size={18} />
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
