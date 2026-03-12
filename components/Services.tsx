import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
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

const faqs = [
    { q: 'Is homeopathy safe for children?', a: 'Absolutely. Homeopathic remedies are gentle, non-toxic, and highly effective for children and infants.' },
    { q: 'How soon will I see results?', a: 'Acute conditions often respond within days. Chronic conditions require a deeper healing process over weeks to months.' },
    { q: 'Can I take homeopathy alongside conventional medicine?', a: 'Yes. Homeopathy complements conventional treatments and can often reduce dependency on pharmaceutical drugs over time.' },
];

const Services = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <section id="services" className="relative overflow-hidden bg-white">

            {/* ── HERO ─────────────────────────────────────────────── */}
            <div
                className="relative py-28 bg-cover bg-center"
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
                    <motion.p
                        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                        className="text-primary-500 font-semibold tracking-widest uppercase mb-3"
                    >
                        What We Offer
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight"
                    >
                        Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-rose-400">Holistic</span> Care
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                        className="mt-6 text-lg text-slate-600 max-w-xl mx-auto"
                    >
                        We provide personalized homeopathic care focused on treating the root cause and restoring long-term balance and wellness.
                    </motion.p>
                </div>
            </div>

            {/* ── SERVICE CARDS ────────────────────────────────────── */}
            <div
                className="py-24 relative bg-cover bg-center bg-no-repeat"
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
                                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700" />
                                <div className="relative z-10">
                                    <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300">
                                        {service.icon}
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-900 mb-3 capitalize">{service.title}</h4>
                                    <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                                    <button className="flex items-center gap-1 text-primary-600 font-medium group-hover:gap-2 transition-all">
                                        Learn More <ArrowRight size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* ── WHY OUR APPROACH ─────────────────────────────────── */}
            <div
                className="py-24 relative bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1490750967868-88df5691cc1c?auto=format&fit=crop&w=1600&q=80')",
                }}
            >
                <div className="absolute inset-0 bg-slate-50/90" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">Why Our Approach</h2>
                        <h3 className="text-4xl font-bold text-slate-900">The Benefits of Holistic Homeopathy</h3>
                    </div>
                    <motion.div
                        variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
                        className="grid md:grid-cols-2 gap-8"
                    >
                        {benefits.map((b, i) => (
                            <motion.div
                                key={i} variants={fadeUp}
                                className="flex gap-5 items-start bg-white p-7 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                            >
                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-rose-400 flex items-center justify-center text-white font-bold text-lg">
                                    {i + 1}
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-slate-900 mb-2">{b.title}</h4>
                                    <p className="text-slate-500 leading-relaxed">{b.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* ── BANNER ───────────────────────────────────────────── */}
            <div className="py-20 bg-gradient-to-r from-primary-600 to-rose-500 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 text-8xl flex gap-12 items-center justify-center flex-wrap pointer-events-none select-none">
                    {['🌸', '🌺', '🌼', '🌹', '🌻', '🌸'].map((f, i) => <span key={i}>{f}</span>)}
                </div>
                <div className="container mx-auto px-4 text-center text-white relative z-10">
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="text-4xl font-bold mb-4"
                    >
                        Ready to Begin Your Healing Journey?
                    </motion.h3>
                    <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
                        Book a personalised consultation with Dr. Shweta Dubey today and take the first step toward lasting wellness.
                    </p>
                    <motion.a
                        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                        href="#appointment"
                        className="inline-block bg-white text-primary-600 font-bold py-4 px-10 rounded-full shadow-lg text-lg hover:bg-primary-50 transition-colors"
                    >
                        Book Appointment
                    </motion.a>
                </div>
            </div>

            {/* ── FAQ ──────────────────────────────────────────────── */}
            <div
                className="py-24 relative bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80')",
                }}
            >
                <div className="absolute inset-0 bg-white/88" />
                <div className="container mx-auto px-4 max-w-3xl relative z-10">
                    <div className="text-center mb-12">
                        <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">FAQ</h2>
                        <h3 className="text-4xl font-bold text-slate-900">Common Questions</h3>
                    </div>
                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
                            >
                                <button
                                    className="w-full flex justify-between items-center px-7 py-5 text-left font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                >
                                    {faq.q}
                                    <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
                                        <ChevronDown size={20} className="text-primary-500" />
                                    </motion.div>
                                </button>
                                <AnimatePresence>
                                    {openFaq === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
                                        >
                                            <p className="px-7 pb-5 text-slate-600 leading-relaxed">{faq.a}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
