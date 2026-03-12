import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import { Calendar, User, Phone, Mail, MessageSquare, MapPin, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { FAQS } from '../constants';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const Appointment = () => {
    const [formState, setFormState] = useState({
        name: '', phone: '', email: '', date: '', message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
    };

    return (
        <section id="appointment" className="relative overflow-hidden bg-white">

            {/* ── HERO ─────────────────────────────────────────────── */}
            <div
                className="relative py-28 bg-cover bg-center"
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
                        className="text-primary-500 font-semibold tracking-widest uppercase mb-3"
                    >
                        Get In Touch
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight"
                    >
                        Begin Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-rose-400">Healing</span> Today
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                        className="mt-6 text-lg text-slate-600 max-w-xl mx-auto"
                    >
                        Ready to prioritise your health? Book a consultation or reach out — we're here to guide your journey to wellness.
                    </motion.p>
                </div>
            </div>

            {/* ── CONTACT CARDS ────────────────────────────────────── */}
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
                                title: 'Call or WhatsApp',
                                lines: ['+91 98765 43210', 'Available Mon–Sat, 10am–7pm'],
                            },
                            {
                                icon: <Mail className="w-7 h-7" />,
                                title: 'Email Us',
                                lines: ['drshweta@mindbodyhealing.in', 'We reply within 24 hours'],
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

            {/* ── APPOINTMENT FORM ─────────────────────────────────── */}
            <div
                className="py-24 relative bg-cover bg-center"
                style={{ backgroundImage: 'url("/formb.jpg")' }}
            >
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl -ml-20 -mb-20" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Info */}
                        <div className="text-white">
                            <h2 className="text-white/80 font-semibold tracking-wide uppercase mb-3">Book Appointment</h2>
                            <h3 className="text-4xl md:text-5xl font-bold mb-6">Ready to Prioritise Your Health?</h3>
                            <p className="text-white/80 text-lg mb-8 max-w-lg">
                                Schedule a consultation with Dr. Shweta Dubey today. We offer flexible in-person and online sessions to suit your schedule.
                            </p>
                            <div className="space-y-5 mb-8">
                                {[
                                    { icon: <Clock className="w-5 h-5" />, label: 'Session Duration', val: '60–90 minutes' },
                                    { icon: <Calendar className="w-5 h-5" />, label: 'Availability', val: 'Mon–Sat, 10am–7pm IST' },
                                    { icon: <CheckCircle className="w-5 h-5" />, label: 'Online & In-Person', val: 'Flexible modes available' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <div className="text-sm text-white/60">{item.label}</div>
                                            <div className="font-semibold">{item.val}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {/* Programmes */}
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                                <h4 className="font-bold text-lg mb-4">Featured Programmes</h4>
                                {[
                                    { name: '21-Day Reset Programme', desc: 'Jumpstart your healing with intensive, personalised care.' },
                                    { name: '90-Day Transformation', desc: 'Deep, lasting healing for chronic conditions.' },
                                    { name: 'Mind-Body Deep Dive', desc: 'Resolve emotional roots of physical illness.' },
                                ].map((prog, i) => (
                                    <div key={i} className="flex items-start gap-3 mb-3">
                                        <ArrowRight className="w-4 h-4 mt-1 text-primary-200 flex-shrink-0" />
                                        <div>
                                            <p className="font-semibold text-sm">{prog.name}</p>
                                            <p className="text-white/60 text-xs">{prog.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-3xl p-8 shadow-2xl"
                        >
                            {submitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="w-8 h-8 text-green-500" />
                                    </div>
                                    <h4 className="text-2xl font-bold text-slate-900 mb-2">Request Submitted!</h4>
                                    <p className="text-slate-500">We'll contact you within 24 hours to confirm your appointment.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <h4 className="text-2xl font-bold text-slate-900 mb-6">Request Appointment</h4>
                                    <div className="grid md:grid-cols-2 gap-5">
                                        <InputGroup icon={<User size={18} />} placeholder="Full Name" name="name" value={formState.name} onChange={handleChange} />
                                        <InputGroup icon={<Phone size={18} />} placeholder="Phone / WhatsApp" name="phone" value={formState.phone} onChange={handleChange} type="tel" />
                                    </div>
                                    <InputGroup icon={<Mail size={18} />} placeholder="Email Address" name="email" value={formState.email} onChange={handleChange} type="email" />
                                    <InputGroup icon={<Calendar size={18} />} placeholder="Preferred Date" name="date" value={formState.date} onChange={handleChange} type="date" />
                                    <div className="relative">
                                        <div className="absolute top-3 left-3 text-slate-400"><MessageSquare size={18} /></div>
                                        <textarea
                                            name="message" value={formState.message} onChange={handleChange}
                                            placeholder="Describe your main health concerns..."
                                            rows={4}
                                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all resize-none"
                                        />
                                    </div>
                                    <Button className="w-full justify-center text-lg shadow-xl shadow-primary-500/20">
                                        Submit Request
                                    </Button>
                                    <p className="text-xs text-slate-400 text-center">
                                        Your information is completely confidential and never shared.
                                    </p>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* ── FAQ ──────────────────────────────────────────────── */}
            <div
                className="py-24 relative bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80')",
                }}
            >
                <div className="absolute inset-0 bg-white/90" />
                <div className="container mx-auto px-4 max-w-3xl relative z-10">
                    <div className="text-center mb-12">
                        <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">FAQ</h2>
                        <h3 className="text-4xl font-bold text-slate-900">Frequently Asked Questions</h3>
                    </div>
                    <motion.div
                        variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
                        className="space-y-4"
                    >
                        {FAQS.map((faq, i) => (
                            <motion.div
                                key={i} variants={fadeUp}
                                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-7"
                            >
                                <h4 className="font-bold text-slate-900 mb-2 flex items-start gap-2">
                                    <span className="text-primary-500 font-black mt-0.5">Q.</span>
                                    {faq.question}
                                </h4>
                                <p className="text-slate-500 leading-relaxed pl-5">{faq.answer}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* ── FINAL FLOWER BANNER ──────────────────────────────── */}
            <div className="py-16 bg-gradient-to-r from-primary-600 to-rose-500 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 text-7xl flex gap-10 items-center justify-center flex-wrap pointer-events-none select-none">
                    {['🌸', '🌺', '🌼', '🌹', '🌻'].map((f, i) => <span key={i}>{f}</span>)}
                </div>
                <div className="container mx-auto px-4 text-center text-white relative z-10">
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="text-3xl font-bold mb-3"
                    >
                        Your Health Transformation Starts Here
                    </motion.h3>
                    <p className="text-white/80 mb-6">Take the first step. Reach out today.</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <motion.a
                            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                            href="tel:+919876543210"
                            className="inline-block bg-white text-primary-600 font-bold py-3 px-8 rounded-full shadow-lg text-base hover:bg-primary-50 transition-colors"
                        >
                            📞 Call Now
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                            href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
                            className="inline-block bg-green-500 text-white font-bold py-3 px-8 rounded-full shadow-lg text-base hover:bg-green-400 transition-colors"
                        >
                            💬 WhatsApp
                        </motion.a>
                    </div>
                </div>
            </div>
        </section>
    );
};

const InputGroup = ({ icon, ...props }: any) => (
    <div className="relative">
        <div className="absolute top-1/2 -translate-y-1/2 left-3 text-slate-400 pointer-events-none">{icon}</div>
        <input className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all" {...props} />
    </div>
);

export default Appointment;
