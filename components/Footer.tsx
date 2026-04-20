import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#0f0520] py-12 md:py-16">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-10">
                    <div className="lg:col-span-2">
                        <Link to="/" className="font-playfair text-2xl font-bold text-[#c9b8e0]">
                            Dr. <span className="text-[#f0a8cb]">Shweta</span>
                        </Link>
                        <p className="text-sm text-[#888] leading-relaxed mt-3 max-w-[280px]">
                            Homeopathic Physician · Life Coach · Health Coach. Helping women heal completely — mind, body, and medicine.
                        </p>
                    </div>
                    
                    <div>
                        <h4 className="text-[#ddd] text-[13px] font-bold tracking-widest uppercase mb-4">Quick Links</h4>
                        <div className="flex flex-col gap-2.5">
                            <a href="#about" className="text-[#888] text-sm hover:text-[#d4aaff] transition-colors">About</a>
                            <a href="#pillars" className="text-[#888] text-sm hover:text-[#d4aaff] transition-colors">How It Works</a>
                            <a href="#packages" className="text-[#888] text-sm hover:text-[#d4aaff] transition-colors">Packages</a>
                            <a href="#faq" className="text-[#888] text-sm hover:text-[#d4aaff] transition-colors">FAQ</a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-[#ddd] text-[13px] font-bold tracking-widest uppercase mb-4">Connect</h4>
                        <div className="flex flex-col gap-2.5">
                            <a href="#" className="text-[#888] text-sm hover:text-[#d4aaff] transition-colors">Instagram</a>
                            <a href="#" className="text-[#888] text-sm hover:text-[#d4aaff] transition-colors">YouTube</a>
                            <Link to="/appointment" className="text-[#888] text-sm hover:text-[#d4aaff] transition-colors">Free Discovery Call</Link>
                            <a href="mailto:connect@drshwetaempowers.com" className="text-[#888] text-sm hover:text-[#d4aaff] transition-colors">Email Me</a>
                        </div>
                    </div>
                </div>

                <hr className="border-none border-t border-white/5 mb-6" />

                <div className="flex flex-col md:flex-row justify-between items-center text-[13px] text-[#555] gap-2.5">
                    <span>© {new Date().getFullYear()} Dr. Shweta. All rights reserved.</span>
                    <span>Made with 💜 for women who deserve to heal.</span>
                </div>

                <p className="text-[12px] text-[#444] mt-4 leading-relaxed max-w-[700px]">
                    Disclaimer: The information on this website is for educational purposes only and does not constitute medical advice. Homeopathic coaching and wellness services are complementary in nature and do not replace professional medical diagnosis or treatment. Please consult your physician for any medical concerns.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
