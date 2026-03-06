import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { VIDEO_TESTIMONIALS } from '../constants';

const VideoTestimonials = () => {
    return (
        <div className="pb-20 relative z-10">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-primary-200 font-semibold tracking-wide uppercase mb-3">Real Stories</h2>
                    <h3 className="text-4xl font-bold text-white ">Patient Video Testimonials</h3>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {VIDEO_TESTIMONIALS.map((video) => (
                        <motion.div
                            key={video.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="group relative rounded-2xl overflow-hidden shadow-lg bg-black aspect-[9/16] md:aspect-video"
                        >
                            <img
                                src={video.thumbnail}
                                alt={video.name}
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-300"
                            />

                            <div className="absolute inset-0 flex items-center justify-center">
                                <button className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 border-2 border-white/50">
                                    <Play size={32} fill="white" />
                                </button>
                            </div>

                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                                <h4 className="text-white text-lg font-bold">{video.name}</h4>
                                <p className="text-white/80 text-sm">{video.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VideoTestimonials;