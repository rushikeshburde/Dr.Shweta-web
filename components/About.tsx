import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, Building } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-20 bg-white ">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl group">
                            <img
                                src="/dr-shweta-dubey.jpg"
                                alt="Dr. Shweta Dubey"
                                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                                <h3 className="text-white text-2xl font-bold">Dr. Shweta Dubey</h3>
                                <p className="text-slate-300">Homeopath & Mind-Body Healing Specialist</p>
                            </div>
                        </div>
                        {/* Decorative BG */}
                        {/* <div className="absolute top-10 -left-10 w-full h-full border-4 border-primary-200 rounded-2xl z-0 hidden md:block" /> */}
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">About The Doctor</h2>
                        <h3 className="text-4xl font-bold text-slate-900 mb-6">Dedicated to Your Health & Inner Balance</h3>
                        <p className="text-slate-600 mb-8 leading-relaxed">
                            Dr. Shweta Dubey is an integrative healing practitioner who combines medicibal treatment with advanced mind-conditioning techniques to address diseases at their root cause. Her approach goes beyond symptom management - focusing on understanding the emotional, neurological, and physiological factors influencing health
                        </p>

                        <div className="space-y-6">

                            <TimelineItem
                                icon={<Building size={20} />}
                                year="2010"
                                title="Founded DR.Shweta Dubey"
                                description="Established Dr.Shweta Dubey to bring premium healthcare standards to the community."
                            />
                            <TimelineItem
                                icon={<GraduationCap size={20} />}
                                year="2008"
                                title="Degree in Homeopathic Medicine"
                                description="BHMS / DIMAP / WELLNESS COACH. Advanced training in Mind-Body Medicine. Practitioner of Neuro_linguistic Programming principles. Clinical Experience in integrative and holistic healing"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const TimelineItem = ({ icon, year, title, description }: { icon: React.ReactNode, year: string, title: string, description: string }) => (
    <div className="flex gap-4 items-start group">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-100 text-primary-600 flex items-center justify-center group-hover:bg-primary-500 group-hover:text-slate-900 transition-colors duration-300">
            {icon}
        </div>
        <div>
            <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-bold text-primary-500">{year}</span>
                <h4 className="font-bold text-slate-900 ">{title}</h4>
            </div>
            <p className="text-sm text-slate-500 ">{description}</p>
        </div>
    </div>
);

export default About;
