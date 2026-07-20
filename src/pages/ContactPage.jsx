import React from 'react';
import Navbar from '../components/Navbar';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const ContactPage = () => {
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-white selection:bg-primary/20 selection:text-primary">
                <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold text-slate-900 mb-6">Contact Us</h1>
                    <Contact />
                </section>
            </main>
            <Footer />
        </>
    );
};

export default ContactPage;
