import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useBooking } from './BookingContext';
import { SERVICES } from '../constants';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const benefits = [
    { title: 'Treats Root Cause', desc: 'We go beyond surface symptoms to identify and heal the underlying emotional & physiological triggers.' },
    { title: 'No Harmful Side Effects', desc: 'All our homeopathic remedies are prepared in refined dilutions, completely safe for all age groups.' },
    { title: 'Personalised to You', desc: 'Every treatment plan is uniquely designed based on your physical, mental, and emotional profile.' },
    { title: 'Long-Lasting Results', desc: 'Our approach repairs the foundations of health for sustained wellness, not temporary relief.' },
];


const Services = () => {
    const { openBooking } = useBooking();

    return (
        <section id="services" className="relative overflow-hidden bg-white">

            {/* ── HERO ─────────────────────────────────────────────── */}
            <div
                className="relative py-16 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=1600&q=80')",
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white" />
                {['🌸', '🌺', '🌼', '🌻', '🌹'].map((f, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-4xl select-none pointer-events-none"
                        style={{ left: `${8 + i * 18}%`, top: `${20 + (i % 2) * 25}%` }}
                        animate={{ y: [0, -15, 0], rotate: [0, 8, -8, 0] }}
                        transition={{ duration: 5 + i * 0.8, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        {f}
                    </motion.div>
                ))}
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="bg-white/10 backdrop-blur-md p-8 md:p-10 rounded-[3rem] inline-block w-full max-w-4xl mx-auto shadow-2xl shadow-black/5 border border-white/20">
                        <motion.p
                            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                            className="text-slate-900 font-bold tracking-[0.2em] uppercase mb-4 text-xs sm:text-sm"
                        >
                            What We Offer
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
                            className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6"
                        >
                            Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-rose-400">Holistic</span> Care
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                            className="text-lg md:text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed"
                        >
                            We provide personalized homeopathic care focused on treating the root cause and restoring long-term balance and wellness.
                        </motion.p>
                    </div>
                </div>
            </div>

            {/* ── SERVICE CARDS ────────────────────────────────────── */}
            <div
                className="py-12 relative bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/services-bg.png')" }}
            >
                <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px]" />
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {SERVICES.map((service) => (
                            <motion.div
                                key={service.id}
                                variants={fadeUp}
                                whileHover={{ y: -6 }}
                                className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-full -mr-16 -mt-8 transition-transform group-hover:scale-[2.5] duration-1000 opacity-50" />
                                <div className="relative z-10">
                                    <div className="mb-8 relative">
                                        <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                                            {service.image ? (
                                                <img 
                                                    src={service.image} 
                                                    alt={service.title} 
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-primary-100 flex items-center justify-center text-primary-600">
                                                    {service.icon}
                                                </div>
                                            )}
                                        </div>
                                        {/* Floating Accent */}
                                        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-xl shadow-md flex items-center justify-center text-primary-500 transform transition-all duration-500 group-hover:translate-x-1 group-hover:translate-y-1">
                                            {service.icon}
                                        </div>
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-900 mb-4 capitalize leading-tight group-hover:text-primary-600 transition-colors">{service.title}</h4>
                                    <p className="text-slate-600 mb-8 leading-relaxed text-sm lg:text-base">{service.description}</p>
                                    <button 
                                        onClick={() => openBooking(service.title, 'Contact for Pricing')}
                                        className="inline-flex items-center gap-2 text-primary-600 font-bold group-hover:gap-3 transition-all"
                                    >
                                        <span className="border-b-2 border-primary-100 group-hover:border-primary-500 transition-colors">Book Consultation</span>
                                        <ArrowRight size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>





        </section>
    );
};

export default Services;
