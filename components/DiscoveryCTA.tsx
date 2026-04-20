import React from 'react';
import { Link } from 'react-router-dom';

const DiscoveryCTA = () => {
    return (
        <section id="final-cta" className="py-24 bg-[#0f0520]">
            <div className="container-custom">
                <div className="max-w-[800px] mx-auto text-center">
                    <div className="tag-custom mx-auto !bg-white/10 !text-white !border-white/20">The Next Step</div>
                    <h2 className="h2-custom mt-6 mb-6 text-white">Ready to stop managing symptoms and start healing?</h2>
                    <p className="text-[18px] text-white/70 leading-relaxed mb-10">Let's connect for a 15-minute heart-to-heart discovery call. We'll discuss your challenges, and I'll explain how our integrated approach can help you reclaim your health.</p>
                    <Link to="/appointment" className="btn-primary-custom !bg-white !text-[#0f0520] hover:!bg-[#fdf6ff] transition-all">
                        Book Your Free Discovery Call
                    </Link>
                    <p className="text-[13px] text-white/40 mt-6 tracking-wide uppercase font-bold">Limited slots available for new patients this month.</p>
                </div>
            </div>
        </section>
    );
};

export default DiscoveryCTA;
