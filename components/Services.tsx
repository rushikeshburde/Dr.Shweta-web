import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../constants';

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

const Services = () => {
    return (
        <section
            id="services"
            className="py-20 relative bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/services-bg.png')" }}
        >
            {/* Overlay to ensure text and cards remain readable over the image */}
            <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px]"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">Our Services</h2>
                    <h3 className="text-4xl font-bold text-slate-900 mb-4">Comprehensive Holistic Care Solutions</h3>
                    <p className="text-slate-600 ">
                        We provide personalized homeopathic care focused ontrating the root cause and restoring long-term balanced and wellness.
                    </p>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {SERVICES.map((service) => (
                        <motion.div
                            key={service.id}
                            variants={item}
                            className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700" />

                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-500 group-hover:text-slate-900 transition-colors duration-300">
                                    {service.icon}
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                                <p className="text-slate-600 mb-6 line-clamp-2">
                                    {service.description}
                                </p>
                                <button className="flex items-center text-primary-600 font-medium group-hover:gap-2 transition-all">
                                    Learn More <ArrowRight size={16} className="ml-1" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
