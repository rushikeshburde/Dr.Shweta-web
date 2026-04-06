import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Brain, Zap, Shield } from 'lucide-react';
import { useBooking } from './BookingContext';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stats = [
    {
        value: '80%',
        label: 'of chronic illnesses have a strong emotional stress component',
        icon: <Brain className="w-8 h-8" />,
        color: 'from-blue-500 to-cyan-400',
    },
    {
        value: '3×',
        label: 'faster healing when emotional root causes are addressed alongside medicine',
        icon: <Zap className="w-8 h-8" />,
        color: 'from-amber-500 to-orange-400',
    },
    {
        value: '18+',
        label: 'years of seeing what conventional medicine misses in every patient',
        icon: <Heart className="w-8 h-8" />,
        color: 'from-rose-500 to-pink-400',
    },
    {
        value: '100%',
        label: 'natural, safe homeopathic treatment — zero side effects',
        icon: <Shield className="w-8 h-8" />,
        color: 'from-emerald-500 to-teal-400',
    },
];

const TheRealProblem = () => {
    const { openBooking } = useBooking();
    return (
        <section id="the-real-problem" className="relative overflow-hidden bg-white">
            {/* ── BACKGROUND GRADIENT & ANIMATED SHAPES ────────────────── */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-primary-50" />
                
                {/* Animated blob 1 */}
                <motion.div
                    className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-primary-200/30 to-rose-200/30 blur-3xl"
                    style={{ top: '-100px', left: '-100px' }}
                    animate={{ x: [0, 40, 0], y: [0, 40, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                
                {/* Animated blob 2 */}
                <motion.div
                    className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-blue-200/30 to-cyan-200/30 blur-3xl"
                    style={{ bottom: '-100px', right: '-100px' }}
                    animate={{ x: [0, -40, 0], y: [0, -40, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />

                {/* Floating flowers */}
                {['🌸', '🌺', '🌼', '🌻'].map((flower, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-3xl select-none pointer-events-none opacity-40"
                        style={{
                            left: `${15 + i * 20}%`,
                            top: `${10 + (i % 2) * 60}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                            duration: 6 + i * 0.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    >
                        {flower}
                    </motion.div>
                ))}
            </div>

            {/* ── CONTENT ──────────────────────────────────────────────── */}
            <div className="relative z-10 py-12 md:py-16">
                <div className="container mx-auto px-4">
                    {/* Header Section */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="max-w-3xl mx-auto text-center mb-8"
                    >
                        <motion.h2
                            className="text-sm md:text-base font-semibold text-primary-600 uppercase tracking-widest mb-4"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            The Truth About Healing
                        </motion.h2>
                        
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                            <span className="block">THE REAL</span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-rose-500">
                                PROBLEM
                            </span>
                        </h2>
                        
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '80px' }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="h-1 bg-gradient-to-r from-primary-500 to-rose-500 mx-auto mb-8"
                        />
                        
                        <h3 className="text-2xl md:text-3xl font-semibold text-slate-800 mb-6">
                            Why Medicines Alone Are Not Healing You
                        </h3>
                    </motion.div>

                    {/* Main Content */}
                    <div className="grid md:grid-cols-2 gap-6 items-center mb-10">
                        {/* Left Column - Text */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, margin: '-100px' }}
                            className="order-2 md:order-1"
                        >
                            <div className="space-y-6 text-slate-700 leading-relaxed">
                                <p className="text-lg">
                                    <span className="font-bold text-slate-900">Modern medicine is brilliant at managing symptoms.</span> But thyroid imbalance, diabetes, PCOD and weight issues are rarely just physical problems.
                                </p>
                                
                                <p className="text-lg">
                                    <span className="font-bold text-slate-900">Science now confirms what ancient wisdom always knew</span> — unresolved emotional stress, suppressed feelings and chronic inner conflict directly affect your hormones, metabolism and immunity.
                                </p>
                                
                                <div className="bg-gradient-to-r from-primary-50 to-rose-50 border-l-4 border-primary-500 p-6 rounded-lg my-8">
                                    <p className="text-lg text-slate-800 font-semibold">
                                        When the root cause is emotional, no pill alone can fully heal you.
                                    </p>
                                    <p className="text-slate-700 mt-3">
                                        The body keeps the score — until someone finally listens to what it is trying to say.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column - Illustration */}
                        <motion.div
                            variants={scaleIn}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, margin: '-100px' }}
                            className="order-1 md:order-2"
                        >
                            <div className="relative h-96 flex items-center justify-center">
                                {/* Animated circle */}
                                <motion.div
                                    className="absolute w-80 h-80 rounded-full bg-gradient-to-br from-primary-300/20 to-rose-300/20 border-2 border-primary-200"
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                                />
                                
                                {/* Inner circle */}
                                <motion.div
                                    className="absolute w-64 h-64 rounded-full bg-gradient-to-br from-blue-300/20 to-cyan-300/20 border-2 border-blue-200"
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                                />

                                {/* Center icon */}
                                <motion.div
                                    className="relative z-10 w-48 h-48 rounded-full overflow-hidden shadow-2xl border-4 border-white"
                                    animate={{ scale: [1, 1.05, 1] }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                >
                                    <img 
                                        src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80" 
                                        alt="Mind-Body Connection" 
                                        className="w-full h-full object-cover"
                                    />
                                </motion.div>

                                {/* Orbiting elements */}
                                {['💚', '🧠', '✨'].map((emoji, i) => (
                                    <motion.div
                                        key={i}
                                        className="absolute text-3xl"
                                        animate={{
                                            x: Math.cos((i * 2 * Math.PI) / 3) * 140,
                                            y: Math.sin((i * 2 * Math.PI) / 3) * 140,
                                            rotate: 360,
                                        }}
                                        transition={{
                                            duration: 10,
                                            repeat: Infinity,
                                            ease: 'linear',
                                        }}
                                    >
                                        {emoji}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Stats Grid */}
                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                variants={fadeUp}
                                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-100 p-8 transition-all duration-300"
                            >
                                {/* Background gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                                
                                {/* Animated glow */}
                                <motion.div
                                    className={`absolute -inset-1 bg-gradient-to-r ${stat.color} rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300`}
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                />

                                <div className="relative z-10">
                                    {/* Icon */}
                                    <motion.div
                                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                    >
                                        {stat.icon}
                                    </motion.div>

                                    {/* Value */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="text-3xl md:text-4xl font-bold text-slate-900 mb-2"
                                    >
                                        {stat.value}
                                    </motion.div>

                                    {/* Label */}
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        {stat.label}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Call to Action */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="text-center mt-10"
                    >
                        <p className="text-xl text-slate-700 mb-8 max-w-2xl mx-auto">
                            It's time to go beyond symptom management and address the real root cause of your health challenges.
                        </p>
                        <motion.button
                            onClick={() => openBooking('Healing Journey', 'Consultation')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block bg-gradient-to-r from-primary-600 to-rose-500 text-white font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
                        >
                            Start Your Healing Journey
                        </motion.button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default TheRealProblem;
