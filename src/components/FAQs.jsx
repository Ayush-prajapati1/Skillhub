import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqList = [
    {
      question: "Who is this platform designed for?",
      answer: "Student Skill Hub is engineered specifically for college students. Whether you are in Computer Science, Mechanical, Electrical, Commerce, or Arts, our tracks assume no prior coding background and scale you up to industry standards."
    },
    {
      question: "Are there any prerequisites for the courses?",
      answer: "None! All our paths (including DSA and AI Basics) begin with foundation courses. We start with fundamental programming concepts, variable declarations, and logic building before moving to complex structures."
    },
    {
      question: "Do you offer placement guarantees?",
      answer: "While we do not sell fake placement guarantees, we offer a dedicated 95% placement readiness loop. We optimize your LinkedIn, review your resume drafts, conduct FAANG-style mock interviews, and refer qualified students directly to our hiring partners."
    },
    {
      question: "How does the mentorship program work?",
      answer: "When you enroll, you gain access to weekly live office hours. Additionally, you can request 1-on-1 screen-share sessions with mentors from Google, Meta, and OpenAI to debug code, discuss roadmap decisions, or run interview practices."
    },
    {
      question: "Will I get certificates for completing the tracks?",
      answer: "Yes, you get a verifiable completion certificate featuring your portfolio website. The certificate can be embedded directly onto LinkedIn. We also provide GitHub verified badges for students completing all project requirements."
    },
    {
      question: "Do I lose course access after graduating from college?",
      answer: "Not at all. You get lifetime access to the courses, slides, source repositories, and future content revisions. You will also remain a member of our student-developer community indefinitely."
    }
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Frequently Asked Questions</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 mb-4">
              Got Questions? We Have Answers
            </h2>
            <p className="text-slate-600 text-lg">
              Everything you need to know about the curriculum, mentors, schedules, and career pipelines.
            </p>
          </motion.div>
        </div>

        {/* FAQs Accordion Grid */}
        <div className="space-y-4">
          {faqList.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-primary bg-blue-50/20 shadow-md shadow-primary/5'
                    : 'border-slate-100 bg-white hover:border-slate-200'
                }`}
              >
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center space-x-3 pr-4">
                    <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-primary' : 'text-slate-400'}`} />
                    <span className="font-display font-bold text-slate-900 text-base sm:text-lg leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`p-1.5 rounded-lg ${isOpen ? 'bg-primary/10 text-primary' : 'bg-slate-50 text-slate-400'}`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-0 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100/50 mt-1">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQs;
