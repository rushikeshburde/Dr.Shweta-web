import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, Building, Leaf, Heart, Brain, ShieldCheck, Star } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
};

const About = () => {
    return (
        <section id="about" className="relative overflow-hidden bg-white">

            {/* ── HERO BANNER ─────────────────────────────────────── */}
            <div
                className="relative py-28 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80')",
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white" />
                {/* Floating flowers */}
                {['🌸', '🌺', '🌼', '🌻', '🌹'].map((f, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-4xl select-none pointer-events-none"
                        style={{ left: `${10 + i * 18}%`, top: `${15 + (i % 2) * 30}%` }}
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
                        About The Doctor
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight"
                    >
                        Healing <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-rose-400">Mind</span> & Body, Naturally
                    </motion.h1>
                </div>
            </div>

            {/* ── DOCTOR INTRO ────────────────────────────────────── */}
            <div
                className="py-24 relative bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1490750967868-88df5691cc1c?auto=format&fit=crop&w=1600&q=80')",
                }}
            >
                <div className="absolute inset-0 bg-white/88" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Image */}
                        <motion.div
                            variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full bg-primary-100 blur-2xl opacity-70" />
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-rose-100 blur-2xl opacity-70" />
                            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl group">
                                <img
                                    src="/dr-shweta-dubey.jpg"
                                    alt="Dr. Shweta Dubey"
                                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/80 to-transparent p-8">
                                    <h3 className="text-white text-2xl font-bold">Dr. Shweta Dubey</h3>
                                    <p className="text-slate-300">Homeopath & Mind-Body Healing Specialist</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Content */}
                        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
                            <motion.h2 variants={fadeUp} className="text-primary-500 font-semibold tracking-wide uppercase mb-3">
                                Our Story
                            </motion.h2>
                            <motion.h3 variants={fadeUp} className="text-4xl font-bold text-slate-900 mb-6">
                                Dedicated to Your Health & Inner Balance
                            </motion.h3>
                            <motion.p variants={fadeUp} className="text-slate-600 mb-6 leading-relaxed text-lg">
                                Dr. Shweta Dubey is an integrative healing practitioner who combines medicinal treatment with advanced mind-conditioning techniques to address diseases at their root cause. Her approach goes beyond symptom management — focusing on understanding the emotional, neurological, and physiological factors influencing health.
                            </motion.p>
                            <motion.p variants={fadeUp} className="text-slate-600 mb-8 leading-relaxed">
                                With over 18 years of experience, she has helped 1,500+ patients rediscover wellness through personalized homeopathic care, emotional conflict resolution, and lifestyle guidance rooted in mind-body science.
                            </motion.p>

                            <motion.div variants={stagger} className="space-y-6">
                                <TimelineItem icon={<Building size={20} />} year="2010" title="Founded Dr. Shweta Dubey Clinic" description="Established a practice dedicated to bringing premium holistic healthcare standards to the community." />
                                <TimelineItem icon={<GraduationCap size={20} />} year="2008" title="BHMS & Advanced Training" description="BHMS / DIMAP / Wellness Coach. Advanced training in Mind-Body Medicine. Practitioner of NLP principles. Clinical experience in integrative and holistic healing." />
                                <TimelineItem icon={<Award size={20} />} year="2015" title="Mind-Body Healing Certification" description="Specialized certification in psychosomatic medicine and cognitive restructuring for chronic disease management." />
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* ── PHILOSOPHY CARDS ────────────────────────────────── */}
            <div
                className="py-24 relative bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?auto=format&fit=crop&w=1600&q=80')",
                }}
            >
                <div className="absolute inset-0 bg-slate-50/90" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">Our Philosophy</h2>
                        <h3 className="text-4xl font-bold text-slate-900">The Pillars of Healing</h3>
                    </div>
                    <motion.div
                        variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                    >
                        {[
                            { icon: <Leaf className="w-8 h-8" />, title: 'Natural Remedies', desc: 'Pure homeopathic medicines crafted to stimulate the body\'s own healing intelligence.' },
                            { icon: <Brain className="w-8 h-8" />, title: 'Mind Conditioning', desc: 'Cognitive techniques that rewire thought patterns for lasting mental clarity.' },
                            { icon: <Heart className="w-8 h-8" />, title: 'Emotional Harmony', desc: 'Identifying and resolving hidden emotional conflicts that trigger physical illness.' },
                            { icon: <ShieldCheck className="w-8 h-8" />, title: 'Preventive Wellness', desc: 'Epigenetic lifestyle guidance to prevent disease and enhance vitality long-term.' },
                        ].map((card, i) => (
                            <motion.div
                                key={i} variants={fadeUp}
                                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                                className="bg-white rounded-3xl p-8 text-center shadow-md border border-slate-100 transition-all duration-300"
                            >
                                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mx-auto mb-5">
                                    {card.icon}
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h4>
                                <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* ── QUALIFICATIONS BANNER ───────────────────────────── */}
            <div className="py-16 bg-gradient-to-r from-primary-600 to-rose-500 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    {['🌸', '🌺', '🌼'].map((f, i) => (
                        <span key={i} className="absolute text-6xl" style={{ left: `${20 + i * 30}%`, top: '10%' }}>{f}</span>
                    ))}
                </div>
                <motion.div
                    variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
                    className="container mx-auto px-4 grid md:grid-cols-4 gap-8 text-center text-white relative z-10"
                >
                    {[
                        { value: '18+', label: 'Years Experience' },
                        { value: '1500+', label: 'Happy Patients' },
                        { value: '100%', label: 'Natural Approach' },
                        { value: '3', label: 'Specialized Certifications' },
                    ].map((stat, i) => (
                        <motion.div key={i} variants={fadeUp}>
                            <div className="text-5xl font-extrabold mb-2">{stat.value}</div>
                            <div className="text-white/80 font-medium">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* ── PATIENT TESTIMONIALS SNIPPET ────────────────────── */}
            <div
                className="py-24 relative bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1518895312237-a9e23508077d?auto=format&fit=crop&w=1600&q=80')",
                }}
            >
                <div className="absolute inset-0 bg-white/85" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-12">
                        <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">Patient Stories</h2>
                        <h3 className="text-4xl font-bold text-slate-900">Lives Transformed</h3>
                    </div>
                    <motion.div
                        variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {[
                            {
                                name: 'Shalini Chandwani', quote: "Dr. Shweta's treatment helped me overcome alopecia with remarkable hair regrowth and restored my confidence.", stars: 5
                            },
                            { name: 'Harshil', quote: 'Her medicines and guidance truly worked like magic for me. I felt warmth and holistic healing from my very first call.', stars: 5 },
                            { name: 'Joyce', quote: 'After the 90-day programme with Dr. Shweta, I experienced a positive transformation in my overall health and well-being.', stars: 4 },
                        ].map((t, i) => (
                            <motion.div
                                key={i} variants={fadeUp}
                                className="bg-white rounded-3xl p-8 shadow-md border border-slate-100"
                            >
                                <div className="flex mb-4">
                                    {[...Array(5)].map((_, j) => (
                                        <Star key={j} size={16} className={j < t.stars ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'} />
                                    ))}
                                </div>
                                <p className="text-slate-600 italic mb-6">"{t.quote}"</p>
                                <p className="font-bold text-slate-900">— {t.name}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const TimelineItem = ({ icon, year, title, description }: { icon: React.ReactNode; year: string; title: string; description: string }) => (
    <motion.div variants={fadeUp} className="flex gap-4 items-start group">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-100 text-primary-600 flex items-center justify-center group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300">
            {icon}
        </div>
        <div>
            <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-bold text-primary-500">{year}</span>
                <h4 className="font-bold text-slate-900">{title}</h4>
            </div>
            <p className="text-sm text-slate-500">{description}</p>
        </div>
    </motion.div>
);

export default About;
