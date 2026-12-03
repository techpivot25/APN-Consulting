import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { COMPANY_CONTACT } from '../data/apnData';
import { PageRoute, ServiceNowSubSection } from '../types/apn';

interface NavbarProps {
  currentRoute: PageRoute;
  isAdmin?: boolean;
  onNavigate: (route: PageRoute, serviceNowSub?: ServiceNowSubSection) => void;
  onOpenConsultation: (topic?: string) => void;
}

type DropdownKey = 'about' | 'services' | 'resources' | null;

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  isAdmin = false,
  onNavigate,
  onOpenConsultation,
}) => {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>('services');
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const navigateAndClose = (route: PageRoute, sub?: ServiceNowSubSection) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route, sub);
  };

  const isAboutActive = currentRoute.startsWith('about-');
  const isServicesActive = currentRoute.startsWith('services-');
  const isResourcesActive =
    currentRoute === 'resources-jobs' ||
    currentRoute === 'resources-webinars' ||
    currentRoute === 'apn-portal' ||
    currentRoute === 'admin-blogs';
  const isBlogActive = currentRoute === 'resources-blog';

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <button
          type="button"
          onClick={() => navigateAndClose('home')}
          aria-label="APN Consulting, Inc. Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded"
        >
          <img
            src="/assets/aistudio/image_1dd58c22.png"
            alt="APN Consulting, Inc. — Connect. Engage. Succeed."
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </button>

        {/* Zone 2: Concise Navigation Links with Interactive Dropdowns */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => navigateAndClose('home')}
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              currentRoute === 'home'
                ? 'text-teal-800 border-teal-700'
                : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-300'
            }`}
          >
            Home
          </button>

          {/* About Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'about'}
              onClick={() => setOpenDropdown(openDropdown === 'about' ? null : 'about')}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                isAboutActive || openDropdown === 'about'
                  ? 'text-teal-800 border-teal-700'
                  : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-300'
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'about' && (
              <div className="absolute left-0 top-full mt-3 w-64 bg-white border border-slate-200 rounded-xl shadow-lg p-2 z-50">
                <button
                  type="button"
                  onClick={() => navigateAndClose('about-why')}
                  className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="text-sm font-semibold text-slate-900">Why APN</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Two decades of IT &amp; ServiceNow delivery
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('about-diversity')}
                  className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="text-sm font-semibold text-slate-900">
                    Diversity and Inclusion
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Inclusive leadership &amp; equitable hiring
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('about-sustainability')}
                  className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="text-sm font-semibold text-slate-900">
                    Sustainability &amp; CSR
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    ESG stewardship &amp; community impact
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Services Mega-Menu Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                isServicesActive || openDropdown === 'services'
                  ? 'text-teal-800 border-teal-700'
                  : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-300'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'services' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[640px] bg-white border border-slate-200 rounded-xl shadow-xl p-5 z-50 grid grid-cols-12 gap-6">
                <div className="col-span-7 border-r border-slate-100 pr-5">
                  <button
                    type="button"
                    onClick={() => navigateAndClose('services-servicenow', 'servicenow-solutions')}
                    className="text-left group block mb-3"
                  >
                    <div className="text-sm font-bold text-slate-950 group-hover:text-teal-700 transition-colors">
                      ServiceNow
                    </div>
                    <div className="text-xs text-slate-500">
                      Solutions, expertise, implementation, talent &amp; managed services
                    </div>
                  </button>
                  <div className="grid grid-cols-1 gap-1">
                    {(
                      [
                        ['servicenow-solutions', 'ServiceNow Solutions'],
                        ['solutions-expertise', 'Solutions & Expertise'],
                        ['consulting-implementation', 'Consulting & Implementation'],
                        ['talent-academy', 'ServiceNow Talent & Academy'],
                        ['managed-services-optimization', 'Managed Services & Optimization'],
                      ] as [ServiceNowSubSection, string][]
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => navigateAndClose('services-servicenow', key)}
                        className="text-left text-xs font-medium text-slate-600 hover:text-teal-800 hover:bg-slate-50 px-2.5 py-1.5 rounded-md transition-colors"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="col-span-5 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-slate-400 px-2.5 pb-1">
                      Workforce &amp; Global Capability
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateAndClose('services-staffing')}
                      className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900">Staffing Services</div>
                      <div className="text-xs text-slate-500">
                        Contract, contract-to-hire &amp; direct hire
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateAndClose('services-gcc')}
                      className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900">
                        Global Capability Center (GCC)
                      </div>
                      <div className="text-xs text-slate-500">
                        Your GCC. Your People. Your Control.
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateAndClose('services-country-enablement')}
                      className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900">Country Enablement</div>
                      <div className="text-xs text-slate-500">Global workforce scaling</div>
                    </button>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-100 px-2.5">
                    <a
                      href={COMPANY_CONTACT.nowEdgeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-teal-800 hover:text-teal-950 transition-colors"
                    >
                      Explore NowEdge Practice →
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigateAndClose('pricing')}
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              currentRoute === 'pricing'
                ? 'text-teal-800 border-teal-700'
                : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-300'
            }`}
          >
            Pricing
          </button>

          {/* Resources Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'resources'}
              onClick={() => setOpenDropdown(openDropdown === 'resources' ? null : 'resources')}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                isResourcesActive || openDropdown === 'resources'
                  ? 'text-teal-800 border-teal-700'
                  : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-300'
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'resources' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'resources' && (
              <div className="absolute left-0 top-full mt-3 w-60 bg-white border border-slate-200 rounded-xl shadow-lg p-2 z-50">
                <button
                  type="button"
                  onClick={() => navigateAndClose('resources-jobs')}
                  className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="text-sm font-semibold text-slate-900">Open Jobs</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    ServiceNow, Cloud &amp; QA roles
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('resources-webinars')}
                  className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="text-sm font-semibold text-slate-900">Webinars</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Live &amp; recorded video sessions
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('apn-portal')}
                  className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="text-sm font-semibold text-slate-900">APN Portal</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Register for upcoming webinars
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('admin-blogs')}
                  className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-slate-50 transition-colors border-t border-slate-100 mt-1 pt-2.5"
                >
                  <div className="text-sm font-semibold text-teal-800">
                    {isAdmin ? 'Blog CMS Admin' : 'Blog CMS Sign-In'}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {isAdmin
                      ? 'Manage drafts, schedule & analytics'
                      : 'Editorial console & publishing login'}
                  </div>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigateAndClose('resources-blog')}
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              isBlogActive
                ? 'text-teal-800 border-teal-700'
                : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-300'
            }`}
          >
            Blog
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose('contact')}
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              currentRoute === 'contact'
                ? 'text-teal-800 border-teal-700'
                : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-300'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenConsultation('Free Consultation')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
          >
            Free Consultation
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[82vh] overflow-y-auto px-4 py-5 space-y-4">
          <div className="flex flex-wrap gap-4 pb-4 border-b border-slate-100 text-xs text-slate-600">
            <a
              href={COMPANY_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium hover:text-teal-800"
            >
              <Phone className="w-3.5 h-3.5 text-teal-700" />
              <span>{COMPANY_CONTACT.phone}</span>
            </a>
            <a
              href={`mailto:${COMPANY_CONTACT.email}`}
              className="inline-flex items-center gap-1.5 font-medium hover:text-teal-800"
            >
              <Mail className="w-3.5 h-3.5 text-teal-700" />
              <span>{COMPANY_CONTACT.email}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => navigateAndClose('home')}
            className="block w-full text-left py-2 text-base font-semibold text-slate-900"
          >
            Home
          </button>

          {/* Mobile About */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() => setMobileAccordion(mobileAccordion === 'about' ? null : 'about')}
              className="w-full flex items-center justify-between py-2 text-base font-semibold text-slate-900"
            >
              <span>About</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileAccordion === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileAccordion === 'about' && (
              <div className="pl-3 space-y-1 pb-2">
                <button
                  type="button"
                  onClick={() => navigateAndClose('about-why')}
                  className="block w-full text-left py-1.5 text-sm text-slate-600"
                >
                  Why APN
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('about-diversity')}
                  className="block w-full text-left py-1.5 text-sm text-slate-600"
                >
                  Diversity and Inclusion
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('about-sustainability')}
                  className="block w-full text-left py-1.5 text-sm text-slate-600"
                >
                  Sustainability &amp; CSR
                </button>
              </div>
            )}
          </div>

          {/* Mobile Services */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() =>
                setMobileAccordion(mobileAccordion === 'services' ? null : 'services')
              }
              className="w-full flex items-center justify-between py-2 text-base font-semibold text-slate-900"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileAccordion === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileAccordion === 'services' && (
              <div className="pl-3 space-y-1.5 pb-2">
                <button
                  type="button"
                  onClick={() => navigateAndClose('services-servicenow', 'servicenow-solutions')}
                  className="block w-full text-left py-1 text-sm font-semibold text-teal-800"
                >
                  ServiceNow
                </button>
                <div className="pl-3 space-y-1 border-l border-slate-200">
                  {(
                    [
                      ['servicenow-solutions', 'ServiceNow Solutions'],
                      ['solutions-expertise', 'Solutions & Expertise'],
                      ['consulting-implementation', 'Consulting & Implementation'],
                      ['talent-academy', 'ServiceNow Talent & Academy'],
                      ['managed-services-optimization', 'Managed Services & Optimization'],
                    ] as [ServiceNowSubSection, string][]
                  ).map(([sub, label]) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => navigateAndClose('services-servicenow', sub)}
                      className="block w-full text-left py-1 text-xs text-slate-600"
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => navigateAndClose('services-staffing')}
                  className="block w-full text-left py-1 text-sm text-slate-700"
                >
                  Staffing Services
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('services-gcc')}
                  className="block w-full text-left py-1 text-sm text-slate-700"
                >
                  Global Capability Center (GCC)
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('services-country-enablement')}
                  className="block w-full text-left py-1 text-sm text-slate-700"
                >
                  Country Enablement
                </button>
              </div>
            )}
          </div>

          {/* Mobile Resources */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() =>
                setMobileAccordion(mobileAccordion === 'resources' ? null : 'resources')
              }
              className="w-full flex items-center justify-between py-2 text-base font-semibold text-slate-900"
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileAccordion === 'resources' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileAccordion === 'resources' && (
              <div className="pl-3 space-y-1 pb-2">
                <button
                  type="button"
                  onClick={() => navigateAndClose('resources-jobs')}
                  className="block w-full text-left py-1.5 text-sm text-slate-600"
                >
                  Open Jobs
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('resources-webinars')}
                  className="block w-full text-left py-1.5 text-sm text-slate-600"
                >
                  Webinars
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('apn-portal')}
                  className="block w-full text-left py-1.5 text-sm text-slate-600"
                >
                  APN Portal
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('admin-blogs')}
                  className="block w-full text-left py-1.5 text-sm font-semibold text-teal-800"
                >
                  {isAdmin ? 'Blog CMS Admin' : 'Blog CMS Sign-In'}
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigateAndClose('pricing')}
            className="block w-full text-left py-2 border-t border-slate-100 text-base font-semibold text-slate-900"
          >
            Pricing
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose('resources-blog')}
            className="block w-full text-left py-2 border-t border-slate-100 text-base font-semibold text-slate-900"
          >
            Blog
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose('contact')}
            className="block w-full text-left py-2 border-t border-slate-100 text-base font-semibold text-slate-900"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenConsultation('Free Consultation');
            }}
            className="w-full py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
          >
            Free Consultation
          </button>
        </div>
      )}
    </header>
  );
};
