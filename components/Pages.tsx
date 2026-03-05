import React, { useEffect } from 'react';
import Hero from './Hero';
import About from './About';
import Services from './Services';
import Process from './Process';
import Testimonials from './Testimonials';
import VideoTestimonials from './VideoTestimonials';
import Appointment from './Appointment';
import FAQ from './FAQ';
import WhyChooseUs from './WhyChooseUs';
import Team from './Team';

// Scroll to top on route change
const useScrollToTop = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
};

export const HomePage = () => {
    useScrollToTop();
    return (
        <>
            <Hero />
            <About />
            <Services />
            <Team />
            <WhyChooseUs />
            <Process />
            <Testimonials />
            <VideoTestimonials />
            <Appointment />
            <FAQ />
        </>
    );
};

export const AboutPage = () => {
    useScrollToTop();
    return (
        <div className="pt-20">
            <About />
            <Team />
            <WhyChooseUs />
        </div>
    );
};

export const ServicesPage = () => {
    useScrollToTop();
    return (
        <div className="pt-20">
            <Services />
            <Process />
        </div>
    );
};

export const ProcessPage = () => {
    useScrollToTop();
    return (
        <div className="pt-20">
            <Process />
            <Appointment />
        </div>
    );
};

export const TestimonialsPage = () => {
    useScrollToTop();
    return (
        <div className="pt-20">
            <Testimonials />
            <VideoTestimonials />
        </div>
    );
};

export const ContactPage = () => {
    useScrollToTop();
    return (
        <div className="pt-20">
            <Appointment />
            <FAQ />
        </div>
    );
};