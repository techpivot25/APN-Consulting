import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Mail, Phone } from 'lucide-react';
import { COMPANY_CONTACT, GLOBAL_OFFICES } from '../data/apnData';
import { PageRoute, ServiceNowSubSection } from '../types/apn';
import { ENTERPRISE_EASE, FadeInSection, StaggerContainer, StaggerItem } from './MotionPrimitives';

interface FooterProps {
  isAdmin?: boolean;
  onNavigate: (route: PageRoute, sub?: ServiceNowSubSection) => void;
  onOpenPrivacy: () => void;
}

const footerLinkClass =
  "relative inline-block pb-0.5 text-slate-300 hover:text-white transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-teal-400 hover:after:w-full after:transition-all after:duration-300";

const legalLinkClass =
  "relative inline-block pb-0.5 hover:text-slate-300 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-teal-400 hover:after:w-full after:transition-all after:duration-300";

export const Footer: React.FC<FooterProps> = ({ isAdmin = false, onNavigate, onOpenPrivacy }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterError('');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(newsletterEmail.trim())) {
      setNewsletterError('Enter a valid email address.');
      return;
    }
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Corporate Headquarters */}
          <StaggerItem className="lg:col-span-4 space-y-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
              onClick={() => onNavigate('home')}
              aria-label="APN Consulting, Inc. Home"
              className="inline-flex items-center bg-white rounded-lg px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <img
                src="/assets/aistudio/image_1dd58c22.png"
                alt="APN Consulting, Inc. — Connect. Engage. Succeed."
                className="h-9 w-auto object-contain"
              />
            </motion.button>

            <div className="text-sm text-slate-400 space-y-1">
              <div className="font-semibold text-slate-200">
                {COMPANY_CONTACT.headquarters.title}
              </div>
              {COMPANY_CONTACT.headquarters.lines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>

            <div className="space-y-2 pt-2 text-sm">
              <a
                href={COMPANY_CONTACT.phoneHref}
                className="group flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-teal-400 shrink-0 group-hover:scale-110 transition-transform duration-200" />
                <span className="font-mono tabular-nums">{COMPANY_CONTACT.phone}</span>
              </a>
              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="group flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-teal-400 shrink-0 group-hover:scale-110 transition-transform duration-200" />
                <span>{COMPANY_CONTACT.email}</span>
              </a>
            </div>
          </StaggerItem>

          {/* Other Office Addresses */}
          <StaggerItem className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold text-white">Other Office Addresses</h3>
            <div className="space-y-4 text-xs text-slate-400">
              {GLOBAL_OFFICES.map((office) => (
                <div key={office.region}>
                  <div className="font-semibold text-slate-200">{office.title}</div>
                  {office.lines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
              ))}
            </div>
          </StaggerItem>

          {/* Important Links */}
          <StaggerItem className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-bold text-white">Important Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about-why')}
                  className={footerLinkClass}
                >
                  Why APN
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services-servicenow', 'servicenow-solutions')}
                  className={footerLinkClass}
                >
                  ServiceNow
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services-staffing')}
                  className={footerLinkClass}
                >
                  Staffing Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services-gcc')}
                  className={footerLinkClass}
                >
                  Global Capability Center (GCC)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services-country-enablement')}
                  className={footerLinkClass}
                >
                  Country Enablement
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('resources-jobs')}
                  className={footerLinkClass}
                >
                  Open Jobs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('apn-portal')}
                  className={footerLinkClass}
                >
                  APN Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className={footerLinkClass}
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('resources-blog')}
                  className={footerLinkClass}
                >
                  Blog
                </button>
              </li>
            </ul>
          </StaggerItem>

          {/* Newsletter Signup */}
          <StaggerItem className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold text-white">Newsletter</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Receive monthly ServiceNow release briefings, ITOM playbooks, and enterprise talent
              benchmarks.
            </p>
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                className="p-3.5 rounded-lg bg-teal-950/60 border border-teal-800 text-xs text-teal-200 flex items-center gap-2"
              >
                <Check className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Subscribed. Look for our next monthly briefing in your inbox.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5" noValidate>
                <div className="flex gap-2">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Newsletter Email
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full min-w-0 px-3 py-2 text-sm text-white bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                    aria-label="Subscribe to newsletter"
                    className="group px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg transition-colors shrink-0 flex items-center justify-center"
                  >
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                  </motion.button>
                </div>
                {newsletterError && (
                  <p className="text-xs text-red-400">{newsletterError}</p>
                )}
              </form>
            )}
          </StaggerItem>
        </StaggerContainer>

        {/* Bottom Legal Row */}
        <FadeInSection
          delay={0.08}
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500"
        >
          <p>&copy; {new Date().getFullYear()} APN Consulting, Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href={COMPANY_CONTACT.nowEdgeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={legalLinkClass}
            >
              NowEdge Practice
            </a>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className={legalLinkClass}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={legalLinkClass}
            >
              Contact Us
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin-blogs')}
              className={legalLinkClass}
            >
              {isAdmin ? 'Blog CMS Admin' : 'Admin Sign-In'}
            </button>
          </div>
        </FadeInSection>
      </div>
    </footer>
  );
};
