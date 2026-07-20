import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Courses from '../components/Courses';
import WhyChooseUs from '../components/WhyChooseUs';
import Mentors from '../components/Mentors';
import Testimonials from '../components/Testimonials';
import FAQs from '../components/FAQs';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage = () => {
    return (
        <>
            <Navbar />
            <div className="relative min-h-screen bg-white selection:bg-primary/20 selection:text-primary">
                <Hero />
                <About />
                <Courses />
                <WhyChooseUs />
                <Mentors />
                <Testimonials />
                <FAQs />
                <Contact />
                <Footer />
            </div>
        </>
    );
};

export default HomePage;
