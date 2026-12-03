import React, { useState } from 'react';
import { ArrowRight, Check, Mail, Phone } from 'lucide-react';
import { COMPANY_CONTACT, GLOBAL_OFFICES } from '../data/apnData';
import { PageRoute, ServiceNowSubSection } from '../types/apn';

interface FooterProps {
  isAdmin?: boolean;
  onNavigate: (route: PageRoute, sub?: ServiceNowSubSection) => void;
  onOpenPrivacy: () => void;
}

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Corporate Headquarters */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="APN Consulting, Inc. Home"
              className="inline-flex items-center bg-white rounded-lg px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <img
                src="/assets/aistudio/image_1dd58c22.png"
                alt="APN Consulting, Inc. — Connect. Engage. Succeed."
                className="h-9 w-auto object-contain"
              />
            </button>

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
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <span className="font-mono tabular-nums">{COMPANY_CONTACT.phone}</span>
              </a>
              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{COMPANY_CONTACT.email}</span>
              </a>
            </div>
          </div>

          {/* Other Office Addresses */}
          <div className="lg:col-span-3 space-y-4">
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
          </div>

          {/* Important Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-bold text-white">Important Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about-why')}
                  className="hover:text-white transition-colors"
                >
                  Why APN
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services-servicenow', 'servicenow-solutions')}
                  className="hover:text-white transition-colors"
                >
                  ServiceNow
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services-staffing')}
                  className="hover:text-white transition-colors"
                >
                  Staffing Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services-gcc')}
                  className="hover:text-white transition-colors"
                >
                  Global Capability Center (GCC)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services-country-enablement')}
                  className="hover:text-white transition-colors"
                >
                  Country Enablement
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('resources-jobs')}
                  className="hover:text-white transition-colors"
                >
                  Open Jobs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('apn-portal')}
                  className="hover:text-white transition-colors"
                >
                  APN Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="hover:text-white transition-colors"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('resources-blog')}
                  className="hover:text-white transition-colors"
                >
                  Blog
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold text-white">Newsletter</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Receive monthly ServiceNow release briefings, ITOM playbooks, and enterprise talent
              benchmarks.
            </p>
            {subscribed ? (
              <div className="p-3.5 rounded-lg bg-teal-950/60 border border-teal-800 text-xs text-teal-200 flex items-center gap-2">
                <Check className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Subscribed. Look for our next monthly briefing in your inbox.</span>
              </div>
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
                    className="w-full min-w-0 px-3 py-2 text-sm text-white bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg transition-colors shrink-0 flex items-center justify-center"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {newsletterError && (
                  <p className="text-xs text-red-400">{newsletterError}</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} APN Consulting, Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href={COMPANY_CONTACT.nowEdgeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors"
            >
              NowEdge Practice
            </a>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-slate-300 transition-colors"
            >
              Contact Us
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin-blogs')}
              className="hover:text-slate-300 transition-colors"
            >
              {isAdmin ? 'Blog CMS Admin' : 'Admin Sign-In'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
