import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Briefcase, Scale, FlaskConical, ClipboardCheck, UserX, Heart } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};

const ProblemSection = () => {
    const problems = [
        {
            icon: <Moon className="w-8 h-8" />,
            text: "You wake up exhausted even after 8 hours of sleep — and you don't know why."
        },
        {
            icon: <Briefcase className="w-8 h-8" />,
            text: "You're holding everything together at work — but silently falling apart inside."
        },
        {
            icon: <Scale className="w-8 h-8" />,
            text: "Your weight just won't move no matter how carefully you eat or exercise."
        },
        {
            icon: <FlaskConical className="w-8 h-8" />,
            text: "You've tried medicines, diets, and gym routines — but nothing lasts."
        },
        {
            icon: <ClipboardCheck className="w-8 h-8" />,
            text: "Your reports say \"borderline\" but you feel terrible every single day."
        },
        {
            icon: <UserX className="w-8 h-8" />,
            text: "You feel disconnected from yourself — no peace, no joy, just surviving."
        }
    ];

    return (
        <section className="py-24 relative overflow-hidden bg-slate-50">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-100 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-100 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div 
                    initial="hidden" 
                    whileInView="show" 
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <motion.span variants={fadeUp} className="text-primary-600 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
                        YOU ARE NOT ALONE
                    </motion.span>
                    <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 font-serif">
                        Does Any of this Sound Like You?
                    </motion.h2>
                </motion.div>

                <motion.div 
                    variants={stagger}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                >
                    {problems.map((item, index) => (
                        <motion.div
                            key={index}
                            variants={fadeUp}
                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                            className="bg-white/70 backdrop-blur-sm border border-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:shadow-primary-100/20 transition-all duration-300"
                        >
                            <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-500 mb-6 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                                {item.icon}
                            </div>
                            <p className="text-lg text-slate-700 leading-relaxed font-medium">
                                {item.text}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="mt-20 text-center"
                >
                    <div className="inline-flex items-center gap-3 px-8 py-4 bg-white rounded-full shadow-lg border border-primary-100">
                        <Heart className="text-rose-500 fill-rose-500 animate-pulse" size={24} />
                        <p className="text-xl md:text-2xl font-bold text-slate-900">
                            If you nodded yes — you are in exactly the right place.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProblemSection;
