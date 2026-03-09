import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import Button from './ui/Button';
import BookAppointmentButton from './ui/BookAppointmentButton';

interface NavbarProps { }

const Navbar: React.FC<NavbarProps> = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? 'bg-white/80 backdrop-blur-md shadow-md py-4'
                : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
<<<<<<< HEAD
                    <img 
                        src="/logo dr.png" 
                        alt="Dr. Shweta Logo" 
                        className="h-12 w-auto object-contain flex-shrink-0 transition-transform group-hover:scale-105" 
                    />
                    <span className={`font-bold text-lg md:text-xl tracking-tight hidden sm:inline ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`}>
                        DR.Shweta
                    </span>
=======
                    <img
                        src="/logo dr.png"
                        alt="Dr. Shweta Logo"
                        className="h-16 md:h-20 w-auto object-contain flex-shrink-0 transition-transform group-hover:scale-105"
                    />

>>>>>>> e68bb8395055da9e1ec41958f92b879f2e0470c6
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-8">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.name}
                            to={link.href}
                            className={`text-sm font-medium hover:text-primary-500 transition-colors relative group ${location.pathname === link.href ? 'text-primary-500 ' : 'text-slate-600 '
                                }`}
                        >
                            {link.name}
                            <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary-500 transition-all group-hover:w-full ${location.pathname === link.href ? 'w-full' : 'w-0'}`}></span>
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <Link to="/contact">
                        <BookAppointmentButton>Book Now</BookAppointmentButton>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-slate-800 "
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`font-medium ${location.pathname === link.href ? 'text-primary-500' : 'text-slate-700 '}`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="flex justify-center">
                                <BookAppointmentButton className="w-full">Book Appointment</BookAppointmentButton>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;