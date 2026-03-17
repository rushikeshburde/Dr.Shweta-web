import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import PillNav from './PillNav';
const logo = '/logo dr.png';

const Navbar: React.FC = () => {
    const location = useLocation();

    const navItems = NAV_LINKS.map(link => ({
        label: link.name,
        href: link.href,
    }));

    return (
        <nav className="w-full z-[1000] bg-white/80 backdrop-blur-md md:bg-transparent md:backdrop-blur-none">
            <div className="relative flex items-center justify-between md:justify-center w-full px-4 md:px-12 py-3 md:py-0 gap-4 md:gap-8 max-w-[1600px] mx-auto">
                {/* Logo positioned next to navbar */}
                <Link to="/" className="flex items-center flex-shrink-0 z-[1002]">
                    <img
                        src={logo}
                        alt="Dr. Shweta Logo"
                        className="h-12 sm:h-14 md:h-24 lg:h-32 w-auto object-contain filter drop-shadow-sm md:drop-shadow-md"
                    />
                </Link>
                <div className="flex items-center z-[1002]">
                    <PillNav
                        items={navItems}
                        activeHref={location.pathname}
                        ease="power2.easeOut"
                        baseColor="#fb7185"
                        pillColor="#ffffff"
                        hoveredPillTextColor="#1e293b"
                        pillTextColor="#1e293b"
                        initialLoadAnimation={true}
                    />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;