import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import VideoTestimonials from './VideoTestimonials';

const Testimonials = () => {
    return (
        <section id="testimonials" className="pt-20 bg-cover bg-center bg-no-repeat relative overflow-hidden" style={{ backgroundImage: 'url("/testimonial.png")' }}>
            <div className="absolute inset-0 bg-primary-900/40" />
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-primary-200 font-semibold tracking-wide uppercase mb-3">Testimonials</h2>
                    <h3 className="text-4xl font-bold text-white ">What Our Patients Say</h3>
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
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-full relative">
                                <Quote className="absolute top-6 right-6 text-primary-200 w-10 h-10" />

                                <div className="flex items-center gap-1 mb-6 text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={16} fill={i < t.rating ? "currentColor" : "none"} strokeWidth={i < t.rating ? 0 : 2} className={i >= t.rating ? "text-slate-300" : ""} />
                                    ))}
                                </div>

                                <p className="text-slate-600 mb-8 italic relative z-10">"{t.content}"</p>

                                <div className="flex items-center gap-4 mt-auto">
                                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary-100" />
                                    <div>
                                        <h4 className="font-bold text-slate-900 ">{t.name}</h4>
                                        <span className="text-xs text-slate-500 uppercase tracking-wide">{t.role}</span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <VideoTestimonials />
        </section>
    );
};

export default Testimonials;