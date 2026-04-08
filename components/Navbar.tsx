import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import './Navbar.css';

const logo = '/logo dr.png';

// Separate the last link (Book Appointment) as a CTA
const regularLinks = NAV_LINKS.slice(0, -1);
const ctaLink = NAV_LINKS[NAV_LINKS.length - 1];

const Navbar: React.FC = () => {
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const backdropRef = useRef<HTMLDivElement>(null);

    // Scroll listener for shadow / blur intensification
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    // Close mobile menu when clicking backdrop
    const handleBackdropClick = () => setMenuOpen(false);

    return (
        <>
            {/* Fixed navbar */}
            <header className={`navbar-wrapper${scrolled ? ' scrolled' : ''}`}>
                <div className="navbar-inner">
                    {/* Logo */}
                    <a href="/" className="navbar-logo" aria-label="Dr. Shweta – Home">
                        <img src={logo} alt="Dr. Shweta Logo" />
                    </a>

                    {/* Desktop links */}
                    <ul className="navbar-links" role="menubar">
                        {regularLinks.map(link => (
                            <li key={link.href} role="none">
                                {link.href === '/' ? (
                                    <a
                                        role="menuitem"
                                        href="/"
                                        className={`nav-link${location.pathname === '/' ? ' active' : ''}`}
                                    >
                                        <span className="nav-link-text">{link.name}</span>
                                    </a>
                                ) : (
                                    <Link
                                        role="menuitem"
                                        to={link.href}
                                        className={`nav-link${location.pathname === link.href ? ' active' : ''}`}
                                    >
                                        <span className="nav-link-text">{link.name}</span>
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>

                    {/* CTA button */}
                    <Link to={ctaLink.href} className="nav-cta" aria-label={ctaLink.name}>
                        <span className="nav-cta-pulse" aria-hidden="true" />
                        {ctaLink.name}
                    </Link>

                    {/* Hamburger */}
                    <button
                        className={`nav-hamburger${menuOpen ? ' open' : ''}`}
                        onClick={() => setMenuOpen(v => !v)}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                    >
                        <span className="hamburger-bar" />
                        <span className="hamburger-bar" />
                        <span className="hamburger-bar" />
                    </button>
                </div>
            </header>

            {/* Mobile menu overlay */}
            <div className={`nav-mobile-menu${menuOpen ? ' is-open' : ''}`} role="dialog" aria-label="Mobile navigation">
                <div className="nav-mobile-backdrop" ref={backdropRef} onClick={handleBackdropClick} />
                <div className="nav-mobile-panel">
                    <ul className="mobile-link-list">
                        {regularLinks.map(link => (
                            <li key={link.href}>
                                {link.href === '/' ? (
                                    <a
                                        href="/"
                                        className={`mobile-nav-link${location.pathname === '/' ? ' active' : ''}`}
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        {link.name}
                                    </a>
                                ) : (
                                    <Link
                                        to={link.href}
                                        className={`mobile-nav-link${location.pathname === link.href ? ' active' : ''}`}
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                )}
                            </li>
                        ))}
                        <li>
                            <Link
                                to={ctaLink.href}
                                className="mobile-nav-link mobile-cta"
                                onClick={() => setMenuOpen(false)}
                            >
                                {ctaLink.name}
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Spacer so content doesn't hide behind fixed nav */}
            <div className="navbar-offset" aria-hidden="true" />
        </>
    );
};

export default Navbar;