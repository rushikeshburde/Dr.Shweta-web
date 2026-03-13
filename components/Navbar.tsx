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
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', paddingLeft: '30px', paddingRight: '1.5rem', gap: '20px' }}>
            {/* Logo positioned next to navbar */}
            <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
                <img
                    src={logo}
                    alt="Dr. Shweta Logo"
                    style={{
                        height: '150px',
                        width: 'auto',
                        zIndex: 100,
                        objectFit: 'contain',
                        flexShrink: 0,
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                    }}
                />
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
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
    );
};

export default Navbar;