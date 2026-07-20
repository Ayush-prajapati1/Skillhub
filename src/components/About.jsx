import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, Award, Users } from 'lucide-react';

const About = () => {
  const cards = [
    {
      icon: <Target className="w-6 h-6 text-primary" />,
      title: "Our Mission",
      desc: "To democratize high-quality tech education for college students, regardless of their background or branch, turning them from code consumers to product builders.",
      bgColor: "bg-blue-50/50"
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-secondary" />,
      title: "Industry Aligned",
      desc: "We continuously update our curriculum in tandem with technical standards at leading tech firms, ensuring you learn only what is relevant in today's market.",
      bgColor: "bg-cyan-50/50"
    },
    {
      icon: <Award className="w-6 h-6 text-blue-600" />,
      title: "Proven Results",
      desc: "Our graduates study at premier colleges and land software engineering and analyst positions at leading organizations worldwide, with a consistent 95% success rate.",
      bgColor: "bg-indigo-50/50"
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative dots */}
      <div className="absolute top-10 left-10 text-slate-200">
        <svg width="100" height="100" fill="currentColor">
          <pattern id="pattern-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" />
          </pattern>
          <rect width="100" height="100" fill="url(#pattern-dots)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">About Us</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 mb-4">
              Empowering College Students to Shape the Future
            </h2>
            <p className="text-slate-600 text-lg">
              Student Skill Hub was founded by tech industry veterans who noticed a massive disconnect between university syllabi and what companies actually interview for and build.
            </p>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-8 rounded-2xl border border-slate-100 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-start`}
            >
              <div className="p-3.5 rounded-xl bg-slate-50 mb-6 flex items-center justify-center border border-slate-100/50">
                {card.icon}
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 mb-3">{card.title}</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Highlight Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-to-br from-primary to-blue-700 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-xl"
        >
          {/* Subtle background graphic */}
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-10 translate-x-10">
            <Users className="w-80 h-80" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 text-left">
              <h3 className="font-display font-extrabold text-2xl md:text-3xl mb-4">
                Want to level up your entire campus?
              </h3>
              <p className="text-blue-100 text-base md:text-lg max-w-2xl">
                We partner with engineering and science colleges across the nation to set up custom developer student clubs, hackathons, and placement workshops. Get in touch to partner with us!
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="#contact"
                className="bg-white hover:bg-slate-100 text-primary text-base font-bold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 w-full sm:w-auto text-center"
              >
                Become a Partner College
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
