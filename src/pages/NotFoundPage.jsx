import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
    return (
        <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
            <div className="max-w-xl text-center py-20">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">404</p>
                <h1 className="mt-6 text-4xl font-bold text-slate-900">Page Not Found</h1>
                <p className="mt-4 text-slate-600">The page you are looking for does not exist. Please use the navigation above to continue.</p>
                <Link
                    to="/"
                    className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-white text-sm font-semibold shadow-lg shadow-primary/20 hover:bg-primary-hover transition-colors"
                >
                    Back to Home
                </Link>
            </div>
        </main>
    );
};

export default NotFoundPage;
