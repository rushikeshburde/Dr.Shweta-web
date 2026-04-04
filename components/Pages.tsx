import React, { useEffect } from 'react';
import Hero from './Hero';
import About from './About';
import Services from './Services';
import Process from './Process';
import Testimonials from './Testimonials';

import Appointment from './Appointment';
import FAQ from './FAQ';
import WhyChooseUs from './WhyChooseUs';
import ProblemSection from './ProblemSection';
import Team from './Team';
import TheRealProblem from './TheRealProblem';
import WhatMakesThisDifferent from './WhatMakesThisDifferent';
import TheMethod from './TheMethod';
import ChooseYourJourney from './ChooseYourJourney';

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
            <ProblemSection />
            <About showHeroBanner={false} />
            <Services />
            <TheRealProblem />
            <WhatMakesThisDifferent />
            <Team />
            <WhyChooseUs />
            <TheMethod />
            <Process />
            <Testimonials showMoreStories={false} />

            <Appointment showHeroBanner={false} showContactCards={false} />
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
            <TheRealProblem />
            <WhatMakesThisDifferent />
            <Process />
        </div>
    );
};

export const ProcessPage = () => {
    useScrollToTop();
    return (
        <div className="pt-20">
            <TheMethod />
            <Process />
            <ChooseYourJourney />
            <Appointment />
        </div>
    );
};

export const TestimonialsPage = () => {
    useScrollToTop();
    return (
        <div className="pt-20">
            <Testimonials />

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