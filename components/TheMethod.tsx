import React from 'react';

const TheMethod = () => {
    const pillars = [
        {
            num: "01",
            title: "Emotional Mapping (GNM)",
            desc: "Identifying the specific emotional shock or conflict that triggered the physical disease in your body.",
            icon: "🧠"
        },
        {
            num: "02",
            title: "Mind-Method Homeopathy",
            desc: "Gentle, non-toxic medicines chosen based on your unique mental and emotional blueprint.",
            icon: "🌿"
        },
        {
            num: "03",
            title: "Subconscious Rewiring (NLP)",
            desc: "Breaking the mental patterns and limiting beliefs that keep you stuck in a cycle of illness.",
            icon: "⚡"
        },
        {
            num: "04",
            title: "Bio-Individual Nutrition",
            desc: "Eating for your specific hormones and metabolic needs — no generic charts, no starving.",
            icon: "🍎"
        },
        {
            num: "05",
            title: "Sustainable Lifestyle Habits",
            desc: "Simple, powerful daily changes that make healing permanent and prevent future relapses.",
            icon: "✨"
        }
    ];

    return (
        <section id="pillars" className="py-20">
            <div className="container-custom">
                <div className="text-center max-w-[800px] mx-auto mb-16">
                    <div className="tag-custom mx-auto">The Framework</div>
                    <h2 className="h2-custom mt-4.5 mb-4.5 text-[#1a0a2e]">The 5 Pillars of Holistic Transformation</h2>
                    <p className="lead-custom text-[#555]">We don't just patch up symptoms. We rebuild your health from the ground up by addressing every layer of your existence.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pillars.map((pillar, index) => (
                        <div key={index} className="pillar-card-custom">
                            <span className="text-3xl mb-4 block">{pillar.icon}</span>
                            <span className="text-[12px] font-bold text-[#a1517a] uppercase tracking-widest mb-1.5 block">
                                Pillar {pillar.num}
                            </span>
                            <h3 className="font-playfair text-[22px] font-bold text-[#1a0a2e] mb-3.5">{pillar.title}</h3>
                            <p className="text-[15px] text-[#555] leading-relaxed mb-0">{pillar.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TheMethod;
