import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Star, Clock, Trophy, ChevronRight } from 'lucide-react';

const Courses = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Tech', 'Logic & AI'];

  const courseList = [
    {
      id: 1,
      title: "Data Structures & Algorithms (DSA)",
      category: "Tech",
      description: "Master crack coding interviews at top tier tech firms. Cover arrays, trees, dynamic programming, and system design basics.",
      duration: "12 Weeks",
      projects: "150+ Coding Problems",
      rating: "4.9",
      students: "6,200+",
      price: "$29",
      originalPrice: "$99",
      popular: true,
      tag: "Best Seller"
    },
    {
      id: 2,
      title: "Full-Stack Web Development",
      category: "Tech",
      description: "Learn HTML/CSS, Tailwind, JavaScript, React, Node.js, and databases. Build and deploy fully functional web applications from scratch.",
      duration: "16 Weeks",
      projects: "6 Industry Projects",
      rating: "4.8",
      students: "8,400+",
      price: "$39",
      originalPrice: "$129",
      popular: false,
      tag: "Project Based"
    },
    {
      id: 3,
      title: "AI & Machine Learning Basics",
      category: "Logic & AI",
      description: "Understand neural networks, Python ML libraries (Pandas, Scikit-learn), and OpenAI APIs. Kickstart your journey into artificial intelligence.",
      duration: "8 Weeks",
      projects: "3 AI Projects",
      rating: "4.7",
      students: "4,100+",
      price: "$25",
      originalPrice: "$79",
      popular: false,
      tag: "Trending"
    },
    {
      id: 4,
      title: "Quantitative Aptitude & Placement Prep",
      category: "Logic & AI",
      description: "Ace campus recruitment tests. Detailed coverage of logic reasoning, verbal ability, probability, and quantitative mathematics.",
      duration: "6 Weeks",
      projects: "10 Practice Mock Tests",
      rating: "4.9",
      students: "11,500+",
      price: "$19",
      originalPrice: "$59",
      popular: true,
      tag: "Campus Special"
    }
  ];

  const filteredCourses = activeFilter === 'All'
    ? courseList
    : courseList.filter(c => c.category === activeFilter);

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Popular Courses</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 mb-4">
              Explore Our Industry-Ready Tracks
            </h2>
            <p className="text-slate-600 text-lg">
              Affordable, comprehensive, and interactive curriculums designed to help you build solid fundamentals and get hired.
            </p>
          </motion.div>
        </div>

        {/* Filter Navigation */}
        <div className="flex justify-center space-x-3 mb-12">
          {categories.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeFilter === filter
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => (
              <motion.div
                layout
                key={course.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`relative flex flex-col justify-between p-6 sm:p-8 rounded-3xl border transition-all duration-300 bg-white ${
                  course.popular
                    ? 'border-primary shadow-xl shadow-primary/5 hover:shadow-primary/10'
                    : 'border-slate-100 shadow-sm hover:shadow-lg'
                }`}
              >
                {/* Popular / Best Seller Tag */}
                {course.tag && (
                  <span className={`absolute top-4 right-4 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full ${
                    course.popular
                      ? 'bg-primary text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {course.tag}
                  </span>
                )}

                <div>
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider">
                    {course.category}
                  </span>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 mt-2 mb-3">
                    {course.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                    {course.description}
                  </p>

                  {/* Rating & Stats Grid */}
                  <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-100 mb-6 text-slate-600">
                    <div className="flex items-center space-x-1.5 justify-center md:justify-start">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="text-xs sm:text-sm font-bold text-slate-800">{course.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 justify-center">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span className="text-xs sm:text-sm font-medium">{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 justify-center md:justify-end">
                      <Trophy className="w-4 h-4 text-slate-400" />
                      <span className="text-xs sm:text-sm font-medium truncate max-w-[80px]" title={course.projects}>
                        {course.projects.split(' ')[0]} {course.projects.split(' ')[1]}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Section (Price + Action) */}
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <span className="text-xs text-slate-400 font-medium block">Special Student Price</span>
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{course.price}</span>
                      <span className="text-sm text-slate-400 line-through">{course.originalPrice}</span>
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className={`inline-flex items-center space-x-1.5 text-sm font-bold px-5 py-3 rounded-xl transition-all duration-200 ${
                      course.popular
                        ? 'bg-primary hover:bg-primary-hover text-white shadow-md shadow-primary/20'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <span>Enroll Now</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Courses;
