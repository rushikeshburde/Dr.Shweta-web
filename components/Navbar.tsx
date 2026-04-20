import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <nav className="sticky top-0 bg-white/97 backdrop-blur-md border-b border-[#f0eaff] z-[100] py-3.5">
            <div className="container-custom">
                <div className="flex items-center justify-between">
                    <Link to="/" className="font-playfair text-xl font-bold text-[#6b3fa0]">
                        Dr. <span className="text-[#a1517a]">Shweta</span>
                    </Link>
                    
                    <ul className="hidden md:flex items-center gap-7 list-none">
                        <li><a href="#about" className="text-sm font-medium text-[#555] hover:text-[#6b3fa0] transition-colors">About</a></li>
                        <li><a href="#pillars" className="text-sm font-medium text-[#555] hover:text-[#6b3fa0] transition-colors">How It Works</a></li>
                        <li><a href="#packages" className="text-sm font-medium text-[#555] hover:text-[#6b3fa0] transition-colors">Packages</a></li>
                        <li><a href="#faq" className="text-sm font-medium text-[#555] hover:text-[#6b3fa0] transition-colors">FAQ</a></li>
                        <li>
                            <Link to="/appointment" className="btn-primary-custom !py-2.5 !px-6 !text-sm">
                                Free Discovery Call
                            </Link>
                        </li>
                    </ul>

                    <div 
                        className="md:hidden flex flex-col gap-1.5 cursor-pointer p-1" 
                        onClick={toggleMenu}
                    >
                        <span className={`block w-6 h-0.5 bg-[#6b3fa0] rounded-sm transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`block w-6 h-0.5 bg-[#6b3fa0] rounded-sm transition-all ${menuOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`block w-6 h-0.5 bg-[#6b3fa0] rounded-sm transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </div>
                </div>

                <div className={`${menuOpen ? 'flex' : 'hidden'} md:hidden flex-col bg-white border-t border-[#f0eaff] mt-4 pb-6`}>
                    <a href="#about" className="text-[#444] text-base font-medium py-3 border-b border-[#f5f0ff]" onClick={toggleMenu}>About</a>
                    <a href="#pillars" className="text-[#444] text-base font-medium py-3 border-b border-[#f5f0ff]" onClick={toggleMenu}>How It Works</a>
                    <a href="#packages" className="text-[#444] text-base font-medium py-3 border-b border-[#f5f0ff]" onClick={toggleMenu}>Packages</a>
                    <a href="#faq" className="text-[#444] text-base font-medium py-3 border-b border-[#f5f0ff]" onClick={toggleMenu}>FAQ</a>
                    <Link to="/appointment" className="text-[#6b3fa0] text-base font-bold pt-4" onClick={toggleMenu}>
                        → Apply for Free Discovery Call
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;