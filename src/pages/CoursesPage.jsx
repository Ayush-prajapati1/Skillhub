import React from 'react';
import Navbar from '../components/Navbar';
import Courses from '../components/Courses';
import Footer from '../components/Footer';

const CoursesPage = () => {
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-white selection:bg-primary/20 selection:text-primary">
                <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold text-slate-900 mb-6">Our Courses</h1>
                    <Courses />
                </section>
            </main>
            <Footer />
        </>
    );
};

export default CoursesPage;
