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
import StatsHighlight from './StatsHighlight';
import DiscoveryCTA from './DiscoveryCTA';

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
            <About showHeroBanner={false} />
            <ProblemSection />
            <Services />
            <TheRealProblem />
            <WhatMakesThisDifferent />
            <Team />
            <TheMethod />
            <DiscoveryCTA />
            <Testimonials showMoreStories={false} showStats={false} showHero={false} showHeartCTA={false} />

            <Appointment showHeroBanner={false} showContactCards={false} />
            <FAQ />
        </>
    );
};

export const AboutPage = () => {
    useScrollToTop();
    return (
        <div className="pt-10">
            <About />
            <Team />
            <WhyChooseUs />
            <DiscoveryCTA />
        </div>
    );
};

export const ServicesPage = () => {
    useScrollToTop();
    return (
        <div className="pt-10">
            <Services />
            <TheRealProblem />
        </div>
    );
};

export const ProcessPage = () => {
    useScrollToTop();
    return (
        <div className="pt-10">
            <TheMethod />
            <WhatMakesThisDifferent />
            <Process />
        </div>
    );
};

export const TestimonialsPage = () => {
    useScrollToTop();
    return (
        <div className="pt-10">
            <Testimonials />

        </div>
    );
};

export const ContactPage = () => {
    useScrollToTop();
    return (
        <div className="pt-10">
            <Appointment />
            <FAQ />
        </div>
    );
};

export const AppointmentPage = () => {
    useScrollToTop();
    return (
        <div className="pt-10">
            <DiscoveryCTA />
            <ChooseYourJourney />
            <Appointment />
        </div>
    );
};