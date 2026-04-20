import React from 'react';

const About = ({ showHeroBanner = true }: { showHeroBanner?: boolean }) => {
    return (
        <section id="about" className="py-20">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="bg-grad-custom rounded-3xl aspect-[5/6] relative overflow-hidden shadow-[0_24px_50px_rgba(107,63,160,0.15)]">
                            <img src="/dr-shweta-dubey.jpg" alt="Dr. Shweta Dubey" className="w-full h-full object-cover" />
                        </div>
                    </div>
                    <div>
                        <div className="tag-custom">Meet Your Healer</div>
                        <h2 className="h2-custom text-[#1a0a2e] mb-4.5">Dr. Shweta Dubey</h2>
                        <p className="text-[14px] font-bold text-[#a1517a] uppercase tracking-widest mb-6">BHMS · DIMAP · Practitioner of NLP Principles</p>
                        
                        <div className="text-[16px] text-[#555] leading-[1.8] flex flex-col gap-4">
                            <p>With over 18 years of clinical experience, Dr. Shweta Dubey has helped thousands of women rediscover their health and vitality. She is not just a homeopathic physician; she is a dedicated guide for women navigating complex hormonal and emotional health challenges.</p>
                            <p>Her journey into holistic healing was driven by a deep realization: that physical symptoms are often the body's way of communicating unresolved emotional shocks and lifestyle imbalances. By combining classical homeopathy with GNM (German New Medicine) and Mind-Method techniques, she creates a space where real, permanent healing can happen.</p>
                            <p>Dr. Shweta specializes in treating chronic gynecological disorders — specifically PCOS, Fibroids, Endometriosis, and Infertility — by addressing the root emotional conflicts and providing gentle, effective homeopathic care.</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <div className="p-4 bg-[#fdf6ff] rounded-2xl border border-[#f0eaff]">
                                <span className="text-[20px] font-bold text-[#6b3fa0] block">18+ Years</span>
                                <span className="text-[13px] text-[#888]">Clinical Excellence</span>
                            </div>
                            <div className="p-4 bg-[#fdf6ff] rounded-2xl border border-[#f0eaff]">
                                <span className="text-[20px] font-bold text-[#6b3fa0] block">1500+</span>
                                <span className="text-[13px] text-[#888]">Women Healed</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
