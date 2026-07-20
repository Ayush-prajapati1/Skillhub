import React from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

const Mentors = () => {
  const mentorsList = [
    {
      name: "Sarah Jenkins",
      role: "DSA Expert & Educator",
      company: "Google",
      companyColor: "text-blue-500",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      desc: "Software Engineer with 6+ years of coding experience. Helped over 5,000 students master algorithmic problem-solving."
    },
    {
      name: "Alex Mercer",
      role: "Full-Stack Tech Lead",
      company: "Meta",
      companyColor: "text-blue-600",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
      desc: "Web architect and ex-Amazon developer. Passionate about building robust client-server architectures using React and Node."
    },
    {
      name: "Liam Vance",
      role: "AI Scientist",
      company: "OpenAI",
      companyColor: "text-emerald-600",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Liam",
      desc: "Post-graduate in Neural Networks. Focuses on introducing Machine Learning and LLM APIs to beginners with real applications."
    },
    {
      name: "Neha Sharma",
      role: "Recruitment Specialist",
      company: "Career Coach",
      companyColor: "text-amber-500",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Neha",
      desc: "Guided 10,000+ students on campus recruitment pathways. Expert in Quantitative Aptitude and technical resume writing."
    }
  ];

  return (
    <section id="mentors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Expert Mentors</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 mb-4">
              Learn from Professionals Working at Top Tech Companies
            </h2>
            <p className="text-slate-600 text-lg">
              Get direct guidance from mentors who have cracked interviews and build products at organizations you dream of joining.
            </p>
          </motion.div>
        </div>

        {/* Mentors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mentorsList.map((mentor, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-3xl border border-slate-100 p-6 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden"
            >
              {/* Decorative light circle */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-50/50 rounded-full group-hover:scale-150 transition-transform duration-500 pointer-events-none"></div>

              <div>
                {/* Avatar */}
                <div className="w-24 h-24 rounded-full bg-blue-50/80 mb-6 mx-auto flex items-center justify-center border border-slate-100 overflow-hidden">
                  <img
                    src={mentor.avatar}
                    alt={mentor.name}
                    className="w-20 h-20 object-contain translate-y-1"
                  />
                </div>

                {/* Info */}
                <div className="text-center">
                  <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-primary transition-colors duration-200">
                    {mentor.name}
                  </h3>
                  <div className="flex items-center justify-center space-x-1.5 mt-1.5 mb-4">
                    <span className="text-xs font-semibold text-slate-500">{mentor.role}</span>
                    <span className="text-xs text-slate-300">•</span>
                    <span className={`text-xs font-bold ${mentor.companyColor}`}>{mentor.company}</span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {mentor.desc}
                  </p>
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex justify-center space-x-4 pt-4 border-t border-slate-50">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-primary transition-colors duration-200"
                  aria-label={`${mentor.name} LinkedIn`}
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-slate-900 transition-colors duration-200"
                  aria-label={`${mentor.name} GitHub`}
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a
                  href="https://google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-secondary transition-colors duration-200"
                  aria-label={`${mentor.name} Website`}
                >
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mentors;
