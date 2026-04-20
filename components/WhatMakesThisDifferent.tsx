import React from 'react';

const WhatMakesThisDifferent = () => {
    return (
        <section id="philosophy" className="py-20 bg-[#f9f4ff]">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="bg-grad-custom rounded-[20px] p-10 md:p-[40px_36px] text-white font-playfair text-[clamp(18px,2.5vw,26px)] leading-[1.5] relative">
                        <span className="absolute top-2.5 left-6 text-80px leading-none opacity-30 font-playfair select-none text-[80px]">
                            "
                        </span>
                        Your PCOS is not just a hormone problem.<br /><br />
                        Your fibroid is not just a physical growth.<br /><br />
                        Your body is expressing something your life has not yet been allowed to resolve.
                    </div>
                    <div>
                        <div className="tag-custom">A Different Kind of Healing</div>
                        <h2 className="h2-custom mb-4.5">Medicine That Sees You. Not Just Your Diagnosis.</h2>
                        <p className="text-base text-[#555] leading-[1.8] mb-4">In homeopathy, we have always believed in treating the whole person — not the disease. Every symptom has a story. Every illness has an emotional root. Every body has its own language.</p>
                        <p className="text-base text-[#555] leading-[1.8] mb-4">As a qualified homeopathic physician and certified life and health coach, I combine the science of classical homeopathy with the power of emotional healing, NLP, and lifestyle transformation — to give you a complete path back to yourself.</p>
                        <p className="text-base text-[#555] leading-[1.8] mb-4">You don't just get a medicine. You get someone who listens to your whole story — and builds your healing around <em>you</em>.</p>
                        <a href="#pillars" className="btn-outline-custom mt-2.5">See My Approach →</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhatMakesThisDifferent;
