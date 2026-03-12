import React from 'react';
import { useLocation } from 'react-router-dom';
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
        <div style={{ position: 'relative' }}>
            {/* Standalone logo, separate from the nav pills */}
            <img
                src={logo}
                alt="Dr. Shweta Logo"
                style={{
                    position: 'absolute',
                    left: '1.5rem',
                    top: '1em',
                    height: '120px',
                    width: 'auto',
                    zIndex: 100,
                    objectFit: 'contain',
                }}
            />
            <PillNav
                items={navItems}
                activeHref={location.pathname}
                ease="power2.easeOut"
                baseColor="#1e293b"
                pillColor="#ffffff"
                hoveredPillTextColor="#ffffff"
                pillTextColor="#1e293b"
                initialLoadAnimation={true}
            />
        </div>
    );
};

export default Navbar;