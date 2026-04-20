import React from 'react';

const ForWho = () => {
    return (
        <section id="for-who" className="py-20 bg-[#fdf6ff]">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <div className="tag-custom">Is This You?</div>
                        <h2 className="h2-custom mb-8 text-[#1a0a2e]">This Is For You If...</h2>
                        
                        <div className="flex flex-col gap-5">
                            {[
                                "You are tired of 'managing' symptoms and want to find the root cause.",
                                "You want to heal naturally without lifelong dependency on pills.",
                                "You are ready to look at your emotions and lifestyle as part of your health.",
                                "You want a doctor who treats you like a human, not a case number.",
                                "You value a deep, personalized approach over quick fixes."
                            ].map((item, index) => (
                                <div key={index} className="flex gap-4 items-start group">
                                    <span className="w-6 h-6 bg-[#6b3fa0]/10 rounded-full flex items-center justify-center text-[#6b3fa0] text-sm shrink-0 mt-0.5 group-hover:bg-[#6b3fa0] group-hover:text-white transition-colors">✓</span>
                                    <p className="text-[16px] text-[#555] leading-relaxed m-0">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 md:p-10 shadow-[0_20px_50px_rgba(107,63,160,0.08)] border border-[#f0eaff]">
                        <h3 className="font-playfair text-2xl font-bold text-[#1a0a2e] mb-6">Conditions I Specialize In</h3>
                        
                        <div className="flex flex-wrap gap-2.5 mb-8">
                            {[
                                "PCOS / PCOD", "Fibroids", "Endometriosis", "Infertility", 
                                "Thyroid Issues", "Hormonal Acne", "Irregular Periods", 
                                "Anxiety & Stress", "Chronic Fatigue"
                            ].map((condition, index) => (
                                <span key={index} className="bg-[#f5f0ff] text-[#6b3fa0] text-[13px] font-bold px-4 py-2 rounded-full border border-[#e8dfff]">
                                    {condition}
                                </span>
                            ))}
                        </div>

                        <h4 className="text-[14px] font-bold text-[#a1517a] uppercase tracking-widest mb-4">Common Challenges We Solve:</h4>
                        <ul className="list-none p-0 flex flex-col gap-3">
                            {[
                                "Weight loss plateaus despite dieting",
                                "Mood swings and emotional exhaustion",
                                "The fear of surgery or long-term medication",
                                "The frustration of 'unexplained' symptoms"
                            ].map((item, index) => (
                                <li key={index} className="text-[#666] text-[15px] flex gap-3 items-center">
                                    <span className="text-[#a1517a]">✦</span> {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ForWho;
