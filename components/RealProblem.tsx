import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Stethoscope, TrendingUp, Leaf, ArrowRight } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
};

const RealProblem = () => {
    const stats = [
        {
            value: "80%",
            label: "of chronic illnesses have a strong emotional stress component",
            icon: <AlertCircle className="w-6 h-6" />,
            color: "text-rose-500",
            bg: "bg-rose-50"
        },
        {
            value: "18+",
            label: "years of seeing what conventional medicine misses in every patient",
            icon: <Stethoscope className="w-6 h-6" />,
            color: "text-primary-500",
            bg: "bg-primary-50"
        },
        {
            value: "3×",
            label: "faster healing when emotional root causes are addressed alongside medicine",
            icon: <TrendingUp className="w-6 h-6" />,
            color: "text-emerald-500",
            bg: "bg-emerald-50"
        },
        {
            value: "100%",
            label: "natural, safe homeopathic treatment — zero side effects",
            icon: <Leaf className="w-6 h-6" />,
            color: "text-sky-500",
            bg: "bg-sky-50"
        }
    ];

    return (
        <section className="py-24 relative overflow-hidden bg-white">
            {/* Soft geometric background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -skew-x-12 translate-x-1/4" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    
                    {/* Left Column: Text Content */}
                    <motion.div 
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        variants={stagger}
                        className="max-w-2xl"
                    >
                        <motion.span variants={fadeUp} className="text-rose-500 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
                            THE REAL PROBLEM
                        </motion.span>
                        <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight font-serif">
                            Why Medicines Alone Are Not Healing You
                        </motion.h2>
                        
                        <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                            <motion.p variants={fadeUp}>
                                Modern medicine is brilliant at managing symptoms. But thyroid imbalance,
                                diabetes, PCOD and weight issues are rarely just physical problems.
                            </motion.p>
                            <motion.p variants={fadeUp}>
                                Science now confirms what ancient wisdom always knew — unresolved
                                emotional stress, suppressed feelings and chronic inner conflict directly
                                affect your hormones, metabolism and immunity.
                            </motion.p>
                            <motion.p variants={fadeUp} className="font-semibold text-slate-900 border-l-4 border-primary-500 pl-6 py-2 italic">
                                "When the root cause is emotional, no pill alone can fully heal you. 
                                The body keeps the score — until someone finally listens to what it is trying to say."
                            </motion.p>
                        </div>
                    </motion.div>

                    {/* Right Column: Stats Grid */}
                    <motion.div 
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="grid sm:grid-cols-2 gap-6"
                    >
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.06)' }}
                                className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm transition-all duration-300"
                            >
                                <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-6`}>
                                    {stat.icon}
                                </div>
                                <div className={`text-4xl font-extrabold ${stat.color} mb-3`}>
                                    {stat.value}
                                </div>
                                <p className="text-slate-600 font-medium leading-snug">
                                    {stat.label}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default RealProblem;
