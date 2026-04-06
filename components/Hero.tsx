import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react';
import { useBooking } from './BookingContext';
import Button from './ui/Button';
import BookAppointmentButton from './ui/BookAppointmentButton';
import Counter from './ui/Counter';
import { STATS } from '../constants';

const Hero = () => {
    const { openBooking } = useBooking();
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);

    return (
        <section id="hero" className="relative min-h-[90vh] md:min-h-screen flex items-center pt-12 md:pt-10 overflow-hidden">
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

            <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-6 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold mb-6">

                    </div>
                    <div
                        className="inline-block mb-6 px-6 py-4 rounded-2xl relative overflow-hidden"
                        style={{
                            background: 'rgba(255, 240, 242, 0.38)',
                            backdropFilter: 'blur(16px) saturate(1.4)',
                            WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
                            border: '1px solid rgba(251, 182, 193, 0.45)',
                            boxShadow: '0 4px 24px rgba(251, 113, 133, 0.12), 0 1px 8px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.7)',
                        }}
                    >
                        {/* inner shimmer highlight */}
                        <div style={{
                            position: 'absolute', top: 0, left: 0, right: 0, height: '40%',
                            background: 'linear-gradient(180deg, rgba(255,255,255,0.30) 0%, transparent 100%)',
                            borderRadius: 'inherit', pointerEvents: 'none',
                        }} />
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                            <span style={{
                                background: 'linear-gradient(135deg, #1e293b 0%, #475569 50%, #1e293b 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}>
                                Homeopath{' '}
                            </span>
                            <br className="hidden sm:block" />
                            <span style={{ color: '#fb7185' }}>Mind</span>
                            <span style={{
                                background: 'linear-gradient(135deg, #1e293b 0%, #475569 50%, #1e293b 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}>
                                -Body Healing specialist
                            </span>
                        </h1>
                    </div>
                    <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-xl">
                        Restoring balance, naturally. Expert homeopathic care for a healthier mind and a stronger body                    </p>

                    {/* <div className="flex flex-col sm:flex-row gap-4 mb-12">
 <Button size="lg" icon={<ArrowRight size={20} />}>Book Appointment</Button>
 <Button variant="secondary" size="lg" icon={<MessageCircle size={20} />}>WhatsApp Now</Button>
 </div> */}

                    <div className="flex flex-col sm:flex-row gap-4 mb-12">
                        <BookAppointmentButton onClick={() => openBooking('General Appointment', 'Consultation')}>
                            Book Appointment
                        </BookAppointmentButton>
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


        </section>
    );
};

export default Hero;