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
    const [formState, setFormState] = useState(INITIAL_STATE);
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const e: Record<string, string> = {};
        if (!formState.name.trim()) e.name = 'Name is required';
        if (!formState.phone.trim()) e.phone = 'Phone is required';
        if (!formState.email.trim()) e.email = 'Email is required';
        if (!formState.complaint) e.complaint = 'Please select your main complaint';
        return e;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
        if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        // Build Calendly URL with name & email prefilled
        const params = new URLSearchParams({
            name: formState.name,
            email: formState.email,
        });
        window.open(`https://calendly.com/drshweta-empowers/30min?${params.toString()}`, '_blank');
    };

    const handleReset = () => {
        setFormState(INITIAL_STATE);
        setErrors({});
        setSubmitted(false);
    };

    const calendarUrl = buildCalendarUrl(formState.name, formState.complaint, formState.date);

    return (
        <section id="appointment" className="relative overflow-hidden bg-white">

            {/* ── HERO ─────────────────────────────────────────────── */}
            {showHeroBanner && (
                <div
                    className="relative py-16 md:py-28 bg-cover bg-center"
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
                            Ready to prioritise your health? Book a consultation or reach out — we're here to guide your journey to wellness.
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

            {/* ── APPOINTMENT FORM ─────────────────────────────────── */}
            <div
                className="py-16 md:py-24 relative bg-cover bg-center"
                style={{ backgroundImage: 'url("/formb.jpg")' }}
            >
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl -ml-20 -mb-20" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">

                        {/* Info Side */}
                        <div className="text-slate-900">
                            <h2 className="text-slate-500 font-semibold tracking-wide uppercase mb-3">Book Appointment</h2>
                            <h3 className="text-4xl md:text-5xl font-bold mb-6">Ready to Prioritise Your Health?</h3>
                            <p className="text-slate-600 text-lg mb-8 max-w-lg">
                                Schedule a consultation with Dr. Shweta Dubey today. We offer flexible in-person and online sessions to suit your schedule.
                            </p>
                            <div className="space-y-5 mb-8">
                                {[
                                    { icon: <Clock className="w-5 h-5" />, label: 'Session Duration', val: '60–90 minutes' },
                                    { icon: <Calendar className="w-5 h-5" />, label: 'Availability', val: 'Mon–Sat, 10am–7pm IST' },
                                    { icon: <CheckCircle className="w-5 h-5" />, label: 'Online & In-Person', val: 'Flexible modes available' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <div className="text-sm text-slate-500">{item.label}</div>
                                            <div className="font-semibold text-slate-900">{item.val}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {/* Programmes */}
                            <div className="bg-slate-50 rounded-2xl p-4 md:p-6 border border-slate-200">
                                <h4 className="font-bold text-lg mb-4 text-slate-900">Featured Programmes</h4>
                                {[
                                    { name: '21-Day Reset Programme', desc: 'Jumpstart your healing with intensive, personalised care.' },
                                    { name: '90-Day Transformation', desc: 'Deep, lasting healing for chronic conditions.' },
                                    { name: 'Mind-Body Deep Dive', desc: 'Resolve emotional roots of physical illness.' },
                                ].map((prog, i) => (
                                    <div key={i} className="flex items-start gap-3 mb-3">
                                        <ArrowRight className="w-4 h-4 mt-1 text-primary-500 flex-shrink-0" />
                                        <div className="flex-1">
                                            <p className="font-semibold text-sm text-slate-900">{prog.name}</p>
                                            <p className="text-slate-500 text-xs">{prog.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Form Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-3xl p-5 md:p-8 shadow-2xl mx-auto lg:mx-0 w-full max-w-2xl lg:max-w-none"
                        >
                            {submitted ? (
                                /* ── SUCCESS STATE ── */
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-8"
                                >
                                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                                        <CheckCircle className="w-10 h-10 text-green-500" />
                                    </div>
                                    <h4 className="text-2xl font-bold text-slate-900 mb-2">
                                        Request Submitted!
                                    </h4>
                                    <p className="text-slate-500 mb-1">
                                        Thank you, <span className="font-semibold text-slate-700">{formState.name}</span>.
                                    </p>
                                    <p className="text-slate-400 text-sm mb-8">
                                        We'll reach out within 24 hours to confirm your appointment.
                                    </p>

                                    {/* ── BOOK CALL BUTTON ── */}
                                    <motion.a
                                        whileHover={{ scale: 1.04 }}
                                        whileTap={{ scale: 0.97 }}
                                        href={calendarUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-primary-500 to-rose-400 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-primary-500/30 text-base hover:opacity-90 transition-opacity mb-4"
                                    >
                                        <Calendar className="w-5 h-5 flex-shrink-0" />
                                        Book a Call on Google Calendar
                                    </motion.a>

                                    <p className="text-xs text-slate-400 mb-6">
                                        Opens Google Calendar pre-filled with your consultation details.
                                    </p>

                                    <button
                                        onClick={handleReset}
                                        className="text-sm text-primary-500 hover:text-primary-700 underline underline-offset-2 transition-colors"
                                    >
                                        Submit another request
                                    </button>
                                </motion.div>
                            ) : (
                                /* ── FORM STATE ── */
                                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                                    <h4 className="text-2xl font-bold text-slate-900 mb-6">Request Appointment</h4>

                                    <div className="grid md:grid-cols-2 gap-5">
                                        <InputGroup
                                            icon={<User size={18} />}
                                            placeholder="Full Name *"
                                            name="name"
                                            value={formState.name}
                                            onChange={handleChange}
                                            error={errors.name}
                                        />
                                        <InputGroup
                                            icon={<Phone size={18} />}
                                            placeholder="Phone Number *"
                                            name="phone"
                                            value={formState.phone}
                                            onChange={handleChange}
                                            type="tel"
                                            error={errors.phone}
                                        />
                                    </div>

                                    <InputGroup
                                        icon={<Mail size={18} />}
                                        placeholder="Email Address *"
                                        name="email"
                                        value={formState.email}
                                        onChange={handleChange}
                                        type="email"
                                        error={errors.email}
                                    />

                                    {/* ── COMPLAINT DROPDOWN ── */}
                                    <div>
                                        <div className={`relative flex items-center bg-slate-50 border rounded-xl transition-all ${errors.complaint ? 'border-red-400 ring-1 ring-red-400' : 'border-slate-200 focus-within:ring-2 focus-within:ring-primary-500'}`}>
                                            <div className="absolute left-3 text-slate-400 pointer-events-none">
                                                <AlertCircle size={18} />
                                            </div>
                                            <select
                                                name="complaint"
                                                value={formState.complaint}
                                                onChange={handleChange}
                                                className="w-full pl-10 pr-4 py-3 bg-transparent outline-none text-slate-700 appearance-none cursor-pointer"
                                            >
                                                <option value="" disabled>Main Complaint *</option>
                                                {COMPLAINTS.map((c) => (
                                                    <option key={c} value={c}>{c}</option>
                                                ))}
                                            </select>
                                            <div className="absolute right-3 pointer-events-none text-slate-400">
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                        </div>
                                        {errors.complaint && <p className="text-red-500 text-xs mt-1 pl-1">{errors.complaint}</p>}
                                    </div>

                                    <InputGroup
                                        icon={<Calendar size={18} />}
                                        placeholder="Preferred Date"
                                        name="date"
                                        value={formState.date}
                                        onChange={handleChange}
                                        type="date"
                                    />

                                    <div className="relative">
                                        <div className="absolute top-3 left-3 text-slate-400"><MessageSquare size={18} /></div>
                                        <textarea
                                            name="message"
                                            value={formState.message}
                                            onChange={handleChange}
                                            placeholder="Describe your health concerns (optional)..."
                                            rows={4}
                                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all resize-none"
                                        />
                                    </div>

                                    <Button className="w-full justify-center text-lg shadow-xl shadow-primary-500/20">
                                        Book My Slot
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

        </section>
    );
};

const InputGroup = ({ icon, error, ...props }: any) => (
    <div>
        <div className={`relative flex items-center bg-slate-50 border rounded-xl transition-all ${error ? 'border-red-400 ring-1 ring-red-400' : 'border-slate-200 focus-within:ring-2 focus-within:ring-primary-500'}`}>
            <div className="absolute left-3 text-slate-400 pointer-events-none">{icon}</div>
            <input
                className="w-full pl-10 pr-4 py-3 bg-transparent outline-none text-slate-700 placeholder:text-slate-400"
                {...props}
            />
        </div>
        {error && <p className="text-red-500 text-xs mt-1 pl-1">{error}</p>}
    </div>
);

export default Appointment;
