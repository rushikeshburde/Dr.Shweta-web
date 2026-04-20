import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Target, Heart } from 'lucide-react';
import { useBooking } from './BookingContext';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.2 } },
};

const methodSteps = [
    {
        title: 'Your Doctor',
        subtitle: 'Clinical Precision',
        description: 'I investigate your full clinical picture, identify your condition and prescribe safe, proven homeopathic medicines — tailored specifically to your unique mind-body constitution after 18+ years of practice.',
        icon: <Stethoscope className="w-10 h-10" />,
        color: 'from-blue-500 to-cyan-400',
        bgColor: 'from-blue-50 to-cyan-50',
    },
    {
        title: 'Your Coach',
        subtitle: 'Guided Transformation',
        description: 'I work with you to identify the emotional conflicts, stress patterns and life situations that silently created your illness — and guide you to process, release and rise above them through proven coaching tools and NLP.',
        icon: <Target className="w-10 h-10" />,
        color: 'from-amber-500 to-orange-400',
        bgColor: 'from-amber-50 to-orange-50',
    },
    {
        title: 'Your Healer',
        subtitle: 'Inner Peace Restored',
        description: 'I hold space for the parts of you that are exhausted, unheard and disconnected — helping you rebuild a peaceful, healthy inner environment from which true and lasting transformation becomes possible.',
        icon: <Heart className="w-10 h-10" />,
        color: 'from-rose-500 to-pink-400',
        bgColor: 'from-rose-50 to-pink-50',
    },
];

const WhatMakesThisDifferent = () => {
    const { openBooking } = useBooking();
    return (
        <section id="what-makes-different" className="relative overflow-hidden bg-white">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-primary-50" />
                
                <motion.div
                    className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-rose-200/20 to-primary-200/20 blur-3xl"
                    style={{ top: '-50px', right: '-50px' }}
                    animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                />
                
                <motion.div
                    className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-blue-200/20 to-cyan-200/20 blur-3xl"
                    style={{ bottom: '-50px', left: '-50px' }}
                    animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />

                {['✨', '💫', '🌟'].map((emoji, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-2xl select-none pointer-events-none opacity-30"
                        style={{
                            left: `${20 + i * 25}%`,
                            top: `${15 + (i % 2) * 70}%`,
                        }}
                        animate={{
                            y: [0, -40, 0],
                            rotate: [0, 15, -15, 0],
                        }}
                        transition={{
                            duration: 7 + i * 0.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    >
                        {emoji}
                    </motion.div>
                ))}
            </div>

            <div className="relative z-10 py-12 md:py-16">
                <div className="container mx-auto px-4">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="max-w-4xl mx-auto text-center mb-8"
                    >
                        <motion.h2
                            className="text-sm md:text-base font-semibold text-primary-600 uppercase tracking-widest mb-4"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            The Difference
                        </motion.h2>
                        
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                            <span className="block">WHAT MAKES THIS</span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-rose-500">
                                DIFFERENT
                            </span>
                        </h2>
                        
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '80px' }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="h-1 bg-gradient-to-r from-primary-500 to-rose-500 mx-auto mb-8"
                        />
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="max-w-3xl mx-auto text-center mb-10"
                    >
                        <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-800 mb-8 leading-relaxed">
                            <span className="block text-slate-900 mb-2">Not Just a Doctor. Not Just a Coach.</span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-rose-500 to-primary-500">
                                All Three — Working For You.
                            </span>
                        </h3>
                        
                        <p className="text-lg text-slate-600 leading-relaxed">
                            At Dr. Shweta's Holistic Healing Hub, your healing is never one-dimensional. You receive clinical expertise, transformational coaching and deep emotional healing — all in one place.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="max-w-3xl mx-auto text-center mb-12 bg-gradient-to-r from-primary-50 to-rose-50 p-8 md:p-12 rounded-3xl border border-primary-100"
                    >
                        <h3 className="text-3xl md:text-4xl font-bold text-slate-900">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-rose-500">
                                Science
                            </span>
                            {' . '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-500">
                                Coaching
                            </span>
                            {' . '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-500">
                                Soul
                            </span>
                        </h3>
                        <p className="text-xl text-slate-700 mt-4 font-semibold">
                            All three, working together for you.
                        </p>
                    </motion.div>

                    <div className="mb-12">
                        <motion.h3
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, margin: '-100px' }}
                            className="text-center text-sm md:text-base font-semibold text-primary-600 uppercase tracking-widest mb-12"
                        >
                            The Method
                        </motion.h3>

                        <motion.div
                            variants={stagger}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, margin: '-100px' }}
                            className="grid md:grid-cols-3 gap-8"
                        >
                            {methodSteps.map((step, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeUp}
                                    whileHover={{ y: -12, boxShadow: '0 30px 60px rgba(0,0,0,0.12)' }}
                                    className="group relative overflow-hidden rounded-3xl bg-white border border-slate-100 transition-all duration-300"
                                >
                                    <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-br ${step.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />

                                    <motion.div
                                        className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                                        animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
                                        transition={{ duration: 8, repeat: Infinity }}
                                    />

                                    <div className="relative z-10 p-8 md:p-10 h-full flex flex-col">
                                        <motion.div
                                            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                                            animate={{ y: [0, -8, 0] }}
                                            transition={{ duration: 3, repeat: Infinity }}
                                        >
                                            {step.icon}
                                        </motion.div>

                                        <h4 className="text-lg font-bold text-slate-900 mb-2">
                                            {step.title}
                                        </h4>

                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: '100%' }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                                            className={`h-1 bg-gradient-to-r ${step.color} mb-4 rounded-full`}
                                        />
                                        <h5 className={`text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r ${step.color} mb-6`}>
                                            {step.subtitle}
                                        </h5>

                                        <p className="text-slate-600 leading-relaxed flex-grow">
                                            {step.description}
                                        </p>

                                        <motion.div
                                            className={`mt-6 pt-6 border-t border-slate-100 flex items-center gap-2 text-primary-600 font-semibold group-hover:gap-3 transition-all duration-300`}
                                        >
                                            <span>Learn More</span>
                                            <motion.svg
                                                className="w-5 h-5"
                                                animate={{ x: [0, 5, 0] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </motion.svg>
                                        </motion.div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="text-center mt-12"
                    >
                        <p className="text-xl text-slate-700 mb-8 max-w-2xl mx-auto font-semibold">
                            This is the missing link in your healing journey. Experience the difference of integrated, whole-person care.
                        </p>
                        <motion.button
                            onClick={() => openBooking('Experience the Difference', 'Consultation')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block bg-gradient-to-r from-primary-600 to-rose-500 text-white font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
                        >
                            Experience the Difference
                        </motion.button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default WhatMakesThisDifferent;
