import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const budgetOptions = ['Under $500', '$500 - $1K', '$1K - $3K', '$3K - $5K', '$5K+'];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center bottom, rgba(255,107,0,0.05) 0%, transparent 60%)',
        }}
      />

      <div ref={ref} className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs text-orange-400 tracking-[0.4em] uppercase mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              Let's Create
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Something
                <br />
                Extraordinary.
              </span>
            </h2>
            <p className="text-white/40 text-lg leading-relaxed mb-12 max-w-md">
              Ready to transform your content? Tell us about your project and we'll 
              craft a custom strategy to make it exceptional.
            </p>

            {/* Contact info */}
            <div className="space-y-6">
              {[
                { icon: '📧', label: 'Email', value: 'hello@lanternglow.studio' },
                { icon: '⏱️', label: 'Response Time', value: 'Within 24 hours' },
                { icon: '🌍', label: 'Timezone', value: 'Available Globally' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-sm flex-shrink-0"
                    style={{
                      background: 'rgba(255,107,0,0.1)',
                      border: '1px solid rgba(255,107,0,0.2)',
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-white/30 mb-0.5">{item.label}</div>
                    <div className="text-white/70 text-sm">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="relative"
                >
                  {/* Form glow */}
                  <div
                    className="absolute -inset-4 rounded-3xl blur-2xl opacity-20 pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.4), transparent 70%)' }}
                  />

                  <div
                    className="relative glass rounded-3xl p-8 space-y-6 border"
                    style={{ borderColor: 'rgba(255,107,0,0.1)' }}
                  >
                    {/* Name & Email */}
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { key: 'name', label: 'Your Name', placeholder: 'John Doe', type: 'text' },
                        { key: 'email', label: 'Email Address', placeholder: 'john@example.com', type: 'email' },
                      ].map(field => (
                        <div key={field.key}>
                          <label className="text-xs text-white/40 tracking-wider uppercase mb-2 block">
                            {field.label}
                          </label>
                          <input
                            type={field.type}
                            placeholder={field.placeholder}
                            value={formData[field.key as keyof typeof formData]}
                            onChange={e => setFormData(prev => ({ ...prev, [field.key]: e.target.value }))}
                            required
                            className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 focus:outline-none transition-all duration-300"
                            style={{
                              background: 'rgba(255,255,255,0.04)',
                              border: '1px solid rgba(255,255,255,0.08)',
                            }}
                            onFocus={e => {
                              e.target.style.borderColor = 'rgba(255,107,0,0.5)';
                              e.target.style.boxShadow = '0 0 20px rgba(255,107,0,0.1)';
                            }}
                            onBlur={e => {
                              e.target.style.borderColor = 'rgba(255,255,255,0.08)';
                              e.target.style.boxShadow = 'none';
                            }}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Company */}
                    <div>
                      <label className="text-xs text-white/40 tracking-wider uppercase mb-2 block">
                        Company / Brand
                      </label>
                      <input
                        type="text"
                        placeholder="Your company name"
                        value={formData.company}
                        onChange={e => setFormData(prev => ({ ...prev, company: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 focus:outline-none transition-all duration-300"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}
                        onFocus={e => {
                          e.target.style.borderColor = 'rgba(255,107,0,0.5)';
                          e.target.style.boxShadow = '0 0 20px rgba(255,107,0,0.1)';
                        }}
                        onBlur={e => {
                          e.target.style.borderColor = 'rgba(255,255,255,0.08)';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>

                    {/* Budget */}
                    <div>
                      <label className="text-xs text-white/40 tracking-wider uppercase mb-2 block">
                        Monthly Budget
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {budgetOptions.map(option => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, budget: option }))}
                            className="px-4 py-2 rounded-full text-xs transition-all duration-200"
                            style={{
                              background: formData.budget === option ? 'linear-gradient(135deg, #FF6B00, #FF8C42)' : 'rgba(255,255,255,0.04)',
                              border: `1px solid ${formData.budget === option ? '#FF6B00' : 'rgba(255,255,255,0.08)'}`,
                              color: formData.budget === option ? '#fff' : 'rgba(255,255,255,0.4)',
                              boxShadow: formData.budget === option ? '0 0 15px rgba(255,107,0,0.3)' : 'none',
                            }}
                            data-hover
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Project details */}
                    <div>
                      <label className="text-xs text-white/40 tracking-wider uppercase mb-2 block">
                        Project Details
                      </label>
                      <textarea
                        placeholder="Tell us about your project, goals, and what you're looking to achieve..."
                        value={formData.details}
                        onChange={e => setFormData(prev => ({ ...prev, details: e.target.value }))}
                        required
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 focus:outline-none transition-all duration-300 resize-none"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}
                        onFocus={e => {
                          e.target.style.borderColor = 'rgba(255,107,0,0.5)';
                          e.target.style.boxShadow = '0 0 20px rgba(255,107,0,0.1)';
                        }}
                        onBlur={e => {
                          e.target.style.borderColor = 'rgba(255,255,255,0.08)';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(255,107,0,0.5)' }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-xl font-semibold text-white relative overflow-hidden"
                      style={{
                        background: loading ? 'rgba(255,107,0,0.5)' : 'linear-gradient(135deg, #FF6B00, #FF8C42)',
                        boxShadow: '0 0 30px rgba(255,107,0,0.3)',
                      }}
                      data-hover
                    >
                      {loading ? (
                        <div className="flex items-center justify-center gap-3">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </div>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          Start My Project
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </span>
                      )}
                    </motion.button>

                    <p className="text-center text-white/20 text-xs">
                      No commitment required. We'll respond within 24 hours.
                    </p>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="glass rounded-3xl p-16 text-center"
                  style={{ borderColor: 'rgba(255,107,0,0.2)', border: '1px solid' }}
                >
                  {/* Success animation */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
                    className="w-24 h-24 rounded-full flex items-center justify-center text-4xl mx-auto mb-8"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,107,0,0.2), rgba(255,200,0,0.1))',
                      border: '2px solid rgba(255,107,0,0.5)',
                      boxShadow: '0 0 60px rgba(255,107,0,0.3)',
                    }}
                  >
                    🚀
                  </motion.div>

                  <h3 className="text-2xl font-bold text-white mb-4">Message Sent!</h3>
                  <p className="text-white/40 mb-8 leading-relaxed">
                    Thank you for reaching out. We'll review your project details and 
                    get back to you within 24 hours with a custom proposal.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-sm text-orange-400 hover:text-orange-300 transition-colors"
                    data-hover
                  >
                    Send another message →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
