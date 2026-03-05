import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollProgress from './components/ScrollProgress';
import { AnimatePresence, motion } from 'framer-motion';

// Pages
import { HomePage, AboutPage, ServicesPage, ProcessPage, TestimonialsPage, ContactPage } from './components/Pages';
import Appointment from './components//Appointment'
const Preloader = () => (
 <motion.div
 initial={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 className="fixed inset-0 z-[100] flex items-center justify-center bg-white "
 >
 <div className="flex flex-col items-center">
 <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4"></div>
 <div className="text-xl font-bold text-slate-900 tracking-widest animate-pulse">LUMINA</div>
 </div>
 </motion.div>
);

const App = () => {
 const [loading, setLoading] = useState(true);

 useEffect(() => {
 const timer = setTimeout(() => setLoading(false), 2000);
 return () => clearTimeout(timer);
 }, []);

 return (
 <Router>
 <AnimatePresence>
 {loading && <Preloader />}
 </AnimatePresence>

 {!loading && (
 <main className="min-h-screen bg-white overflow-x-hidden selection:bg-primary-500 selection:text-white flex flex-col">
 <ScrollProgress />
 <Navbar />

 <Routes>
 <Route path="/" element={<HomePage />} />
 <Route path="/about" element={<AboutPage />} />
 <Route path="/services" element={<ServicesPage />} />
 <Route path="/process" element={<ProcessPage />} />
 <Route path="/testimonials" element={<TestimonialsPage />} />
 <Route path="/contact" element={<ContactPage />} />
 <Route path="/appointment" element={<Appointment />} />
 </Routes>

 <Footer />
 <FloatingWhatsApp />
 </main>
 )}
 </Router>
 );
};

export default App;