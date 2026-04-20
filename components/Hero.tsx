import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section id="hero" className="bg-gradient-to-br from-[#fdf6ff] via-[#f3e8ff] to-[#ffe0ef] relative overflow-hidden py-20 px-0">
            <div className="absolute top-[-100px] right-[-150px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(161,81,122,0.12),transparent_70%)] rounded-full"></div>
            <div className="container-custom relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="flex items-center gap-2.5 mb-5">
                            <span className="w-2 h-2 bg-[#a1517a] rounded-full"></span>
                            <span className="text-[13px] font-bold text-[#a1517a] uppercase tracking-[1.2px]">
                                Homeopathy · Life Coaching · Holistic Healing
                            </span>
                        </div>
                        <h1 className="font-playfair text-[clamp(32px,4.5vw,52px)] leading-[1.2] mb-5 text-[#1a0a2e]">
                            Your Body Is Trying<br />to Tell You Something.<br />
                            <em className="not-italic bg-grad-custom bg-clip-text text-transparent">It's Time to Listen.</em>
                        </h1>
                        <p className="text-[17px] text-[#555] leading-[1.8] mb-8 max-w-[520px]">
                            Heal PCOS, Fibroids, Endometriosis and hormonal imbalances —
                            without surgery, without lifelong medication —
                            through a complete mind, body and medicine approach.
                        </p>
                        <div className="flex flex-wrap gap-4 items-center mb-9">
                            <Link to="/appointment" className="btn-primary-custom">
                                Apply for Free Discovery Call →
                            </Link>
                            <a href="#pillars" className="btn-outline-custom">
                                See How It Works
                            </a>
                        </div>
                        <div className="flex flex-wrap gap-7">
                            <div className="flex items-center gap-2 text-[13px] text-[#666] font-medium">
                                <span className="text-lg">🩺</span> Qualified Homeopathic Physician
                            </div>
                            <div className="flex items-center gap-2 text-[13px] text-[#666] font-medium">
                                <span className="text-lg">🧠</span> Certified Life & Health Coach
                            </div>
                            <div className="flex items-center gap-2 text-[13px] text-[#666] font-medium">
                                <span className="text-lg">🔒</span> 100% Confidential
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="bg-grad-custom rounded-3xl aspect-[4/5] flex items-center justify-center text-[80px] relative overflow-hidden shadow-[0_24px_60px_rgba(107,63,160,0.25)]">
                            <img src="/dr-shweta-dubey.jpg" alt="Dr. Shweta" className="w-full h-full object-cover" />
                            <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-black/30 to-transparent"></div>
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/95 py-2.5 px-4.5 rounded-[40px] text-[13px] font-bold text-[#6b3fa0] whitespace-nowrap z-10 shadow-[0_4px_16px_rgba(0,0,0,0.12)]">
                                ✦ Trusted by 100+ Women
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;