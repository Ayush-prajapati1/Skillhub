import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Compass, MessageSquare, Briefcase, Zap, Calendar } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <Code2 className="w-6 h-6 text-primary" />,
      title: "Hands-on Project Building",
      desc: "Stop watching video playlists. Code along in our sandbox environment, build 5+ production-grade projects, and deploy them on GitHub."
    },
    {
      icon: <Compass className="w-6 h-6 text-secondary" />,
      title: "Curated Learning Roadmaps",
      desc: "No more tutorial hell. Follow structured, week-by-week tracks engineered by tech leads from Amazon, Google, and Stripe."
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-emerald-600" />,
      title: "24/7 Dedicated Support",
      desc: "Stuck on a bug? Hop onto our active student Discord server where teaching assistants and peers answer queries within minutes."
    },
    {
      icon: <Briefcase className="w-6 h-6 text-indigo-600" />,
      title: "Resume & Portfolio Review",
      desc: "Get individual portfolio and resume grading directly from HR representatives and engineers who hire college students daily."
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      title: "Industry Workshops",
      desc: "Weekly live sessions on Open Source contributions, Git workflows, freelancer tricks, and algorithmic thinking."
    },
    {
      icon: <Calendar className="w-6 h-6 text-rose-500" />,
      title: "Lifetime Course Access",
      desc: "Learn at your own speed. Once you enroll, you get lifetime access to all learning materials, articles, and community spaces."
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Why Choose Us</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 mb-4">
              Everything You Need to Succeed, All in One Place
            </h2>
            <p className="text-slate-600 text-lg">
              We stand apart because we emphasize building, code reviews, and structured mentorship, rather than passive video completions.
            </p>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-slate-100/50">
                {reason.icon}
              </div>
              <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 mb-3">
                {reason.title}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
