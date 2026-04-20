import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { VIDEO_TESTIMONIALS } from '../constants';

const VideoCard = ({ video, index }: { video: typeof VIDEO_TESTIMONIALS[0]; index: number }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);

    const togglePlay = () => {
        if (!videoRef.current) return;
        if (isPlaying) {
            videoRef.current.pause();
        } else {
            videoRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const toggleMute = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!videoRef.current) return;
        videoRef.current.muted = !isMuted;
        setIsMuted(!isMuted);
    };

    const handlePause = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!videoRef.current) return;
        videoRef.current.pause();
        setIsPlaying(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="relative rounded-2xl overflow-hidden shadow-xl bg-black aspect-[9/16] cursor-pointer group"
            onClick={togglePlay}
        >
            {/* Video element */}
            <video
                ref={videoRef}
                src={video.videoUrl}
                muted={isMuted}
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
                onEnded={() => setIsPlaying(false)}
            />

            {/* Play button overlay — visible when paused */}
            {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/50 group-hover:scale-110 transition-transform duration-300">
                        <Play size={28} fill="white" stroke="white" />
                    </div>
                </div>
            )}

            {/* Controls bar — visible when playing */}
            {isPlaying && (
                <div className="absolute bottom-0 left-0 right-0 p-3 flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                        onClick={handlePause}
                        className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    >
                        <Pause size={16} />
                    </button>
                    <button
                        onClick={toggleMute}
                        className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    >
                        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                </div>
            )}

            {/* Label at top */}
            {!isPlaying && (
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <h4 className="text-white text-base font-bold">{video.name}</h4>
                    <p className="text-white/70 text-sm">{video.role}</p>
                </div>
            )}
        </motion.div>
    );
};

const VideoTestimonials = () => {
    return (
        <div className="pb-10 relative z-10">
            <div className="container mx-auto px-4">
                <div className="text-center mb-8">
                    <h2 className="text-slate-900 font-semibold tracking-wide uppercase mb-3">Real Stories</h2>
                    <h3 className="text-4xl font-bold text-white ">Patient Video Testimonials</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {VIDEO_TESTIMONIALS.map((video, index) => (
                        <VideoCard key={video.id} video={video} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VideoTestimonials;