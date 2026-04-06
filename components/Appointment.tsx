import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import { Calendar, User, Phone, Mail, MessageSquare, MapPin, Clock, CheckCircle, ArrowRight, AlertCircle } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const COMPLAINTS = [
    'Skin Issues (Eczema, Psoriasis, Acne)',
    'Anxiety / Depression / Stress',
    'Chronic Fatigue',
    'Digestive Disorders',
    'Hormonal Imbalance',
    'Migraines / Headaches',
    'Autoimmune Conditions',
    'Weight Management',
    'Child Health',
    'Other',
];

const buildCalendarUrl = (name: string, complaint: string, date: string): string => {
    // Default to 10:00 AM IST (04:30 UTC) on the selected date; fall back to today
    const base = date || new Date().toISOString().slice(0, 10);
    const startDate = `${base.replace(/-/g, '')}T043000Z`; // 10:00 AM IST = 04:30 UTC
    const endDate = `${base.replace(/-/g, '')}T053000Z`; // 11:00 AM IST = 05:30 UTC

    const title = encodeURIComponent(`Consultation with Dr. Shweta — ${complaint || 'General'}`);
    const details = encodeURIComponent(
        `Patient: ${name}\nComplaint: ${complaint}\n\nBooked via drshweta.in`
    );
    const location = encodeURIComponent('Online / In-Person — drshweta.in');

    return `https://calendar.google.com/calendar/r/eventedit?text=${title}&dates=${startDate}/${endDate}&details=${details}&location=${location}`;
};

const INITIAL_STATE = { name: '', phone: '', email: '', date: '', complaint: '', message: '' };

const Appointment = ({ showHeroBanner = true, showContactCards = true }: { showHeroBanner?: boolean; showContactCards?: boolean }) => {
    return (
        <section id="appointment" className="relative overflow-hidden bg-white">

            {/* ── HERO ─────────────────────────────────────────────── */}
            {showHeroBanner && (
                <div
                    className="relative py-16 md:py-16 bg-cover bg-center"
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
                            style={{ left: `${8 + i * 18}%`, top: `${15 + (i % 2) * 30}%` }}
                            animate={{ y: [0, -18, 0], rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            {f}
                        </motion.div>
                    ))}
                    <div className="container mx-auto px-4 relative z-10 text-center">
                        <motion.p
                            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                            className="text-slate-900 font-semibold tracking-widest uppercase mb-3"
                        >
                            Get In Touch
                        </motion.p>

                        {/* Glass heading container — same as Hero */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
                            className="inline-block mb-4 px-6 py-4 rounded-2xl relative overflow-hidden"
                            style={{
                                background: 'rgba(255, 240, 242, 0.38)',
                                backdropFilter: 'blur(16px) saturate(1.4)',
                                WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
                                border: '1px solid rgba(251, 182, 193, 0.45)',
                                boxShadow: '0 4px 24px rgba(251, 113, 133, 0.12), 0 1px 8px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.7)',
                            }}
                        >
                            {/* inner shimmer */}
                            <div style={{
                                position: 'absolute', top: 0, left: 0, right: 0, height: '40%',
                                background: 'linear-gradient(180deg, rgba(255,255,255,0.30) 0%, transparent 100%)',
                                borderRadius: 'inherit', pointerEvents: 'none',
                            }} />
                            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                                <span style={{
                                    background: 'linear-gradient(135deg, #1e293b 0%, #475569 50%, #1e293b 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}>
                                    Begin Your{' '}
                                </span>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-rose-400">Healing</span>
                                <span style={{
                                    background: 'linear-gradient(135deg, #1e293b 0%, #475569 50%, #1e293b 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}>
                                    {' '}Today
                                </span>
                            </h1>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                            className="mt-6 text-lg text-slate-600 max-w-xl mx-auto"
                        >
                            Ready to prioritise your health? Reach out to us — we're here to guide your journey to wellness.
                        </motion.p>
                    </div>
                </div>
            )}

            {/* ── CONTACT CARDS ────────────────────────────────────── */}
            {showContactCards && (
                <div
                    className="py-16 bg-cover bg-center relative"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1490750967868-88df5691cc1c?auto=format&fit=crop&w=1600&q=80')",
                    }}
                >
                    <div className="absolute inset-0 bg-slate-50/92" />
                    <div className="container mx-auto px-4 relative z-10">
                        <motion.div
                            variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
                            className="grid md:grid-cols-3 gap-6"
                        >
                            {[
                                {
                                    icon: <Phone className="w-7 h-7" />,
                                    title: 'Call Us',
                                    lines: ['+91 98765 43210', 'Available Mon–Sat, 10am–7pm'],
                                },
                                {
                                    icon: <Mail className="w-7 h-7" />,
                                    title: 'Email Us',
                                    lines: ['connect@drshwetaempowers.com', 'We reply within 24 hours'],
                                },
                                {
                                    icon: <MapPin className="w-7 h-7" />,
                                    title: 'Location',
                                    lines: ['Online & In-Person Consultations', 'India & International Patients Welcome'],
                                },
                            ].map((card, i) => (
                                <motion.div
                                    key={i} variants={fadeUp}
                                    whileHover={{ y: -6 }}
                                    className="bg-white rounded-2xl p-8 shadow-md border border-slate-100 flex gap-5 items-start transition-all duration-300 hover:shadow-xl"
                                >
                                    <div className="flex-shrink-0 w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">
                                        {card.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-2">{card.title}</h4>
                                        {card.lines.map((l, j) => <p key={j} className="text-slate-500 text-sm">{l}</p>)}
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            )}

        </section>
    );
};

export default Appointment;
