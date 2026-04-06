import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useBooking } from './BookingContext';

const DiscoveryCTA = () => {
    const { openBooking } = useBooking();
    return (
        <section className="relative py-12 overflow-hidden">
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-700 via-rose-600 to-primary-800" />
            
            {/* Decorative Overlay */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-300 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-5xl mx-auto">
                    <div className="grid lg:grid-cols-12 gap-6 items-center">
                        
                        {/* Content Side */}
                        <div className="lg:col-span-8 text-center lg:text-left">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white/90 text-sm font-medium mb-8"
                            >
                                <Sparkles size={16} className="text-rose-300" />
                                <span>Healing Starts Here</span>
                            </motion.div>

                            <motion.h2
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7 }}
                                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6"
                            >
                                Your Body Is Not Your Enemy. <br />
                                <span className="text-rose-200 italic">It's Asking For Help.</span>
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.1 }}
                                className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed"
                            >
                                Take the first step today. A single 60-minute session could change everything 
                                you thought you knew about your health — and yourself.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                            >
                                <button 
                                    onClick={() => openBooking('Discovery Session', '₹1,500')}
                                    className="group relative bg-white text-primary-700 font-bold py-5 px-10 rounded-2xl shadow-xl hover:shadow-white/20 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden text-lg"
                                >
                                    <span className="relative z-10">BOOK DISCOVERY SESSION — ₹1,500</span>
                                    <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-white via-rose-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </button>

                                <button 
                                    onClick={() => {
                                        const el = document.getElementById('choose-journey');
                                        if (el) {
                                            el.scrollIntoView({ behavior: 'smooth' });
                                        } else {
                                            window.location.hash = '#/appointment';
                                        }
                                    }}
                                    className="bg-white/10 backdrop-blur-md text-white font-bold py-5 px-10 rounded-2xl border border-white/30 hover:bg-white/20 transition-all duration-300 text-lg"
                                >
                                    VIEW ALL PROGRAMS
                                </button>
                            </motion.div>
                        </div>

                        {/* Feature Pillar Side (Hidden on Mobile) */}
                        <div className="lg:col-span-4 hidden lg:block">
                            <motion.div 
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="space-y-6"
                            >
                                {[
                                    'Safe & Natural',
                                    'Scientifically Backed',
                                    'Emotionally Intelligent',
                                    '18+ Years Legacy'
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 text-white/90 bg-white/5 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
                                        <div className="w-10 h-10 rounded-full bg-rose-400/20 flex items-center justify-center text-rose-300">
                                            <CheckCircle2 size={20} />
                                        </div>
                                        <span className="font-semibold tracking-wide uppercase text-xs">{item}</span>
                                    </div>
                                ))}
                            </motion.div>
                        </div>
                    </div>

                    {/* Mobile Footer Tags */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="lg:hidden mt-8 flex flex-wrap justify-center gap-4"
                    >
                        {['Safe', 'Natural', 'Scientifically Backed', 'Emotionally Intelligent'].map((tag, i) => (
                            <span key={i} className="text-white/60 text-xs font-bold tracking-widest uppercase py-2 px-4 border border-white/10 rounded-lg">
                                {tag}
                            </span>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default DiscoveryCTA;
