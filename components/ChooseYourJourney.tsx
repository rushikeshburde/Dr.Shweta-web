import React from 'react';
import { Link } from 'react-router-dom';

const ChooseYourJourney = () => {
    const plans = [
        {
            name: "Kickstart Healing",
            priceOrig: "₹2,500",
            priceNow: "₹1,500",
            duration: "1 Deep-Dive Session",
            features: [
                "1-on-1 Root Cause Analysis",
                "Personalized Healing Roadmap",
                "Initial Homeopathic Guidance",
                "Emotional Mapping (GNM)"
            ],
            popular: false
        },
        {
            name: "3-Month Deep Healing",
            priceOrig: "₹18,000",
            priceNow: "₹12,000",
            duration: "90 Days of Support",
            features: [
                "6 Personalized 1-on-1 Sessions",
                "Full Homeopathic Protocol",
                "NLP Subconscious Rewiring",
                "Customized Nutrition Plan",
                "WhatsApp Support Access"
            ],
            popular: true
        },
        {
            name: "6-Month Transformation",
            priceOrig: "₹36,000",
            priceNow: "₹24,000",
            duration: "The Complete Journey",
            features: [
                "12 Personalized 1-on-1 Sessions",
                "Deep Chronic Disease Reversal",
                "Intensive Emotional Clearing",
                "Priority Support Access",
                "Lifetime Wellness Strategy"
            ],
            popular: false
        }
    ];

    return (
        <section id="packages" className="py-20">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <div className="tag-custom mx-auto">Choose Your Path</div>
                    <h2 className="h2-custom mt-4.5 mb-4.5 text-[#1a0a2e]">Ready to Start Your Healing?</h2>
                    <p className="lead-custom text-[#555] max-w-[700px] mx-auto">Select the journey that best fits your goals. Every plan is designed to move you from surviving to thriving.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                    {plans.map((plan, index) => (
                        <div key={index} className={`bg-white border rounded-3xl p-8 flex flex-col relative transition-all duration-300 hover:shadow-[0_20px_50px_rgba(107,63,160,0.1)] ${plan.popular ? 'border-[#6b3fa0] scale-105 shadow-[0_15px_40px_rgba(107,63,160,0.08)]' : 'border-[#e8dfff]'}`}>
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-grad-custom text-white text-[12px] font-bold py-1.5 px-4 rounded-full uppercase tracking-widest shadow-lg">
                                    Highly Recommended
                                </div>
                            )}
                            
                            <h3 className="font-playfair text-2xl font-bold text-[#1a0a2e] mb-2">{plan.name}</h3>
                            <p className="text-[14px] text-[#a1517a] font-bold mb-6">{plan.duration}</p>
                            
                            <div className="mb-8">
                                <span className="text-[#888] line-through text-[16px] mr-2">{plan.priceOrig}</span>
                                <span className="text-3xl font-bold text-[#6b3fa0]">{plan.priceNow}</span>
                            </div>

                            <div className="flex-grow">
                                <ul className="list-none p-0 flex flex-col gap-4 mb-10">
                                    {plan.features.map((feature, fIndex) => (
                                        <li key={fIndex} className="text-[15px] text-[#555] flex gap-3">
                                            <span className="text-[#6b3fa0] font-bold">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <Link to="/appointment" className={`btn-primary-custom text-center block w-full !px-0 ${!plan.popular ? '!bg-white !text-[#6b3fa0] border !border-[#6b3fa0]' : ''}`}>
                                Apply Now
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ChooseYourJourney;
