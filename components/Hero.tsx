import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react';
import Button from './ui/Button';
import BookAppointmentButton from './ui/BookAppointmentButton';
import Counter from './ui/Counter';
import { STATS } from '../constants';

const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);

    return (
        <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Parallax */}
            <motion.div
                style={{ y }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-slate-50/90 to-slate-50/50 z-10" />
                <img
                    src="/hero-bg.png"
                    alt="Medical Clinic Background"
                    className="w-full h-full object-cover"
                />
            </motion.div>

            <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    style={{ opacity }}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold mb-6">

                    </div>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-slate-900 mb-6">
                        Homeopath <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-blue-600">
                            Mind
                        </span> -Body Healing specialist
                    </h1>
                    <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-xl">
                        Experience gentle and effective homeopathic care designed to heal your body and mind naturally.
                    </p>

                    {/* <div className="flex flex-col sm:flex-row gap-4 mb-12">
 <Button size="lg" icon={<ArrowRight size={20} />}>Book Appointment</Button>
 <Button variant="secondary" size="lg" icon={<MessageCircle size={20} />}>WhatsApp Now</Button>
 </div> */}

                    <div className="flex flex-col sm:flex-row gap-4 mb-12">
                        <a href="#appointment">
                            <BookAppointmentButton>Book Appointment</BookAppointmentButton>
                        </a>
                        <Button variant="secondary" size="lg" icon={<MessageCircle size={20} />}>WhatsApp Now</Button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-slate-200 pt-8">
                        {STATS.map((stat, index) => (
                            <div key={index}>
                                <div className="text-3xl font-bold text-slate-900 mb-1">
                                    <Counter value={stat.value} suffix={stat.suffix} />
                                </div>
                                <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Hero Image / Illustration */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hidden lg:block relative"
                >
                    <div className="relative w-full aspect-square max-w-[600px] mx-auto">
                        {/* Abstract Shapes */}
                        <div className="absolute inset-0 bg-primary-200 rounded-full filter blur-3xl opacity-50 animate-pulse" />
                        <img src="/1st.jpg" alt="Doctor"
                            className="relative z-10 w-full h-full object-cover rounded-3xl shadow-2xl rounded-tr-[100px] rounded-bl-[100px]"
                        />

                        {/* Floating Card */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ repeat: Infinity, duration: 4 }}
                            className="absolute -bottom-10 -left-10 z-20 bg-white p-6 rounded-2xl shadow-xl max-w-xs"
                        >
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                    <ShieldCheck size={24} />
                                </div>
                                <div>
                                    <div className="font-bold text-slate-900 ">Verified Specialists</div>
                                    <div className="text-xs text-slate-500">Top Rated</div>
                                </div>
                            </div>
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map(i => (
                                    <img key={i} src={`https://picsum.photos/seed/${i}/40/40`} className="w-8 h-8 rounded-full border-2 border-white " alt="avatar" />
                                ))}
                                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">+50</div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer"
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
                <span className="text-xs font-medium text-slate-500 mb-2 tracking-widest uppercase">Scroll Down</span>
                <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center p-1">
                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce" />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;