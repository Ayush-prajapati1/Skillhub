import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight, Star, GraduationCap, Briefcase } from 'lucide-react';
import heroIllustration from '../assets/hero-illustration.jpg';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center bg-radial from-blue-50/50 via-white to-white overflow-hidden"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl -translate-x-1/2"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-300/10 rounded-full blur-3xl translate-x-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-1.5 self-center lg:self-start bg-blue-50 border border-blue-100/70 text-primary px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide mb-6 uppercase"
            >
              <Star className="w-3.5 h-3.5 fill-primary" />
              <span>Next-Gen College Skill Platform</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-slate-900 leading-[1.1] mb-6"
            >
              Learn.<br className="hidden sm:inline" /> Build.<br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Get Hired.
              </span>
            </motion.h1>

            {/* Subtitle Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Bridge the gap between college curriculum and industry demands. Master high-demand skills, build real-world products, and get mentored by experts.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#courses"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-primary hover:bg-primary-hover text-white text-base font-semibold px-8 py-3.5 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/35 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-base font-semibold px-8 py-3.5 rounded-full shadow-sm hover:shadow transition-all duration-200"
              >
                <span>Talk to Advisor</span>
              </a>
            </motion.div>

            {/* Quick Stats Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 sm:gap-6 mt-12 pt-8 border-t border-slate-100"
            >
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">15K+</div>
                <div className="text-xs text-slate-500 font-medium">Students Enrolled</div>
              </div>
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">95%</div>
                <div className="text-xs text-slate-500 font-medium">Placement Rate</div>
              </div>
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">50+</div>
                <div className="text-xs text-slate-500 font-medium">Expert Mentors</div>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visuals */}
          <div className="lg:col-span-6 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-[500px]"
            >
              {/* Floating Statistic Badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -left-6 bg-white/95 shadow-xl border border-slate-50 p-3 rounded-2xl flex items-center space-x-3 z-20"
              >
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">FAANG Mentors</h4>
                  <p className="text-[10px] text-slate-500">1-on-1 personalized review</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-16 -right-6 bg-white/95 shadow-xl border border-slate-50 p-3.5 rounded-2xl flex items-center space-x-3 z-20"
              >
                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Hands-on Labs</h4>
                  <p className="text-[10px] text-slate-500">Build 10+ projects</p>
                </div>
              </motion.div>

              {/* Main Illustration container */}
              <div className="w-full aspect-4/3 rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border-4 border-white relative bg-white">
                <img
                  src={heroIllustration}
                  alt="Student Skill Hub platform illustration"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
