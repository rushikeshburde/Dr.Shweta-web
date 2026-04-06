import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import { BookingProvider } from './components/BookingContext';
import BookingModal from './components/BookingModal';

// Pages
import { HomePage, AboutPage, ServicesPage, ProcessPage, TestimonialsPage, ContactPage, AppointmentPage } from './components/Pages';

const App = () => {
    return (
        <BookingProvider>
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
                        <Route path="/appointment" element={<AppointmentPage />} />
                    </Routes>

                    <Footer />
                </main>
            </Router>
            <BookingModal />
        </BookingProvider>
    );
};

export default App;