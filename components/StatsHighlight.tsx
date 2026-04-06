import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, ShieldCheck, Leaf } from 'lucide-react';
import Counter from './ui/Counter';

const StatsHighlight = () => {
    const stats = [
        {
            label: 'Years Experience',
            value: 18,
            suffix: '+',
            icon: <Award className="w-8 h-8" />,
            color: 'from-primary-400 to-rose-400',
        },
        {
            label: 'Happy Patients',
            value: 1500,
            suffix: '+',
            icon: <Users className="w-8 h-8" />,
            color: 'from-blue-400 to-indigo-400',
        },
        {
            label: 'Natural Approach',
            value: 100,
            suffix: '%',
            icon: <Leaf className="w-8 h-8" />,
            color: 'from-emerald-400 to-teal-400',
        },
    ];

    return (
        <section className="relative py-10 overflow-hidden bg-slate-50/50">
            {/* Background Accents */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {['🌸', '🌺', '🌼'].map((emoji, i) => (
                    <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{
                            opacity: [0.1, 0.2, 0.1],
                            scale: [1, 1.2, 1],
                            y: [0, -20, 0],
                            rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                            duration: 5 + i,
                            repeat: Infinity,
                            ease: 'easeInOut'
                        }}
                        className="absolute text-6xl opacity-10"
                        style={{
                            left: `${20 + i * 30}%`,
                            top: `${10 + (i % 2) * 40}%`
                        }}
                    >
                        {emoji}
                    </motion.span>
                ))}
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6"
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -10 }}
                            className="relative group"
                        >
                            {/* Glass Card */}
                            <div className="h-full bg-white/60 backdrop-blur-xl rounded-[2.5rem] p-10 text-center border border-white/40 shadow-xl shadow-slate-200/50 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary-200/40">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-primary-500/10 transform transition-transform duration-500 group-hover:rotate-12`}>
                                    {stat.icon}
                                </div>

                                <div className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-2 tracking-tight">
                                    <Counter value={stat.value} suffix={stat.suffix} />
                                </div>

                                <p className="text-slate-500 font-semibold tracking-wide uppercase text-sm">
                                    {stat.label}
                                </p>

                                {/* Decorative underline */}
                                <div className={`w-12 h-1.5 rounded-full bg-gradient-to-r ${stat.color} mx-auto mt-6 transition-all duration-500 group-hover:w-24`} />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default StatsHighlight;
