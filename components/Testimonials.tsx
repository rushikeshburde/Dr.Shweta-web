import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Star, Quote, Heart, Award, Users } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import VideoTestimonials from './VideoTestimonials';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
};

const extraTestimonials = [
    {
        name: 'Priya Mehta', role: 'Patient', stars: 5,
        quote: "After years of struggling with anxiety and skin issues, Dr. Shweta's holistic approach changed everything. My skin cleared, my mind is calmer, and I feel like myself again.",
    },
    {
        name: 'Rahul Sharma', role: 'Patient', stars: 5,
        quote: 'The 21-day programme was transformative. I never expected homeopathy to address the mental side of my health so profoundly. Highly recommend.',
    },
    {
        name: 'Anita Verma', role: 'Patient', stars: 5,
        quote: "Dr. Shweta's warmth and expertise made me feel heard and understood. My chronic migraines have reduced by 90% in just 3 months.",
    },
    {
        name: 'Deepak Nair', role: 'Patient', stars: 4,
        quote: "A true gem. Her ability to connect emotional health to physical symptoms is unlike anything I've experienced. Thank you, Dr. Shweta.",
    },
];

const SwiperTestimonialCard = ({ t }: { t: any }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col relative w-full h-[400px]">
            <Quote className="absolute top-6 right-6 text-primary-200 w-10 h-10 shrink-0" />
            <div className="flex items-center gap-1 mb-6 text-yellow-400 shrink-0">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < t.rating ? 'currentColor' : 'none'} strokeWidth={i < t.rating ? 0 : 2} className={i >= t.rating ? 'text-slate-300' : ''} />
                ))}
            </div>
            
            <div className="flex-grow overflow-hidden flex flex-col relative z-10 w-full pr-1">
                <p 
                    className={`text-slate-600 italic ${isExpanded ? 'overflow-y-auto pr-2 pb-2' : 'line-clamp-6'}`}
                    style={isExpanded ? { WebkitOverflowScrolling: 'touch' } : {}}
                >
                    "{t.content}"
                </p>
                {t.content.length > 200 && (
                    <button 
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-primary-500 font-bold text-sm mt-2 hover:text-primary-700 text-left w-fit transition-colors shrink-0"
                    >
                        {isExpanded ? 'Show less' : 'Read more...'}
                    </button>
                )}
            </div>

            <div className="flex items-center gap-4 mt-6 shrink-0 relative z-20">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary-100" />
                <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <span className="text-xs text-slate-500 uppercase tracking-wide">{t.role}</span>
                </div>
            </div>
        </div>
    );
};

const GridTestimonialCard = ({ t }: { t: any }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    return (
        <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden flex flex-col h-[380px]">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary-50 rounded-full -mr-8 -mt-8 pointer-events-none" />
            <Quote className="text-primary-200 w-8 h-8 mb-4 relative z-10 shrink-0" />
            <div className="flex mb-4 shrink-0">
                {[...Array(5)].map((_, j) => (
                    <Star key={j} size={16} className={j < t.stars ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'} />
                ))}
            </div>
            
            <div className="flex-grow overflow-hidden flex flex-col relative z-10 w-full pr-1">
                <p 
                    className={`text-slate-600 italic leading-relaxed ${isExpanded ? 'overflow-y-auto pr-2 pb-2' : 'line-clamp-5'}`}
                    style={isExpanded ? { WebkitOverflowScrolling: 'touch' } : {}}
                >
                    "{t.quote}"
                </p>
                {t.quote.length > 150 && (
                    <button 
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-primary-500 font-bold text-sm mt-2 hover:text-primary-700 text-left w-fit transition-colors shrink-0"
                    >
                        {isExpanded ? 'Show less' : 'Read more...'}
                    </button>
                )}
            </div>

            <div className="flex items-center gap-3 mt-6 shrink-0 relative z-20">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-rose-400 flex items-center justify-center text-white font-bold shrink-0">
                    {t.name[0]}
                </div>
                <div>
                    <p className="font-bold text-slate-900">{t.name}</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">{t.role}</p>
                </div>
            </div>
        </div>
    );
};

const Testimonials = ({ showMoreStories = true, showStats = true, showHero = true, showHeartCTA = true }: { showMoreStories?: boolean, showStats?: boolean, showHero?: boolean, showHeartCTA?: boolean }) => {
    return (
        <section id="testimonials" className="relative overflow-hidden bg-white">

            {/* ── HERO ─────────────────────────────────────────────── */}
            {showHero && (
                <div
                    className="relative py-16 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?auto=format&fit=crop&w=1600&q=80')",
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
                        <div className="bg-white/40 md:bg-transparent backdrop-blur-md md:backdrop-blur-none p-8 md:p-0 rounded-[2rem] inline-block w-full max-w-2xl mx-auto shadow-xl shadow-slate-200/20 md:shadow-none border border-white/60 md:border-none">
                            <motion.p
                                initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                                className="text-slate-900 font-semibold tracking-widest uppercase mb-3 text-sm sm:text-base text-center"
                            >
                                Patient Reviews
                            </motion.p>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
                                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight"
                            >
                                Stories of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-rose-400">Transformation</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                                className="mt-6 text-lg text-slate-600 max-w-xl mx-auto"
                            >
                                Real results from real patients who rediscovered health, balance, and joy through Dr. Shweta's holistic care.
                            </motion.p>
                        </div>
                    </div>
                </div>
            )}

            {/* ── STATS BAR ────────────────────────────────────────── */}
            {showStats && (
                <div className="py-10 bg-gradient-to-r from-primary-600 to-rose-500">
                    <motion.div
                        variants={stagger} initial="show" animate="show"
                        className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center text-white"
                    >
                        {[
                            { icon: <Users className="w-6 h-6" />, value: '1500+', label: 'Happy Patients' },
                            { icon: <Star className="w-6 h-6 fill-white" />, value: '4.9/5', label: 'Average Rating' },
                            { icon: <Award className="w-6 h-6" />, value: '18+', label: 'Years of Excellence' },
                        ].map((s, i) => (
                            <motion.div key={i} variants={fadeUp} className="flex flex-col items-center gap-2">
                                {s.icon}
                                <div className="text-3xl font-extrabold">{s.value}</div>
                                <div className="text-white/80 text-sm">{s.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            )}

            {/* ── MAIN TESTIMONIALS SWIPER ─────────────────────────── */}
            <div
                className="pt-10 pb-8 bg-cover bg-center bg-no-repeat relative overflow-hidden"
                style={{ backgroundImage: 'url("/testimonial.png")' }}
            >
                <div className="absolute inset-0 bg-primary-900/40" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-8">
                        <h2 className="text-slate-900 font-semibold tracking-wide uppercase mb-3">Testimonials</h2>
                        <h3 className="text-4xl font-bold text-white">What Our Patients Say</h3>
                    </div>
                    <Swiper
                        modules={[Autoplay, Pagination]}
                        spaceBetween={30}
                        slidesPerView={1}
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        autoplay={{ delay: 5000 }}
                        pagination={{ clickable: true }}
                        className="pb-12"
                    >
                        {TESTIMONIALS.map((t) => (
                            <SwiperSlide key={t.id} className="pb-8">
                                <SwiperTestimonialCard t={t} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <VideoTestimonials />
            </div>

            {/* ── EXTRA TESTIMONIAL GRID ───────────────────────────── */}
            {showMoreStories && (
                <div
                    className="py-12 relative bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80')",
                    }}
                >
                    <div className="absolute inset-0 bg-white/90" />
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="text-center mb-8">
                            <div className="bg-white/40 md:bg-transparent backdrop-blur-md md:backdrop-blur-none p-8 md:p-0 rounded-[2rem] inline-block w-full max-w-xl mx-auto shadow-xl shadow-slate-200/20 md:shadow-none border border-white/60 md:border-none">
                                <h2 className="text-slate-900 font-semibold tracking-wide uppercase mb-3">More Stories</h2>
                                <h3 className="text-4xl font-bold text-slate-900">More Lives Changed</h3>
                            </div>
                        </div>
                        <motion.div
                            variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
                            className="grid md:grid-cols-2 gap-8"
                        >
                            {extraTestimonials.map((t, i) => (
                                <motion.div key={i} variants={fadeUp}>
                                    <GridTestimonialCard t={t} />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            )}

            {/* ── HEART CTA ────────────────────────────────────────── */}
            {showHeartCTA && (
                <div className="py-10 bg-gradient-to-r from-primary-600 to-rose-500 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 text-7xl flex gap-10 items-center justify-center flex-wrap pointer-events-none select-none">
                        {['🌸', '🌺', '🌼', '🌹', '🌻'].map((f, i) => <span key={i}>{f}</span>)}
                    </div>
                    <div className="container mx-auto px-4 text-center text-white relative z-10">
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}
                            className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6"
                        >
                            <Heart className="w-8 h-8 text-white fill-white" />
                        </motion.div>
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            className="text-4xl font-bold mb-4"
                        >
                            Join 1,500+ Patients Who Found Their Health
                        </motion.h3>
                        <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
                            Your transformation story starts with a single consultation. Let Dr. Shweta guide you back to your best self.
                        </p>
                        <motion.a
                            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                            href="#appointment"
                            className="inline-block bg-white text-primary-600 font-bold py-4 px-10 rounded-full shadow-lg text-lg hover:bg-primary-50 transition-colors"
                        >
                            Book My Consultation
                        </motion.a>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Testimonials;