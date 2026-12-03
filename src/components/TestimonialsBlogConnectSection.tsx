import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Quote,
} from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_CONTACT, TESTIMONIALS } from '../data/apnData';
import { ENTERPRISE_EASE, FadeInSection } from './MotionPrimitives';

export const LetsConnectSection: React.FC<{ onOpenPrivacy: () => void }> = ({
  onOpenPrivacy,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('ServiceNow');
  const [message, setMessage] = useState('');
  const [smsOptIn, setSmsOptIn] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setFormError('Please provide a valid business email address.');
      return;
    }
    if (smsOptIn && phone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit phone number for SMS updates.');
      return;
    }
    if (!message.trim()) {
      setFormError('Please briefly describe your project or staffing requirements.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="lets-connect" className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-teal-800 mb-2">Start a Conversation</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight mb-4">
              Let&apos;s Connect
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-8">
              Whether you are planning a ServiceNow roadmap, scaling an engineering squad, or
              establishing automated QA governance, our Princeton-based leadership team responds
              within one business day.
            </p>

            <div className="space-y-5 border-t border-slate-200 pt-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-700 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-slate-950">
                    {COMPANY_CONTACT.headquarters.title}
                  </div>
                  <div className="text-sm text-slate-600 mt-0.5">
                    {COMPANY_CONTACT.headquarters.lines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-700 shrink-0" />
                <a
                  href={COMPANY_CONTACT.phoneHref}
                  className="text-sm font-mono font-semibold text-slate-900 hover:text-teal-800 tabular-nums"
                >
                  {COMPANY_CONTACT.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-teal-700 shrink-0" />
                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  className="text-sm font-semibold text-slate-900 hover:text-teal-800"
                >
                  {COMPANY_CONTACT.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <CheckCircle2 className="w-12 h-12 text-teal-700 mx-auto mb-4" />
                <h3 className="font-display text-2xl font-bold text-slate-950 mb-2">
                  Thank You for Connecting
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Your inquiry for <strong className="text-slate-900">{interest}</strong> has
                  been routed to our Monmouth Junction consulting team. We will contact you at{' '}
                  <span className="font-medium text-slate-900">{email}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFullName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                    setSmsOptIn(false);
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="connect-name"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="connect-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Patel"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="connect-email"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Business Email *
                    </label>
                    <input
                      id="connect-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="connect-phone"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="connect-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (609) 555-0192"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="connect-interest"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Area of Interest
                    </label>
                    <select
                      id="connect-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                    >
                      <option value="ServiceNow">ServiceNow</option>
                      <option value="Staffing Services">Staffing Services</option>
                      <option value="Global Capability Center (GCC)">
                        Global Capability Center (GCC)
                      </option>
                      <option value="Country Enablement">Country Enablement</option>
                      <option value="Managed Services Pricing">Managed Services Pricing</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="connect-message"
                    className="block text-sm font-medium text-slate-900 mb-1.5"
                  >
                    Project or Talent Requirements *
                  </label>
                  <textarea
                    id="connect-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your ServiceNow modules, timeline, or staffing goals..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                  />
                </div>

                {/* SMS Opt-In Compliance Checkbox */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={smsOptIn}
                      onChange={(e) => setSmsOptIn(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700"
                    />
                    <span className="text-xs text-slate-600 leading-relaxed">
                      I agree to receive SMS text messages from APN Consulting, Inc. regarding
                      my inquiry, interview coordination, or consultation scheduling. Message and
                      data rates may apply. Reply STOP to opt out at any time. View our{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="font-semibold text-teal-800 underline underline-offset-2"
                      >
                        Privacy Policy
                      </button>
                      .
                    </span>
                  </label>
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {formError}
                  </p>
                )}

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-600 hover:to-teal-700 rounded-lg transition-colors shadow-sm"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>
              </form>
            )}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export const TestimonialsBlogConnectSection: React.FC = () => {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <>
      {/* Testimonials Carousel */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-semibold text-teal-800 mb-2">Client Perspectives</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
                Trusted by Enterprise Leaders
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Next testimonial"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                }
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.06}>
            <motion.div
              key={activeTestimonial.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: ENTERPRISE_EASE }}
              className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 transition-[box-shadow,border-color] duration-300 hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <Quote className="w-8 h-8 text-teal-700 mb-6" strokeWidth={1.5} />
              <blockquote className="font-display text-xl sm:text-2xl font-medium text-slate-900 leading-relaxed max-w-4xl mb-8">
                &ldquo;{activeTestimonial.quote}&rdquo;
              </blockquote>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 border-t border-slate-100">
                <div>
                  <div className="font-display font-bold text-slate-950">
                    {activeTestimonial.author}
                  </div>
                  <div className="text-sm text-slate-600">
                    {activeTestimonial.role} <span aria-hidden="true">·</span>{' '}
                    {activeTestimonial.company}
                  </div>
                </div>
                <div className="text-sm font-medium text-teal-800">
                  Verified Outcome: {activeTestimonial.outcome}
                </div>
              </div>
            </motion.div>
          </FadeInSection>
        </div>
      </section>
    </>
  );
};
