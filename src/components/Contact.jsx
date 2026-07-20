import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) {
      tempErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = "Message must be at least 10 characters long";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate API submit
      setShowSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    }
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-blue-100/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Contact Us</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 mb-4">
              Get in Touch with Our Advisors
            </h2>
            <p className="text-slate-600 text-lg">
              Have doubts about which track fits your career goals? Talk to our study advisors for free counseling.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full bg-gradient-to-br from-primary to-blue-700 rounded-3xl p-8 sm:p-10 text-white shadow-xl">
            <div>
              <h3 className="font-display font-extrabold text-2xl mb-4">Contact Information</h3>
              <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-8">
                Fill out the form and our representative will reach out to schedule your free diagnostic Zoom call within 12 hours.
              </p>

              {/* Detail Blocks */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-blue-200 uppercase tracking-wider">Our Campus Hub</h4>
                    <p className="text-sm sm:text-base mt-0.5">
                     Noida Sector 62, Uttar Pradesh, India, A-block ,b-36
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-blue-200 uppercase tracking-wider">Email Support</h4>
                    <p className="text-sm sm:text-base mt-0.5">support@studentskillhub.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-blue-200 uppercase tracking-wider">Call Advising</h4>
                    <p className="text-sm sm:text-base mt-0.5">+91 (800) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Banner info */}
            <div className="mt-12 pt-6 border-t border-white/10 text-xs text-blue-100/80">
              * Office hours are Mon-Sat from 9:00 AM to 8:00 PM IST.
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 p-8 sm:p-10 shadow-sm">
            <h3 className="font-display font-extrabold text-2xl text-slate-900 mb-6">Send Us a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col">
                  <label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-rose-400 focus:border-rose-500'
                          : 'border-slate-100 focus:border-primary'
                      }`}
                    />
                    {errors.name && (
                      <div className="flex items-center space-x-1 text-rose-500 text-xs mt-1.5 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.name}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label htmlFor="email" className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@college.edu"
                      className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-rose-400 focus:border-rose-500'
                          : 'border-slate-100 focus:border-primary'
                      }`}
                    />
                    {errors.email && (
                      <div className="flex items-center space-x-1 text-rose-500 text-xs mt-1.5 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col">
                <label htmlFor="subject" className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Subject
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Inquiry about Web Dev Syllabus"
                    className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none transition-colors ${
                      errors.subject
                        ? 'border-rose-400 focus:border-rose-500'
                        : 'border-slate-100 focus:border-primary'
                    }`}
                  />
                  {errors.subject && (
                    <div className="flex items-center space-x-1 text-rose-500 text-xs mt-1.5 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.subject}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col">
                <label htmlFor="message" className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Message Details
                </label>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your branch, graduation year, and what you are hoping to learn..."
                    className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none transition-colors resize-none ${
                      errors.message
                        ? 'border-rose-400 focus:border-rose-500'
                        : 'border-slate-100 focus:border-primary'
                    }`}
                  />
                  {errors.message && (
                    <div className="flex items-center space-x-1 text-rose-500 text-xs mt-1.5 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center space-x-2 bg-primary hover:bg-primary-hover text-white font-semibold py-3.5 px-6 rounded-xl shadow-lg shadow-primary/10 hover:shadow-primary/25 transition-all cursor-pointer"
              >
                <span>Submit Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Modal Popup Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Backdrop blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSuccess(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl relative z-10 border border-slate-100"
            >
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-display font-extrabold text-2xl text-slate-900 mb-2">Message Sent!</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Thank you for contacting us. One of our study advisors will review your inquiry and email you back within 12 hours.
              </p>
              <button
                onClick={() => setShowSuccess(false)}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-6 rounded-xl transition-colors cursor-pointer"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
