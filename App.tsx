import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollProgress from './components/ScrollProgress';

// Pages
import { HomePage, AboutPage, ServicesPage, ProcessPage, TestimonialsPage, ContactPage } from './components/Pages';
import Appointment from './components//Appointment'

const App = () => {
    return (
        <Router>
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
        </Router>
    );
};

export default App;