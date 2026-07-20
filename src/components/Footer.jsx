import React, { useState } from 'react';
import { GraduationCap, Send, Check } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Email is required');
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please provide a valid email');
    } else {
      setSubscribed(true);
      setEmail('');
      setError('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Brand block */}
          <div className="md:col-span-4 flex flex-col items-start">
            <a href="#home" className="flex items-center space-x-2 mb-6 group">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-md shadow-primary/20">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Skill<span className="text-primary">Hub</span>
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              We empower college students nationwide to bridge theoretical class lessons and enterprise-level coding execution.
            </p>
            {/* Socials */}
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-950 transition-all duration-200"
                aria-label="GitHub"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-red-600 transition-all duration-200"
                aria-label="YouTube"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163c-.272-1.022-1.074-1.826-2.099-2.099C19.558 3.5 12 3.5 12 3.5s-7.558 0-9.399.564c-1.025.273-1.827 1.077-2.1 2.099C0 8.002 0 12 0 12s0 3.998.564 5.837c.273 1.022 1.075 1.826 2.1 2.099C4.442 20.5 12 20.5 12 20.5s7.558 0 9.399-.564c1.025-.273 1.827-1.077 2.1-2.099.564-1.839.564-5.837.564-5.837s0-3.998-.564-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-sky-500 transition-all duration-200"
                aria-label="Twitter"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links columns */}
          <div className="md:col-span-2">
            <h4 className="font-display font-bold text-white text-sm tracking-wider uppercase mb-6">Platform</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">Popular Courses</a></li>
              <li><a href="#why-us" className="hover:text-white transition-colors">Why Skill Hub</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Success Stories</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-bold text-white text-sm tracking-wider uppercase mb-6">Resources</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#faqs" className="hover:text-white transition-colors">FAQs Help</a></li>
              <li><a href="#home" className="hover:text-white transition-colors">Syllabus Guide</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Mentorship Portal</a></li>
              <li><a href="#home" className="hover:text-white transition-colors">Terms & Privacy</a></li>
            </ul>
          </div>

          {/* Newsletter signup */}
          <div className="md:col-span-4">
            <h4 className="font-display font-bold text-white text-sm tracking-wider uppercase mb-6">Newsletter</h4>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Get the latest updates about upcoming tech cohorts, open-source workshops, and hiring drives.
            </p>
            <form onSubmit={handleSubscribe} className="relative flex flex-col">
              <div className="relative flex items-center">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  className={`w-full bg-slate-800 border rounded-xl pl-4 pr-12 py-3 text-slate-100 text-sm focus:outline-none transition-colors ${
                    error ? 'border-rose-500' : 'border-slate-800 focus:border-primary'
                  }`}
                />
                <button
                  type="submit"
                  className="absolute right-1.5 bg-primary hover:bg-primary-hover text-white w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  {subscribed ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                </button>
              </div>
              {error && <span className="text-rose-500 text-xs mt-1.5 font-medium">{error}</span>}
              {subscribed && <span className="text-green-500 text-xs mt-1.5 font-medium">Successfully subscribed!</span>}
            </form>
          </div>
        </div>

        {/* Bottom copyright block */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Student Skill Hub. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#home" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#home" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#home" className="hover:text-slate-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
