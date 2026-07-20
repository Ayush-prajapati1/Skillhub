import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, Briefcase } from 'lucide-react';

const Testimonials = () => {
  const stories = [
    {
      name: "Rohan Mehta",
      college: "DTU (Delhi Technological University)",
      placedAt: "Microsoft",
      role: "Software Engineer Intern",
      rating: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan",
      quote: "The DSA course at Skill Hub was a complete game-changer. The step-by-step roadmaps took me from basic programming syntax to solving hard LeetCode problems. The mock interview sessions with Microsoft engineers simulated the exact stress and structure of the actual loops."
    },
    {
      name: "Sneha Gupta",
      college: "VIT Vellore",
      placedAt: "Goldman Sachs",
      role: "Tech Analyst",
      rating: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha",
      quote: "As a non-CS student, Web Development felt incredibly intimidating. Skill Hub's project-centric curriculum helped me build a portfolio that recruiter's actually spent time reviewing. The Discord community solved my JavaScript and database bottlenecks within minutes."
    },
    {
      name: "Aditya Vardhan",
      college: "SRM University",
      placedAt: "Amazon",
      role: "Systems Development Engineer",
      rating: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya",
      quote: "The quantitative aptitude courses combined with technical mock preparation helped me scale the initial screening rounds. Before finding this, I was lost in tutorial lists. Having a direct mentor review my mock answers gave me the coding confidence I needed."
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-1/3 left-10 w-60 h-60 bg-cyan-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Success Stories</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 mb-4">
              Hear from Our Placed Students
            </h2>
            <p className="text-slate-600 text-lg">
              Discover how college students from different branches landed roles at leading companies.
            </p>
          </motion.div>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {stories.map((story, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Quote Icon & Rating */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-primary">
                    <Quote className="w-5 h-5 fill-primary" />
                  </div>
                  <div className="flex space-x-0.5">
                    {[...Array(story.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                </div>

                {/* Quote Text */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed italic mb-8">
                  "{story.quote}"
                </p>
              </div>

              {/* Student and Placement Bio */}
              <div className="flex items-center space-x-4 pt-6 border-t border-slate-100">
                <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 overflow-hidden flex items-center justify-center shrink-0">
                  <img
                    src={story.avatar}
                    alt={story.name}
                    className="w-10 h-10 object-contain translate-y-0.5"
                  />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-sm sm:text-base leading-none">
                    {story.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 mb-2 font-medium truncate max-w-[200px]" title={story.college}>
                    {story.college}
                  </p>
                  {/* Placed At Tag */}
                  <div className="inline-flex items-center space-x-1 bg-green-50 text-green-700 px-2 py-0.5 rounded-md text-[10px] font-bold">
                    <Briefcase className="w-3 h-3" />
                    <span>Placed at {story.placedAt} ({story.role.split(' ')[0]})</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
