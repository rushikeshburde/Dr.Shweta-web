import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Leaf, Heart, Zap, Smile } from 'lucide-react';
import { useBooking } from './BookingContext';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
};

const pillars = [
    {
        number: '01',
        title: 'Emotional Conflict Identification',
        subtitle: '(GNM)',
        description: 'Using General New Medicine principles, we identify the exact hidden emotional conflict that triggered your illness. This is where most healers never go — and where your deepest transformation begins.',
        icon: <Brain className="w-10 h-10" />,
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80',
        color: 'from-purple-500 to-indigo-400',
        bgColor: 'from-purple-50 to-indigo-50',
    },
    {
        number: '02',
        title: 'Mind Method Homeopathy',
        description: '18+ years of classical homeopathy where remedies are matched to your unique mind, body and personality — not just your symptoms. Safe, natural and deeply effective.',
        icon: <Leaf className="w-10 h-10" />,
        image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=300&q=80',
        color: 'from-emerald-500 to-teal-400',
        bgColor: 'from-emerald-50 to-teal-50',
    },
    {
        number: '03',
        title: 'Brain Rewiring & NLP',
        description: 'Using NLP and applied psychology, we rewire the thought patterns and subconscious beliefs keeping your body stuck in disease mode — so healing becomes your new default state.',
        icon: <Zap className="w-10 h-10" />,
        image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=300&q=80',
        color: 'from-amber-500 to-orange-400',
        bgColor: 'from-amber-50 to-orange-50',
    },
    {
        number: '04',
        title: 'Personalised Diet & Nutrition',
        description: 'A diet plan built for your specific body, condition and lifestyle — not a generic chart. Food as medicine, designed to support your unique healing journey.',
        icon: <Leaf className="w-10 h-10" />,
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=300&q=80',
        color: 'from-rose-500 to-pink-400',
        bgColor: 'from-rose-50 to-pink-50',
    },
    {
        number: '05',
        title: 'Lifestyle & Movement Guidance',
        description: 'Simple, sustainable habits and movement practices that support your healing every single day — designed for real, busy lives, not ideal conditions.',
        icon: <Smile className="w-10 h-10" />,
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=300&q=80',
        color: 'from-blue-500 to-cyan-400',
        bgColor: 'from-blue-50 to-cyan-50',
    },
];

const TheMethod = () => {
    const { openBooking } = useBooking();
    return (
        <section 
            id="the-method" 
            className="relative overflow-hidden bg-cover bg-center"
            style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?auto=format&fit=crop&w=1600&q=80')",
            }}
        >
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-white/90" />

                <motion.div
                    className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-primary-200/20 to-purple-200/20 blur-3xl"
                    style={{ top: '50px', left: '-100px' }}
                    animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                />

                <motion.div
                    className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-rose-200/20 to-orange-200/20 blur-3xl"
                    style={{ bottom: '50px', right: '-100px' }}
                    animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />

                {['✨', '💎', '🌟', '💫'].map((emoji, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-2xl select-none pointer-events-none opacity-25"
                        style={{
                            left: `${15 + i * 20}%`,
                            top: `${20 + (i % 2) * 60}%`,
                        }}
                        animate={{
                            y: [0, -50, 0],
                            rotate: [0, 20, -20, 0],
                        }}
                        transition={{
                            duration: 8 + i * 0.5,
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
                        className="max-w-4xl mx-auto text-center mb-10"
                    >
                        <motion.h2
                            className="text-sm md:text-base font-semibold text-primary-600 uppercase tracking-widest mb-4"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            The Complete Framework
                        </motion.h2>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-rose-500">
                                THE METHOD
                            </span>
                        </h2>

                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '80px' }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="h-1 bg-gradient-to-r from-primary-500 to-rose-500 mx-auto mb-8"
                        />

                        <p className="text-xl text-slate-600 leading-relaxed">
                            Your Complete 5-Pillar Healing Framework
                        </p>
                        <p className="text-lg text-slate-600 mt-4 leading-relaxed">
                            Every program at Dr. Shweta's Holistic Healing Hub is built on this complete framework — because true healing requires all five pillars working together.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12"
                    >
                        {pillars.map((pillar, index) => (
                            <motion.div
                                key={index}
                                variants={fadeUp}
                                whileHover={{ y: -12, boxShadow: '0 30px 60px rgba(0,0,0,0.12)' }}
                                className="group relative overflow-hidden rounded-3xl bg-white border border-slate-100 transition-all duration-300 h-full"
                            >
                                <div className={`absolute top-0 left-0 right-0 h-24 bg-gradient-to-br ${pillar.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />

                                <div className="relative z-10 p-8 h-full flex flex-col">
                                    <div className="relative h-48 mb-6 rounded-2xl overflow-hidden group-hover:shadow-lg transition-all duration-500">
                                        <img
                                            src={pillar.image}
                                            alt={pillar.title}
                                            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className={`absolute inset-0 bg-gradient-to-t from-black/20 to-transparent`} />
                                        <div className={`absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md text-white flex items-center justify-center border border-white/30 transform transition-transform duration-500 group-hover:rotate-12`}>
                                            {pillar.icon}
                                        </div>
                                        <div className={`absolute bottom-4 left-4 text-2xl font-bold text-white drop-shadow-md`}>
                                            {pillar.number}
                                        </div>
                                    </div>

                                    <h4 className="text-lg font-bold text-slate-900 mb-1">
                                        {pillar.title}
                                    </h4>

                                    {pillar.subtitle && (
                                        <div className={`text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r ${pillar.color} mb-4`}>
                                            {pillar.subtitle}
                                        </div>
                                    )}

                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '100%' }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                                        className={`h-1 bg-gradient-to-r ${pillar.color} mb-4 rounded-full`}
                                    />

                                    <p className="text-slate-600 text-sm leading-relaxed flex-grow">
                                        {pillar.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="max-w-4xl mx-auto bg-gradient-to-br from-primary-50 to-rose-50 rounded-3xl p-12 border border-primary-100 text-center mb-12"
                    >
                        <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                            Why All Five Pillars Matter
                        </h3>
                        <p className="text-lg text-slate-700 leading-relaxed">
                            Most healing approaches address only one or two aspects. But your illness didn't develop from just one cause — it emerged from emotional conflict, thought patterns, lifestyle choices, and physical imbalance. Complete healing requires complete care. That's why we integrate all five pillars into every program.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="text-center"
                    >
                        <p className="text-xl text-slate-700 mb-8 max-w-2xl mx-auto font-semibold">
                            Ready to experience complete, integrated healing?
                        </p>
                        <button
                            onClick={() => openBooking('5-Pillar Healing Journey', 'Contact for Pricing')}
                            className="inline-block bg-gradient-to-r from-primary-600 to-rose-500 text-white font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
                        >
                            Start Your 5-Pillar Healing Journey
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default TheMethod;
