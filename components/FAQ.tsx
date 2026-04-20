import React, { useState } from 'react';

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    const faqs = [
        {
            q: "How long does it take to see results?",
            a: "While every body is different, most of our patients start feeling emotional lightness within 2-4 weeks. Physical healing of chronic conditions like PCOS often takes 3-6 months for lasting reversal."
        },
        {
            q: "Do you offer online consultations?",
            a: "Yes! We specialize in global online healing. All sessions happen via Zoom/Google Meet, and medicines are couriered to your doorstep anywhere in India (and guidance is provided for international patients)."
        },
        {
            q: "Are the medicines safe and non-toxic?",
            a: "Completely. Homeopathic medicines are highly diluted natural substances that are safe for all ages, including infants and pregnant women, with zero side effects."
        },
        {
            q: "I am already taking allopathic medicines. Can I start this?",
            a: "Yes. Our treatment works alongside your existing medication. We never ask you to stop your current pills suddenly. As you heal, your body will naturally require less medication, which we then taper off with your doctor's guidance."
        }
    ];

    const toggle = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20">
            <div className="container-custom max-w-[900px]">
                <div className="text-center mb-16">
                    <div className="tag-custom mx-auto">Your Questions</div>
                    <h2 className="h2-custom mt-4.5 mb-4.5 text-[#1a0a2e]">Everything You Need to Know</h2>
                </div>

                <div className="flex flex-col gap-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="faq-item-custom">
                            <button 
                                onClick={() => toggle(index)}
                                className="w-full text-left flex justify-between items-center py-5"
                            >
                                <h4 className="font-playfair text-[18px] font-bold text-[#1a0a2e] mb-0 pr-8">{faq.q}</h4>
                                <span className="text-2xl text-[#6b3fa0] shrink-0">{activeIndex === index ? '−' : '+'}</span>
                            </button>
                            {activeIndex === index && (
                                <div className="pb-5">
                                    <p className="text-[15px] text-[#555] leading-relaxed mb-0">{faq.a}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
