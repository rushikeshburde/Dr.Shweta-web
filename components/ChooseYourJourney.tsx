import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Zap, Heart, Crown } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
};

const programs = [
    {
        tier: 'ENTRY · STEP ONE',
        title: 'Root Cause Discovery Session',
        duration: '60 Minutes',
        format: 'One-on-One',
        price: '₹1,500',
        popular: false,
        features: [
            'Deep emotional conflict mapping',
            'Root cause identification',
            'Initial homeopathic assessment',
            'Personalised healing roadmap',
        ],
        ctaText: 'BOOK NOW',
        color: 'from-blue-500 to-cyan-400',
        bgColor: 'from-blue-50 to-cyan-50',
        borderColor: 'border-blue-200',
        icon: <CheckCircle className="w-8 h-8" />,
    },
    {
        tier: 'CORE OFFER · GROUP',
        title: 'Mind-Body Reset Group Program',
        duration: '8 Weeks',
        format: 'Small Group Online',
        price: '₹15,000',
        popular: false,
        features: [
            'Weekly group Zoom sessions',
            'Emotional processing tools',
            'Group homeopathy guidance',
            'Diet & lifestyle plan',
            'Brain rewiring exercises',
        ],
        ctaText: 'APPLY NOW',
        color: 'from-emerald-500 to-teal-400',
        bgColor: 'from-emerald-50 to-teal-50',
        borderColor: 'border-emerald-200',
        icon: <Heart className="w-8 h-8" />,
    },
    {
        tier: 'PREMIUM · MOST POPULAR',
        title: 'Heal From The Root — 1-on-1',
        duration: '90 Days',
        format: 'Fully Personalised',
        price: '₹45,000',
        popular: true,
        features: [
            'Weekly 1-on-1 sessions',
            'Full homeopathy protocol',
            'Emotional coaching & NLP',
            'Personalised diet plan',
            'WhatsApp support',
            'Brain rewiring sessions',
        ],
        ctaText: 'APPLY NOW',
        color: 'from-primary-500 to-rose-500',
        bgColor: 'from-primary-50 to-rose-50',
        borderColor: 'border-primary-300',
        icon: <Zap className="w-8 h-8" />,
    },
    {
        tier: 'ULTRA PREMIUM · DAILY',
        title: 'Complete Transformation Program',
        duration: '90 Days',
        format: 'Daily Hand-Holding',
        price: '₹80,000',
        popular: false,
        features: [
            'Daily check-ins & assistance',
            'Intensive NLP sessions',
            'Personal meetings included',
            'Full clinical management',
            'Complete life transformation',
            'Priority access — always',
        ],
        ctaText: 'APPLY NOW',
        color: 'from-amber-500 to-orange-400',
        bgColor: 'from-amber-50 to-orange-50',
        borderColor: 'border-amber-200',
        icon: <Crown className="w-8 h-8" />,
    },
];

const ChooseYourJourney = () => {
    return (
        <section id="choose-journey" className="relative overflow-hidden bg-white">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-primary-50" />
                
                <motion.div
                    className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-primary-200/20 to-rose-200/20 blur-3xl"
                    style={{ top: '-100px', left: '-100px' }}
                    animate={{ x: [0, 40, 0], y: [0, 40, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                />
                
                <motion.div
                    className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-blue-200/30 to-cyan-200/30 blur-3xl"
                    style={{ bottom: '-100px', right: '-100px' }}
                    animate={{ x: [0, -40, 0], y: [0, -40, 0] }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />

                {['✨', '💫', '🌟', '💎'].map((emoji, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-2xl select-none pointer-events-none opacity-25"
                        style={{
                            left: `${15 + i * 20}%`,
                            top: `${15 + (i % 2) * 65}%`,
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

            <div className="relative z-10 py-24 md:py-32">
                <div className="container mx-auto px-4">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="max-w-4xl mx-auto text-center mb-20"
                    >
                        <motion.h2
                            className="text-sm md:text-base font-semibold text-primary-600 uppercase tracking-widest mb-4"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            Find Your Path
                        </motion.h2>
                        
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-rose-500">
                                CHOOSE YOUR JOURNEY
                            </span>
                        </h2>
                        
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '80px' }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="h-1 bg-gradient-to-r from-primary-500 to-rose-500 mx-auto mb-8"
                        />

                        <h3 className="text-2xl md:text-3xl font-semibold text-slate-800 mb-4">
                            Your Healing, Your Pace
                        </h3>
                        <p className="text-lg text-slate-600 leading-relaxed">
                            Four carefully designed programs — from your first step to complete life transformation.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
                    >
                        {programs.map((program, index) => (
                            <motion.div
                                key={index}
                                variants={fadeUp}
                                whileHover={program.popular ? { y: -20, boxShadow: '0 40px 80px rgba(0,0,0,0.15)' } : { y: -12, boxShadow: '0 30px 60px rgba(0,0,0,0.12)' }}
                                className={`group relative overflow-hidden rounded-3xl bg-white border-2 ${program.borderColor} transition-all duration-300 h-full ${program.popular ? 'lg:scale-105' : ''}`}
                            >
                                {program.popular && (
                                    <motion.div
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="absolute -top-1 left-1/2 transform -translate-x-1/2 z-20"
                                    >
                                        <div className="bg-gradient-to-r from-primary-500 to-rose-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg">
                                            MOST POPULAR
                                        </div>
                                    </motion.div>
                                )}

                                <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-br ${program.color} opacity-5 group-hover:opacity-15 transition-opacity duration-300`} />

                                <div className="relative z-10 p-8 md:p-6 h-full flex flex-col">
                                    <motion.p
                                        className={`text-xs font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r ${program.color} mb-3`}
                                        animate={{ scale: [1, 1.05, 1] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                    >
                                        {program.tier}
                                    </motion.p>

                                    <motion.div
                                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${program.color} text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                                        animate={{ y: [0, -8, 0] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                    >
                                        {program.icon}
                                    </motion.div>

                                    <h4 className="text-xl font-bold text-slate-900 mb-2 leading-tight">
                                        {program.title}
                                    </h4>

                                    <div className="mb-4">
                                        <p className="text-sm font-semibold text-slate-700">{program.duration}</p>
                                        <p className={`text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r ${program.color}`}>
                                            {program.format}
                                        </p>
                                    </div>

                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '100%' }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                                        className={`h-1 bg-gradient-to-r ${program.color} mb-6 rounded-full`}
                                    />

                                    <ul className="flex-grow space-y-3 mb-8">
                                        {program.features.map((feature, i) => (
                                            <motion.li
                                                key={i}
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.1 + i * 0.05 }}
                                                className="flex items-start gap-3 text-sm text-slate-600"
                                            >
                                                <span className={`flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br ${program.color} flex items-center justify-center mt-0.5`}>
                                                    <span className="text-white text-xs">✓</span>
                                                </span>
                                                <span>{feature}</span>
                                            </motion.li>
                                        ))}
                                    </ul>

                                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${program.bgColor} mb-6 border border-opacity-50 ${program.borderColor}`}>
                                        <p className="text-xs text-slate-600 mb-1">Investment</p>
                                        <p className={`text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${program.color}`}>
                                            {program.price}
                                        </p>
                                    </div>

                                    <motion.a
                                        href="/appointment"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`w-full py-3 px-6 rounded-full font-bold text-white text-center transition-all duration-300 ${
                                            program.popular
                                                ? `bg-gradient-to-r ${program.color} shadow-lg hover:shadow-2xl`
                                                : `bg-gradient-to-r ${program.color} hover:shadow-lg`
                                        }`}
                                    >
                                        {program.ctaText}
                                    </motion.a>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-100px' }}
                        className="max-w-3xl mx-auto text-center bg-gradient-to-r from-primary-50 to-rose-50 p-8 md:p-12 rounded-3xl border border-primary-100"
                    >
                        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                            Not Sure Which Program is Right For You?
                        </h3>
                        <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                            Start with a free 15-minute consultation call. We'll understand your unique situation and recommend the perfect program for your healing journey.
                        </p>
                        <motion.a
                            href="/appointment"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block bg-gradient-to-r from-primary-600 to-rose-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
                        >
                            Schedule Free Consultation
                        </motion.a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ChooseYourJourney;
