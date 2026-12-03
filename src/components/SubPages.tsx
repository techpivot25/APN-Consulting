import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Play,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import {
  COMPANY_CONTACT,
  GCC_PAGE_DATA,
  GLOBAL_OFFICES,
  OPEN_JOBS,
  SERVICENOW_SUBSECTIONS,
  STAFFING_PAGE_DATA,
  SUSTAINABILITY_CSR_DATA,
  WEBINARS,
} from '../data/apnData';
import { User } from 'firebase/auth';
import {
  BlogArticle,
  BlogStatus,
  PageRoute,
  PricingTier,
  ServiceNowSubSection,
  WebinarItem,
  WebinarRegistration,
} from '../types/apn';
import { AdminAuthGate } from './AdminAuthGate';
import { ApnPortalPage } from './ApnPortalPage';
import { BlogAdminPanel } from './BlogAdminPanel';
import { ENTERPRISE_EASE, FadeInSection, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { PricingTiersSection } from './ProcessProjectsPricingSection';
import { SafeImage } from './SafeImage';
import { LetsConnectSection } from './TestimonialsBlogConnectSection';

interface SubPagesProps {
  route: PageRoute;
  serviceNowSub: ServiceNowSubSection;
  onSelectServiceNowSub: (sub: ServiceNowSubSection) => void;
  onNavigate: (route: PageRoute, sub?: ServiceNowSubSection) => void;
  onOpenConsultation: (topic?: string) => void;
  onSelectArticle: (article: BlogArticle) => void;
  onSelectPricing: (tier: PricingTier) => void;
  onOpenPrivacy: () => void;
  selectedPortalWebinarId: string;
  onSelectPortalWebinarId: (id: string) => void;
  webinarRegistrations: WebinarRegistration[];
  onRegisterWebinar: (reg: WebinarRegistration) => void;
  onOpenWebinarPortal: (webinarId?: string) => void;
  allBlogArticles: BlogArticle[];
  publicBlogArticles: BlogArticle[];
  onSaveBlogArticle: (article: BlogArticle) => void | Promise<void>;
  onDeleteBlogArticle: (id: string) => void | Promise<void>;
  onUpdateBlogStatus: (id: string, status: BlogStatus, scheduledFor?: string) => void | Promise<void>;
  onPreviewBlogArticle: (article: BlogArticle) => void;
  onResetBlogDefaults: () => void | Promise<void>;
  authReady: boolean;
  adminUser: User | null;
  isAdmin: boolean;
  authError: string;
  onSignInWithGoogle: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

export const SubPages: React.FC<SubPagesProps> = ({
  route,
  serviceNowSub,
  onSelectServiceNowSub,
  onNavigate,
  onOpenConsultation,
  onSelectArticle,
  onSelectPricing,
  onOpenPrivacy,
  selectedPortalWebinarId,
  onSelectPortalWebinarId,
  webinarRegistrations,
  onRegisterWebinar,
  onOpenWebinarPortal,
  allBlogArticles,
  publicBlogArticles,
  onSaveBlogArticle,
  onDeleteBlogArticle,
  onUpdateBlogStatus,
  onPreviewBlogArticle,
  onResetBlogDefaults,
  authReady,
  adminUser,
  isAdmin,
  authError,
  onSignInWithGoogle,
  onSignOut,
}) => {
  const [jobSearch, setJobSearch] = useState('');
  const [jobPracticeFilter, setJobPracticeFilter] = useState<string>('All');
  const [blogFilter, setBlogFilter] = useState<string>('All');
  const [webinarFilter, setWebinarFilter] = useState<'All' | 'Upcoming' | 'On-Demand'>('All');
  const [activeVideoWebinar, setActiveVideoWebinar] = useState<WebinarItem | null>(null);
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});

  const BackToHome = () => (
    <button
      type="button"
      onClick={() => onNavigate('home')}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-800 hover:text-teal-950 mb-6"
    >
      <ArrowLeft className="w-4 h-4" />
      <span>Back to Home</span>
    </button>
  );

  /* ---------------- ABOUT PAGES ---------------- */
  if (
    route === 'about-why' ||
    route === 'about-diversity' ||
    route === 'about-sustainability'
  ) {
    const aboutTabs: { id: PageRoute; label: string }[] = [
      { id: 'about-why', label: 'Why APN' },
      { id: 'about-diversity', label: 'Diversity and Inclusion' },
      { id: 'about-sustainability', label: 'Sustainability & CSR' },
    ];

    return (
      <div className="bg-white">
        <div className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: ENTERPRISE_EASE }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
              <span>Back to Home</span>
            </button>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              {route === 'about-why' && 'Why APN Consulting'}
              {route === 'about-diversity' && 'Diversity and Inclusion'}
              {route === 'about-sustainability' && 'Sustainability & CSR'}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl">
              {route === 'about-why' &&
                'Two decades of disciplined IT staffing excellence paired with certified ServiceNow consulting, India GCC enablement, and NowEdge delivery accelerators.'}
              {route === 'about-diversity' &&
                'A certified Minority-Owned Business Enterprise (MBE) integrating diversity, equity, and inclusive workforce partnerships across every level of our operations.'}
              {route === 'about-sustainability' && SUSTAINABILITY_CSR_DATA.pageSubtitle}
            </p>

            <div className="flex flex-wrap gap-2 mt-8">
              {aboutTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onNavigate(tab.id)}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    route === tab.id
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          {route === 'about-why' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <FadeInSection className="lg:col-span-7 space-y-6">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                  Setting Industry Standards Across Talent and Platform Delivery
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Since establishing our headquarters in Monmouth Junction, New Jersey, APN
                  Consulting, Inc. has bridged two critical enterprise needs: securing top-decile
                  engineering talent and delivering end-to-end ServiceNow transformation without
                  the overhead of bloated system integrators.
                </p>
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 items-stretch">
                  {[
                    {
                      title: 'Practitioner-Led Screening',
                      desc: 'Every consultant is vetted by senior architects and practice leads—never keyword-only filters.',
                    },
                    {
                      title: 'NowEdge Acceleration',
                      desc: 'Our dedicated MyNowEdge.com accelerators reduce implementation risk and protect upgradeability.',
                    },
                    {
                      title: 'Global Delivery Reach',
                      desc: 'Coordinated operations across the United States, Canada, the United Kingdom, and India.',
                    },
                    {
                      title: 'Accountable 24/7 Support',
                      desc: 'Round-the-clock managed services and automated regression governance.',
                    },
                  ].map((item) => (
                    <StaggerItem key={item.title} className="flex">
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                        className="w-full p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-md hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                      >
                        <h3 className="font-display font-bold text-slate-950 mb-1.5">{item.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </FadeInSection>

              <FadeInSection delay={0.08} className="lg:col-span-5 space-y-6">
                <div className="group rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3]">
                  <SafeImage
                    src="/src/assets/images/about_princeton_office_1796224023241.jpg"
                    alt="APN Consulting Princeton Park Corporate Center"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 rounded-2xl bg-slate-950 text-white">
                  <h3 className="font-display text-lg font-bold mb-2">
                    Partner with APN Consulting
                  </h3>
                  <p className="text-sm text-slate-300 mb-4">
                    Schedule an architecture review or talent briefing with our leadership team.
                  </p>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                    onClick={() => onOpenConsultation('Why APN Inquiry')}
                    className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors"
                  >
                    <span>Free Consultation</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </motion.button>
                </div>
              </FadeInSection>
            </div>
          )}

          {route === 'about-diversity' && (
            <div className="space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <p className="text-sm font-semibold text-teal-800">
                    Certified Minority Business Enterprise (MBE)
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                    Diversity as a Core Pillar of Corporate Identity &amp; Delivery
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    At APN Consulting, Inc., diversity and inclusion begin with executive
                    leadership and extend through every consulting engagement and hiring
                    workflow. We view diverse backgrounds, ethnicities, genders, and lived
                    experiences as a catalyst for stronger architectural thinking, innovation, and
                    client outcomes.
                  </p>
                  <p className="text-base text-slate-600 leading-relaxed">
                    Certified as a{' '}
                    <strong className="font-semibold text-slate-900">
                      Minority-Owned Business Enterprise (MBE)
                    </strong>{' '}
                    by both the{' '}
                    <strong className="font-semibold text-slate-900">
                      State of New Jersey
                    </strong>{' '}
                    and the{' '}
                    <strong className="font-semibold text-slate-900">
                      National Minority Supplier Development Council (NMSDC)
                    </strong>
                    , APN Consulting actively helps enterprise, federal, state, and large-scale
                    clients achieve their supplier diversity spending goals without compromising
                    technical rigor.
                  </p>

                  <div className="space-y-4 pt-2">
                    <div className="p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center gap-6">
                      <div className="w-full sm:w-52 shrink-0 bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-center">
                        <SafeImage
                          src="/assets/aistudio/image_9e7b6a63.png"
                          alt="NMSDC National Minority Supplier Development Council MBE Certified"
                          className="h-24 w-auto object-contain"
                          fallbackTitle="NMSDC MBE Certified"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 text-teal-800 font-semibold text-sm mb-2">
                          <ShieldCheck className="w-4 h-4 shrink-0" />
                          <span>NJ &amp; NMSDC MBE Certified</span>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          Verified minority-owned status enabling Tier-1 supplier diversity spend
                          reporting for Fortune 500, state, and federal procurement teams.
                        </p>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-teal-800 font-semibold text-sm mb-2">
                        <Users className="w-4 h-4 shrink-0" />
                        <span>Culture of Belonging</span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Internal Employee Resource Groups (ERGs), ongoing education, and open
                        communication channels empowering underrepresented technologists.
                      </p>
                    </div>
                  </div>
                </div>

                <FadeInSection delay={0.08} className="lg:col-span-5 space-y-6">
                  <div className="group rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3]">
                    <SafeImage
                      src="/src/assets/images/hero_talent_collaboration_1796224024011.jpg"
                      alt="Diverse engineering and consulting team collaborating at APN Consulting"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 rounded-2xl bg-slate-950 text-white">
                    <h3 className="font-display text-lg font-bold mb-2">
                      Supplier Diversity &amp; Inclusive Staffing
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-4">
                      Partner with a certified NJ and NMSDC MBE consultancy for your ServiceNow,
                      cloud, and enterprise IT staffing programs.
                    </p>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                      onClick={() => onOpenConsultation('Diversity & MBE Partnership Inquiry')}
                      className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors"
                    >
                      <span>Request MBE Credentials</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </motion.button>
                  </div>
                </FadeInSection>
              </div>

              {/* Workforce Outreach & Supplier Diversity Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 border-t border-slate-200">
                <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-slate-950 mb-2">
                    Workforce Outreach &amp; Inclusive Recruitment Strategies
                  </h3>
                  <p className="text-sm text-slate-600 mb-6">
                    We embed inclusive hiring practices across the full recruitment lifecycle—from
                    corporate internships to executive technology placements—and track diversity
                    hiring metrics over time to drive continuous improvement.
                  </p>
                  <ul className="space-y-3.5">
                    {[
                      'Partnering with minority professional organizations and student networks, including the NMSDC and the National Black MBA Association.',
                      'Establishing direct campus pipelines with minority-serving colleges and universities alongside structured corporate internship programs.',
                      'Sponsoring career fairs within minority communities and advertising across targeted diversity-focused platforms and minority publications.',
                      'Training all recruiters and hiring managers to prioritize diverse backgrounds, ethnicities, genders, and experiences.',
                      'Engaging internal Employee Resource Groups (ERGs) and gathering ongoing feedback from minority employees to strengthen retention.',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950 mb-3">
                      Supplier Diversity Ecosystem
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      Our commitment extends beyond our own workforce. APN Consulting actively
                      cultivates subcontracting and partner relationships with small and diverse
                      enterprises that share our standards for technical excellence and integrity:
                    </p>
                    <ul className="space-y-3 text-sm text-slate-700">
                      {[
                        'Small Business Enterprises (SBE)',
                        'Minority-Owned Business Enterprises (MBE)',
                        'Veteran-Owned & Service-Disabled Veteran Businesses',
                        'Women-Owned & Disadvantaged Business Partners',
                      ].map((partner) => (
                        <li
                          key={partner}
                          className="flex items-center gap-2.5 pb-2.5 border-b border-slate-100 last:border-b-0 last:pb-0"
                        >
                          <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                          <span>{partner}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 text-xs text-slate-500">
                    Procurement inquiries:{' '}
                    <a
                      href={`mailto:${COMPANY_CONTACT.email}`}
                      className="font-semibold text-teal-800 hover:underline"
                    >
                      {COMPANY_CONTACT.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {route === 'about-sustainability' && (
            <div className="space-y-16">
              {/* 1. Sustainable Living & Environmental Stewardship */}
              <FadeInSection>
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                  <div className="lg:col-span-7 space-y-5 flex flex-col justify-center">
                    <p className="text-sm font-semibold text-teal-800">
                      Environmental Responsibility
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                      {SUSTAINABILITY_CSR_DATA.sustainableLiving.heading}
                    </h2>
                    {SUSTAINABILITY_CSR_DATA.sustainableLiving.paragraphs.map((p) => (
                      <p key={p} className="text-base text-slate-600 leading-relaxed">
                        {p}
                      </p>
                    ))}
                    <ul className="space-y-2.5 pt-1">
                      {SUSTAINABILITY_CSR_DATA.sustainableLiving.initiatives.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-200">
                      {SUSTAINABILITY_CSR_DATA.sustainableLiving.cdpStatement}
                    </p>
                  </div>

                  <div className="lg:col-span-5 flex flex-col gap-5 min-w-0">
                    <div className="group relative w-full rounded-2xl overflow-hidden border border-slate-200 aspect-[3/2] lg:aspect-auto lg:flex-1 lg:min-h-[260px]">
                      <SafeImage
                        src={SUSTAINABILITY_CSR_DATA.sustainableLiving.image}
                        alt={SUSTAINABILITY_CSR_DATA.sustainableLiving.imageAlt}
                        className="w-full h-full lg:absolute lg:inset-0 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        fallbackTitle="Sustainable Living"
                        fallbackSubtitle="APN Environmental Stewardship"
                      />
                    </div>
                    <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                      <h3 className="font-display text-base font-bold text-slate-950 mb-1.5">
                        Carbon Disclosure &amp; Resource Measurement
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Dedicated sustainability advocates and stewards monitor, measure, and report
                        progress across our offices and supply ecosystem.
                      </p>
                    </div>
                  </div>
                </section>
              </FadeInSection>

              {/* 2. Corporate Social Responsibility */}
              <FadeInSection>
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pt-12 border-t border-slate-200">
                  <div className="group lg:col-span-5 w-full min-w-0 relative rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[320px]">
                    <SafeImage
                      src={SUSTAINABILITY_CSR_DATA.csrOverview.image}
                      alt={SUSTAINABILITY_CSR_DATA.csrOverview.imageAlt}
                      className="w-full h-full lg:absolute lg:inset-0 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      fallbackTitle="Corporate Social Responsibility"
                      fallbackSubtitle="Employees as Agents of Social Change"
                    />
                  </div>
                  <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
                    <p className="text-sm font-semibold text-teal-800">Agents of Social Change</p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                      {SUSTAINABILITY_CSR_DATA.csrOverview.heading}
                    </h2>
                    {SUSTAINABILITY_CSR_DATA.csrOverview.paragraphs.map((p) => (
                      <p key={p} className="text-base text-slate-600 leading-relaxed">
                        {p}
                      </p>
                    ))}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <motion.div
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                        className="p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-md hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                      >
                        <h3 className="font-display text-sm font-bold text-slate-950 mb-1">
                          Employee Donation Matching
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Partnering with corporate charities and matching employee contributions
                          toward community impact goals.
                        </p>
                      </motion.div>
                      <motion.div
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                        className="p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-md hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                      >
                        <h3 className="font-display text-sm font-bold text-slate-950 mb-1">
                          Yearly Volunteer Hours
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Encouraging team members across every office to champion the charitable
                          causes they care about most.
                        </p>
                      </motion.div>
                    </div>
                  </div>
                </section>
              </FadeInSection>

              {/* 3. Trenton Soup Kitchen (TASK) */}
              <FadeInSection>
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pt-12 border-t border-slate-200">
                  <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
                    <p className="text-sm font-semibold text-teal-800">Local Community Outreach</p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                      {SUSTAINABILITY_CSR_DATA.trentonSoupKitchen.heading}
                    </h2>
                    {SUSTAINABILITY_CSR_DATA.trentonSoupKitchen.paragraphs.map((p) => (
                      <p key={p} className="text-base text-slate-600 leading-relaxed">
                        {p}
                      </p>
                    ))}
                    <div className="pt-2">
                      <a
                        href={SUSTAINABILITY_CSR_DATA.trentonSoupKitchen.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-950 underline underline-offset-4"
                      >
                        <span>{SUSTAINABILITY_CSR_DATA.trentonSoupKitchen.linkLabel}</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                      </a>
                    </div>
                  </div>

                  <div className="group lg:col-span-6 w-full min-w-0 relative rounded-2xl overflow-hidden border border-slate-200 aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[300px]">
                    <SafeImage
                      src={SUSTAINABILITY_CSR_DATA.trentonSoupKitchen.image}
                      alt={SUSTAINABILITY_CSR_DATA.trentonSoupKitchen.imageAlt}
                      className="w-full h-full lg:absolute lg:inset-0 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      fallbackTitle="Trenton Area Soup Kitchen (TASK)"
                      fallbackSubtitle="APN Consulting Volunteers"
                    />
                  </div>
                </section>
              </FadeInSection>

              {/* 4. Our Corporate Charity Partner: Pencils of Promise */}
              <FadeInSection>
                <section className="pt-12 border-t border-slate-200">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                    <div className="group lg:col-span-6 w-full min-w-0 relative rounded-2xl overflow-hidden border border-slate-200 aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]">
                      <SafeImage
                        src={SUSTAINABILITY_CSR_DATA.charityPartner.schoolImage}
                        alt={SUSTAINABILITY_CSR_DATA.charityPartner.schoolImageAlt}
                        className="w-full h-full lg:absolute lg:inset-0 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        fallbackTitle="Aflao-Agblekpui Ghana School"
                        fallbackSubtitle="Serving 266 Students"
                      />
                    </div>

                    <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                        <div>
                          <p className="text-sm font-semibold text-teal-800 mb-1">
                            Global Education Initiative
                          </p>
                          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                            {SUSTAINABILITY_CSR_DATA.charityPartner.heading}
                          </h2>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 shrink-0 self-start">
                          <SafeImage
                            src={SUSTAINABILITY_CSR_DATA.charityPartner.logo}
                            alt={SUSTAINABILITY_CSR_DATA.charityPartner.logoAlt}
                            className="h-10 w-auto object-contain"
                            fallbackTitle="Pencils of Promise"
                          />
                        </div>
                      </div>

                      {SUSTAINABILITY_CSR_DATA.charityPartner.paragraphs.map((p) => (
                        <p key={p} className="text-base text-slate-600 leading-relaxed">
                          {p}
                        </p>
                      ))}

                      <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-200">
                        <div>
                          <div className="font-mono text-xl font-bold text-slate-950 tabular-nums">
                            300+
                          </div>
                          <div className="text-xs text-slate-500">Schools Built by PoP</div>
                        </div>
                        <div>
                          <div className="font-mono text-xl font-bold text-slate-950 tabular-nums">
                            30,000+
                          </div>
                          <div className="text-xs text-slate-500">Students Reached</div>
                        </div>
                        <div>
                          <div className="font-mono text-xl font-bold text-teal-800 tabular-nums">
                            266
                          </div>
                          <div className="text-xs text-slate-500">Students in Aflao-Agblekpui</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </FadeInSection>

              {/* 5. Ethical Labor Practices and Worker Wellbeing */}
              <FadeInSection>
                <section className="pt-12 border-t border-slate-200">
                  <div className="p-8 sm:p-10 rounded-2xl bg-slate-950 text-white space-y-6">
                    <div className="w-full space-y-4">
                      <p className="text-sm font-semibold text-teal-300">
                        Human Rights &amp; Supply Chain Governance
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold">
                        {SUSTAINABILITY_CSR_DATA.ethicalLabor.heading}
                      </h2>
                      {SUSTAINABILITY_CSR_DATA.ethicalLabor.paragraphs.map((p) => (
                        <p key={p} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
                      {SUSTAINABILITY_CSR_DATA.ethicalLabor.standards.map((std) => (
                        <motion.div
                          key={std}
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                          className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-teal-700/60 transition-[border-color] duration-300 flex items-start gap-2.5 text-xs font-medium text-slate-200"
                        >
                          <ShieldCheck className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                          <span>{std}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="font-display text-lg font-bold">
                          Have a Project? Let&apos;s Start Today.
                        </div>
                        <p className="text-xs text-slate-400">
                          Connect with our team to discuss responsible IT delivery and CSR
                          partnerships.
                        </p>
                      </div>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                        onClick={() => onNavigate('contact')}
                        className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                      >
                        <span>Contact Us</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                      </motion.button>
                    </div>
                  </div>
                </section>
              </FadeInSection>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ---------------- SERVICENOW PAGE ---------------- */
  if (route === 'services-servicenow') {
    const activeData =
      SERVICENOW_SUBSECTIONS[serviceNowSub] || SERVICENOW_SUBSECTIONS['servicenow-solutions'];
    const subEntries = Object.entries(SERVICENOW_SUBSECTIONS) as [
      ServiceNowSubSection,
      (typeof SERVICENOW_SUBSECTIONS)[ServiceNowSubSection]
    ][];

    return (
      <div className="bg-white">
        <div className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: ENTERPRISE_EASE }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
              <span>Back to Home</span>
            </button>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-sm font-semibold text-teal-300 mb-2">
                  ServiceNow. Simplified
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
                  ServiceNow
                </h1>
                <p className="text-base sm:text-lg text-slate-300 max-w-2xl">
                  ServiceNow solutions, consulting &amp; implementation, specialized talent &amp;
                  Academy enablement, and ongoing managed services optimization.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                  onClick={() => onOpenConsultation(`ServiceNow — ${activeData.title}`)}
                  className="px-5 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {activeData.ctaLabel}
                </motion.button>
                <a
                  href={COMPANY_CONTACT.nowEdgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-white border border-slate-700 hover:bg-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>MyNowEdge.com</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <aside className="lg:col-span-4 space-y-1.5 bg-slate-50 border border-slate-200 rounded-2xl p-3 lg:sticky lg:top-24">
              <div className="px-3 py-2 text-xs font-semibold text-slate-500">
                ServiceNow
              </div>
              {subEntries.map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectServiceNowSub(key)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    serviceNowSub === key
                      ? 'bg-teal-700 text-white'
                      : 'text-slate-700 hover:bg-white hover:text-slate-950'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </aside>

            <div className="lg:col-span-8 space-y-10">
              <div className="border-b border-slate-200 pb-6">
                <p className="text-sm font-semibold text-teal-800 mb-1">{activeData.subtitle}</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mb-4">
                  {activeData.title}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">{activeData.summary}</p>
              </div>

              {/* Three Pillars / Approach Cards */}
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold text-slate-950">
                  {serviceNowSub === 'consulting-implementation'
                    ? 'Core Implementation Capabilities'
                    : 'Three Ways APN Helps You Move Forward'}
                </h3>
                <StaggerContainer className="grid grid-cols-1 gap-4">
                  {activeData.pillars.map((pillar, idx) => (
                    <StaggerItem key={pillar.title}>
                      <motion.div
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                        className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-md hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                      >
                        <div className="font-mono text-xs font-semibold text-teal-800 mb-2 tabular-nums">
                          0{idx + 1}. {activeData.title}
                        </div>
                        <h4 className="font-display text-lg font-bold text-slate-950 mb-1.5">
                          {pillar.title}
                        </h4>
                        <p className="text-sm text-slate-600 leading-relaxed">{pillar.detail}</p>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>

              {/* Core Solution Conversations (Solutions & Expertise) */}
              {activeData.modules && (
                <FadeInSection className="space-y-5 pt-2 border-t border-slate-200">
                  <h3 className="font-display text-xl font-bold text-slate-950 pt-4">
                    Core Solution Conversations
                  </h3>
                  <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                    {activeData.modules.map((mod) => (
                      <StaggerItem key={mod.title} className="flex">
                        <motion.div
                          whileHover={{ y: -4 }}
                          transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                          className="w-full p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between"
                        >
                          <div>
                            <h4 className="font-display text-lg font-bold text-slate-950 mb-2">
                              {mod.title}
                            </h4>
                            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                              {mod.summary}
                            </p>
                          </div>
                          <ul className="space-y-2 pt-3 border-t border-slate-100">
                            {mod.capabilities.map((cap) => (
                              <li
                                key={cap}
                                className="flex items-start gap-2 text-xs text-slate-700"
                              >
                                <Check className="w-3.5 h-3.5 text-teal-700 mt-0.5 shrink-0" />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                  {activeData.additionalCoverage && (
                    <div className="p-5 rounded-xl bg-teal-50/70 border border-teal-200 text-sm text-slate-700 leading-relaxed">
                      <strong className="font-semibold text-slate-950">
                        Additional Platform Coverage:{' '}
                      </strong>
                      {activeData.additionalCoverage}
                    </div>
                  )}
                </FadeInSection>
              )}

              {/* Industries & Use Cases */}
              {activeData.industries && (
                <FadeInSection className="space-y-5 pt-2 border-t border-slate-200">
                  <div className="pt-4">
                    <p className="text-xs font-semibold text-teal-800 mb-1">
                      Technology Decisions Should Reflect Industry Realities
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      Industries &amp; Use Cases
                    </h3>
                  </div>
                  <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                    {activeData.industries.map((ind) => (
                      <StaggerItem key={ind.name} className="flex">
                        <motion.div
                          whileHover={{ y: -4 }}
                          transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                          className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between"
                        >
                          <div>
                            <h4 className="font-display text-base font-bold text-slate-950 mb-2">
                              {ind.name}
                            </h4>
                            <p className="text-xs text-slate-600 leading-relaxed mb-3">
                              {ind.focus}
                            </p>
                          </div>
                          <div className="text-xs font-semibold text-teal-800 pt-3 border-t border-slate-200/80">
                            {ind.paths}
                          </div>
                        </motion.div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </FadeInSection>
              )}

              {/* Roles We Can Help You Staff & Academy */}
              {activeData.talentRoles && (
                <FadeInSection className="space-y-5 pt-2 border-t border-slate-200">
                  <h3 className="font-display text-xl font-bold text-slate-950 pt-4">
                    Roles We Can Help You Staff
                  </h3>
                  <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                    {activeData.talentRoles.map((group) => (
                      <StaggerItem key={group.category} className="flex">
                        <motion.div
                          whileHover={{ y: -4 }}
                          transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                          className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-md hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                        >
                          <h4 className="font-display text-base font-bold text-slate-950 mb-2">
                            {group.category}
                          </h4>
                          <p className="text-sm text-slate-600 leading-relaxed">{group.roles}</p>
                        </motion.div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                  {activeData.academyNote && (
                    <div className="p-6 rounded-2xl bg-slate-950 text-white">
                      <h4 className="font-display text-lg font-bold mb-2">
                        APN ServiceNow Academy
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {activeData.academyNote}
                      </p>
                    </div>
                  )}
                </FadeInSection>
              )}

              {/* Ongoing Support Options (Managed Services & Optimization) */}
              {activeData.supportOptions && (
                <FadeInSection className="space-y-5 pt-2 border-t border-slate-200">
                  <h3 className="font-display text-xl font-bold text-slate-950 pt-4">
                    Ongoing Support Options
                  </h3>
                  <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                    {activeData.supportOptions.map((opt) => (
                      <StaggerItem key={opt.title} className="flex">
                        <motion.div
                          whileHover={{ y: -4 }}
                          transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                          className="w-full p-5 rounded-2xl bg-white border border-slate-200 hover:border-teal-700/40 hover:shadow-md hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                        >
                          <h4 className="font-display text-base font-bold text-slate-950 mb-1.5">
                            {opt.title}
                          </h4>
                          <p className="text-sm text-slate-600 leading-relaxed">{opt.detail}</p>
                        </motion.div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </FadeInSection>
              )}

              {/* What We Support / Engagement Ways */}
              {activeData.engagementWays && (
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                  <h3 className="font-display text-lg font-bold text-slate-950 mb-4">
                    {serviceNowSub === 'talent-academy'
                      ? 'Flexible Ways to Engage'
                      : serviceNowSub === 'managed-services-optimization'
                        ? 'Engagement Models'
                        : 'What We Support'}
                  </h3>
                  <ul className="space-y-2.5">
                    {activeData.engagementWays.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Our Implementation Journey */}
              {activeData.journeyStages && (
                <div className="space-y-4 pt-2 border-t border-slate-200">
                  <h3 className="font-display text-xl font-bold text-slate-950 pt-4">
                    Our Implementation Journey
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {activeData.journeyStages.map((step, i) => (
                      <div
                        key={step.stage}
                        className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between"
                      >
                        <div>
                          <div className="font-mono text-xs font-semibold text-teal-800 mb-1 tabular-nums">
                            0{i + 1} · {step.stage}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed mb-3">
                            {step.activity}
                          </p>
                        </div>
                        <div className="pt-2.5 border-t border-slate-100 text-xs font-medium text-slate-900">
                          Output: {step.output}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* IRM & TPRM Risk Highlights */}
              {activeData.riskHighlights && (
                <div className="space-y-4 pt-2 border-t border-slate-200">
                  <div className="pt-4">
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      ServiceNow Solutions for Enterprise Risk Management
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      APN supports organizations in building connected risk management processes
                      through ServiceNow IRM and TPRM capabilities.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {activeData.riskHighlights.map((block) => (
                      <div
                        key={block.title}
                        className="p-6 rounded-2xl bg-slate-50 border border-slate-200"
                      >
                        <h4 className="font-display text-lg font-bold text-slate-950 mb-2">
                          {block.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed mb-4">
                          {block.subtitle}
                        </p>
                        <ul className="space-y-2">
                          {block.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-xs font-medium text-slate-700"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Why Choose APN for ServiceNow Consulting */}
              {activeData.whyChooseItems && (
                <FadeInSection className="p-6 sm:p-8 rounded-2xl bg-slate-950 text-white">
                  <h3 className="font-display text-xl font-bold mb-4">
                    Why Choose APN for ServiceNow Consulting?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {activeData.whyChooseItems.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <Check className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                    onClick={() => onOpenConsultation(`ServiceNow — ${activeData.title}`)}
                    className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors"
                  >
                    <span>{activeData.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </motion.button>
                </FadeInSection>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- STAFFING SERVICES PAGE (apnconsultinginc.com/staffing-servicess) ---------------- */
  if (route === 'services-staffing') {
    return (
      <div className="bg-white">
        <div className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: ENTERPRISE_EASE }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
              <span>Back to Home</span>
            </button>
            <p className="text-sm font-semibold text-teal-300 mb-2">
              {STAFFING_PAGE_DATA.kicker}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-4xl mb-5">
              {STAFFING_PAGE_DATA.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-3xl mb-3 leading-relaxed">
              {STAFFING_PAGE_DATA.heroDescription}
            </p>
            <p className="text-sm sm:text-base text-slate-400 max-w-3xl mb-8 leading-relaxed">
              {STAFFING_PAGE_DATA.heroSubnote}
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
              onClick={() => onOpenConsultation('Staffing Services Inquiry')}
              className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors"
            >
              <span>{STAFFING_PAGE_DATA.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.button>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-20">
          {/* Challenges We Help Overcome */}
          <section>
            <div className="max-w-3xl mb-10">
              <p className="text-sm font-semibold text-teal-800 mb-2">
                We Help You Overcome the Challenges That Matter Most
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mb-3">
                Hiring Challenges Don&apos;t Come in One Size. Neither Do Our Solutions.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Staffing is not simply about filling open positions. It&apos;s about removing the
                obstacles between business priorities and the people needed to execute them.
              </p>
            </div>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {STAFFING_PAGE_DATA.challenges.map((item, idx) => (
                <StaggerItem key={item.title} className="flex">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                    className="w-full p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="font-mono text-xs font-semibold text-teal-800 mb-2 tabular-nums">
                        0{idx + 1}
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-950 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.challenge}</p>
                    </div>
                    <div className="pt-4 border-t border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                      <strong className="font-semibold text-teal-900">Our approach: </strong>
                      {item.approach}
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Flexible Talent Solutions */}
          <section className="pt-12 border-t border-slate-200">
            <FadeInSection className="max-w-3xl mb-10">
              <p className="text-sm font-semibold text-teal-800 mb-2">
                Flexible Talent Solutions for Every Stage of Growth
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mb-3">
                Align Talent Decisions With Operational &amp; Strategic Priorities
              </h2>
            </FadeInSection>
            <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {STAFFING_PAGE_DATA.models.map((model) => (
                <StaggerItem key={model.title} className="flex">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                    className="w-full p-7 rounded-2xl bg-white border border-slate-200 hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs font-semibold text-teal-800 mb-1">
                        {model.tagline}
                      </div>
                      <h3 className="font-display text-2xl font-bold text-slate-950 mb-3">
                        {model.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">{model.summary}</p>
                      <h4 className="text-xs font-bold text-slate-900 mb-2.5">Business Benefits</h4>
                      <ul className="space-y-2 mb-6">
                        {model.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs text-slate-700">
                            <Check className="w-3.5 h-3.5 text-teal-700 mt-0.5 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                      <strong className="font-semibold text-slate-900">Best suited for: </strong>
                      {model.bestSuitedFor}
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Technology Disciplines */}
          <section className="pt-12 border-t border-slate-200">
            <FadeInSection className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-teal-800 mb-2">
                  Deep Expertise Where Talent Is Hardest to Find
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                  Specialized Recruiting Across High-Demand Disciplines
                </h2>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                onClick={() => onOpenConsultation('Staffing Discipline Inquiry')}
                className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <span>Tell Us What Skills You&apos;re Looking For</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </motion.button>
            </FadeInSection>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {STAFFING_PAGE_DATA.disciplines.map((disc) => (
                <StaggerItem key={disc.title} className="flex">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                    className="w-full p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs font-semibold text-teal-800 mb-1">{disc.subtitle}</div>
                      <h3 className="font-display text-lg font-bold text-slate-950 mb-2">
                        {disc.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{disc.description}</p>
                    </div>
                    {disc.linkToServiceNow && (
                      <button
                        type="button"
                        onClick={() => onNavigate('services-servicenow', 'talent-academy')}
                        className="group mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:text-teal-950 self-start"
                      >
                        <span>Explore ServiceNow Talent &amp; Academy</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                      </button>
                    )}
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* What Makes APN Different */}
          <section className="pt-12 border-t border-slate-200">
            <FadeInSection className="max-w-3xl mb-10">
              <p className="text-sm font-semibold text-teal-800 mb-2">What Makes APN Different?</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                Recruiting Depth. Specialized Expertise. Enterprise Accountability.
              </h2>
            </FadeInSection>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {STAFFING_PAGE_DATA.differentiators.map((diff) => (
                <StaggerItem key={diff.title} className="flex">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                    className="w-full p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                  >
                    <h3 className="font-display text-lg font-bold text-slate-950 mb-1">
                      {diff.title}
                    </h3>
                    <p className="text-xs font-semibold text-teal-800 mb-2.5">{diff.subtitle}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{diff.body}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Experience & Outcomes */}
          <FadeInSection>
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-slate-200">
              <div className="lg:col-span-6 p-7 rounded-2xl bg-slate-950 text-white">
                <h2 className="font-display text-xl font-bold mb-4">Our Experience at a Glance</h2>
                <ul className="space-y-3">
                  {STAFFING_PAGE_DATA.experienceGlance.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-6 p-7 rounded-2xl bg-slate-50 border border-slate-200">
                <h2 className="font-display text-xl font-bold text-slate-950 mb-4">
                  The Outcomes We Work Toward
                </h2>
                <ul className="space-y-3">
                  {STAFFING_PAGE_DATA.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </FadeInSection>

          {/* Stakeholder Value */}
          <section className="pt-12 border-t border-slate-200">
            <FadeInSection>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mb-8">
                The Right Staffing Partner for the People Making Hiring Decisions
              </h2>
            </FadeInSection>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
              {STAFFING_PAGE_DATA.stakeholders.map((st) => (
                <StaggerItem key={st.audience} className="flex">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                    className="w-full p-5 rounded-2xl bg-white border border-slate-200 hover:border-teal-700/40 hover:shadow-md hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                  >
                    <h3 className="font-display text-sm font-bold text-slate-950 mb-2">
                      {st.audience}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{st.detail}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>
        </div>
      </div>
    );
  }

  /* ---------------- GLOBAL CAPABILITY CENTER (GCC) PAGE ---------------- */
  if (route === 'services-gcc') {
    return (
      <div className="bg-white">
        <div className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: ENTERPRISE_EASE }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
              <span>Back to Home</span>
            </button>
            <p className="text-sm font-semibold text-teal-300 mb-2">{GCC_PAGE_DATA.kicker}</p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-4xl mb-3">
              {GCC_PAGE_DATA.heroTitle}
            </h1>
            <p className="font-display text-xl sm:text-2xl font-semibold text-teal-300 mb-4">
              {GCC_PAGE_DATA.heroHighlight}
            </p>
            <p className="text-base sm:text-lg text-slate-300 max-w-3xl mb-8 leading-relaxed">
              {GCC_PAGE_DATA.heroDescription}
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
              onClick={() => onOpenConsultation('Global Capability Center (GCC) Strategy')}
              className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors"
            >
              <span>{GCC_PAGE_DATA.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.button>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-20">
          {/* Strategy Drives the Model */}
          <section>
            <div className="max-w-3xl mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mb-3">
                Your GCC Strategy Should Drive the Model. Not the Other Way Around.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Many businesses already have a clear operating strategy, leadership structure, and
                long-term vision for their India capability. We help you establish and scale your
                India workforce while retaining full ownership of operations and strategy.
              </p>
            </div>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
              {GCC_PAGE_DATA.ownershipBenefits.map((benefit, i) => (
                <StaggerItem key={benefit.title} className="flex">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                    className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-md hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                  >
                    <div className="font-mono text-xs font-semibold text-teal-800 mb-2 tabular-nums">
                      0{i + 1}
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-950 mb-1.5">
                      {benefit.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{benefit.detail}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Two Pathways: Velocity vs Compliance */}
          <section className="pt-12 border-t border-slate-200">
            <FadeInSection className="max-w-3xl mb-10">
              <p className="text-sm font-semibold text-teal-800 mb-2">
                Two Pathways. One Objective
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                Build a GCC That Works for You
              </h2>
            </FadeInSection>

            <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {[GCC_PAGE_DATA.velocityModel, GCC_PAGE_DATA.complianceModel].map((model, idx) => (
                <StaggerItem key={model.title} className="flex">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                    className={`w-full p-7 sm:p-8 rounded-2xl border flex flex-col justify-between transition-[box-shadow,border-color] duration-300 ${
                      idx === 0
                        ? 'bg-slate-950 text-white border-slate-900 hover:border-teal-700/60 hover:shadow-xl hover:shadow-slate-900/20'
                        : 'bg-slate-50 text-slate-950 border-slate-200 hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5'
                    }`}
                  >
                    <div>
                      <p
                        className={`text-xs font-semibold mb-1.5 ${
                          idx === 0 ? 'text-teal-300' : 'text-teal-800'
                        }`}
                      >
                        {model.badge}
                      </p>
                      <h3 className="font-display text-2xl font-bold mb-3">{model.title}</h3>
                      <p
                        className={`text-sm leading-relaxed mb-6 ${
                          idx === 0 ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {model.description}
                      </p>

                      <div className="space-y-3 mb-6">
                        {model.steps.map((s) => (
                          <div
                            key={s.step}
                            className={`p-3.5 rounded-xl border ${
                              idx === 0
                                ? 'bg-slate-900/90 border-slate-800'
                                : 'bg-white border-slate-200'
                            }`}
                          >
                            <div
                              className={`font-mono text-xs font-semibold mb-1 ${
                                idx === 0 ? 'text-teal-300' : 'text-teal-800'
                              }`}
                            >
                              {s.step}
                            </div>
                            <div
                              className={`text-xs leading-relaxed ${
                                idx === 0 ? 'text-slate-300' : 'text-slate-600'
                              }`}
                            >
                              {s.detail}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div
                      className={`pt-5 border-t space-y-2 text-xs leading-relaxed ${
                        idx === 0
                          ? 'border-slate-800 text-slate-300'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      <div>
                        <strong className={idx === 0 ? 'text-white' : 'text-slate-950'}>
                          The Business Advantage:{' '}
                        </strong>
                        {model.advantage}
                      </div>
                      <div>
                        <strong className={idx === 0 ? 'text-white' : 'text-slate-950'}>
                          Ideal For:{' '}
                        </strong>
                        {model.idealFor}
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Why APN for Your India GCC */}
          <section className="pt-12 border-t border-slate-200">
            <FadeInSection className="max-w-3xl mb-10">
              <p className="text-sm font-semibold text-teal-800 mb-2">
                More Than a Recruiter. A Partner in Building Your Capability.
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                Why APN for Your India GCC?
              </h2>
            </FadeInSection>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {GCC_PAGE_DATA.whyApnGcc.map((reason) => (
                <StaggerItem key={reason.title} className="flex">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                    className="w-full p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                  >
                    <h3 className="font-display text-lg font-bold text-slate-950 mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{reason.detail}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Model Comparison */}
          <FadeInSection>
            <section className="pt-12 border-t border-slate-200 space-y-8">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                Which GCC Talent Model Is Right for You?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200">
                  <h3 className="font-display text-xl font-bold text-slate-950 mb-4">
                    Choose Velocity When:
                  </h3>
                  <ul className="space-y-3">
                    {GCC_PAGE_DATA.chooseVelocityWhen.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200">
                  <h3 className="font-display text-xl font-bold text-slate-950 mb-4">
                    Choose Compliance When:
                  </h3>
                  <ul className="space-y-3">
                    {GCC_PAGE_DATA.chooseComplianceWhen.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-slate-950 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h3 className="font-display text-xl font-bold mb-1.5">
                    Your GCC Vision. Our Talent Expertise. Let&apos;s Build Your India Team.
                  </h3>
                  <p className="text-sm text-slate-300 max-w-2xl">
                    Start with the roles you need. Choose the model that fits. Build the capability
                    you own.
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                  onClick={() => onOpenConsultation('Global Capability Center (GCC) Strategy')}
                  className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{GCC_PAGE_DATA.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </motion.button>
              </div>
            </section>
          </FadeInSection>
        </div>
      </div>
    );
  }

  /* ---------------- COUNTRY ENABLEMENT PAGE ---------------- */
  if (route === 'services-country-enablement') {
    const config = {
      kicker: 'Build Smart · Scale Faster',
      title: 'Global Country Enablement',
      lead: 'Hire and mobilize specialized engineering talent across the United States, Canada, the United Kingdom, and India without establishing local legal entities.',
      cards: [
        {
          title: 'Compliant Cross-Border Onboarding',
          desc: 'Local payroll, statutory benefits, tax administration, and employment contracts managed seamlessly.',
        },
        {
          title: 'Follow-the-Sun Delivery Centers',
          desc: 'Coordinated operations linking Monmouth Junction HQ with Toronto, London, and Hyderabad hubs.',
        },
        {
          title: 'IP Protection & Audit Readiness',
          desc: 'Standardized NDAs, security onboarding, and device compliance across every jurisdiction.',
        },
      ],
    };

    return (
      <div className="bg-white">
        <div className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: ENTERPRISE_EASE }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
              <span>Back to Home</span>
            </button>
            <p className="text-sm font-semibold text-teal-300 mb-2">{config.kicker}</p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              {config.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mb-8">{config.lead}</p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
              onClick={() => onOpenConsultation(config.title)}
              className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors"
            >
              <span>Request Free Consultation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.button>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {config.cards.map((card, i) => (
              <StaggerItem key={card.title} className="flex">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                  className="w-full p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                >
                  <div className="font-mono text-xs font-semibold text-teal-800 mb-3 tabular-nums">
                    0{i + 1}
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-950 mb-2">{card.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    );
  }

  /* ---------------- OPEN JOBS PAGE ---------------- */
  if (route === 'resources-jobs') {
    const practices = ['All', 'ServiceNow', 'Quality Engineering', 'Cloud & Data', 'IT Staffing'];
    const filteredJobs = OPEN_JOBS.filter((job) => {
      const matchesPractice =
        jobPracticeFilter === 'All' || job.practice === jobPracticeFilter;
      const q = jobSearch.trim().toLowerCase();
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q));
      return matchesPractice && matchesQuery;
    });

    return (
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <BackToHome />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-semibold text-teal-800 mb-2">Careers at APN Consulting</p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
                Open Jobs
              </h1>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={jobSearch}
                onChange={(e) => setJobSearch(e.target.value)}
                placeholder="Search role, skill, or location..."
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {practices.map((practice) => (
              <button
                key={practice}
                type="button"
                onClick={() => setJobPracticeFilter(practice)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  jobPracticeFilter === practice
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {practice}
              </button>
            ))}
          </div>

          {filteredJobs.length === 0 ? (
            <div className="p-10 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <Briefcase className="w-8 h-8 text-slate-400 mx-auto mb-3" />
              <p className="text-base font-semibold text-slate-900">
                No open positions match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setJobPracticeFilter('All');
                  setJobSearch('');
                }}
                className="mt-4 px-4 py-2 text-sm font-semibold text-teal-800 hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <StaggerContainer className="space-y-4">
              {filteredJobs.map((job) => (
                <StaggerItem key={job.id}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                    className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-md hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                  >
                    <div className="space-y-2 max-w-3xl">
                      <div className="text-xs text-slate-500">
                        <span className="font-semibold text-teal-800">{job.practice}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{job.location}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{job.type}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{job.experience}</span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-slate-950">{job.title}</h2>
                      <p className="text-sm text-slate-600">{job.summary}</p>
                      <div className="text-xs text-slate-500 pt-1">
                        <span className="font-semibold text-slate-700">Core Stack:</span>{' '}
                        {job.skills.join(' · ')}
                      </div>
                    </div>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                      onClick={() => onOpenConsultation(`Job Application: ${job.title}`)}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-center"
                    >
                      Apply Now
                    </motion.button>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </div>
    );
  }

  /* ---------------- APN PORTAL PAGE ---------------- */
  if (route === 'apn-portal') {
    return (
      <ApnPortalPage
        selectedWebinarId={selectedPortalWebinarId}
        onSelectWebinarId={onSelectPortalWebinarId}
        registrations={webinarRegistrations}
        onRegister={onRegisterWebinar}
        onNavigate={onNavigate}
        onOpenPrivacy={onOpenPrivacy}
      />
    );
  }

  /* ---------------- WEBINARS PAGE ---------------- */
  if (route === 'resources-webinars') {
    const upcomingWebinars = WEBINARS.filter((w) => w.status === 'Upcoming');
    const recordedWebinars = WEBINARS.filter((w) => w.status === 'On-Demand');

    const markVideoError = (id: string) => {
      setVideoErrors((prev) => ({ ...prev, [id]: true }));
    };

    const renderWebinarCard = (webinar: WebinarItem) => {
      const registration = webinarRegistrations.find((r) => r.webinarId === webinar.id);
      const hasVideo = Boolean(webinar.videoUrl);
      const hasVideoError = Boolean(videoErrors[webinar.id]);

      return (
        <StaggerItem key={webinar.id} className="flex">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
            className="w-full rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300 overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Inline Video Player for Recorded Webinars */}
              {hasVideo && (
                <div className="aspect-video w-full bg-slate-950 border-b border-slate-200 relative">
                  {hasVideoError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white bg-gradient-to-br from-slate-900 to-teal-950">
                      <Play className="w-8 h-8 text-teal-400 mb-2" />
                      <p className="text-sm font-semibold mb-1">{webinar.title}</p>
                      <a
                        href={webinar.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-teal-300 underline underline-offset-4 mt-1"
                      >
                        Open Video Stream Directly →
                      </a>
                    </div>
                  ) : (
                    <video
                      src={webinar.videoUrl}
                      poster={webinar.posterUrl}
                      controls
                      preload="metadata"
                      playsInline
                      controlsList="nodownload"
                      onError={() => markVideoError(webinar.id)}
                      className="w-full h-full object-cover"
                    >
                      Your browser does not support embedded HTML5 video.
                    </video>
                  )}
                </div>
              )}

              <div className="p-6 sm:p-7">
                <div className="text-xs text-slate-500 mb-3">
                  <span className="font-semibold text-teal-800">
                    {webinar.status === 'Upcoming' ? 'Upcoming' : 'Watch Online'}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{webinar.topicFocus}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{webinar.duration}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-slate-950 mb-3 leading-snug">
                  {webinar.title}
                </h3>

                <div className="flex items-center gap-2 text-xs text-slate-600 mb-3">
                  <Calendar className="w-4 h-4 text-teal-700 shrink-0" />
                  <span>{webinar.date}</span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">{webinar.summary}</p>

                <ul className="space-y-2 mb-5 pt-4 border-t border-slate-200/80">
                  {webinar.takeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-teal-700 mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">Speakers:</span> {webinar.speakers}
                </p>
              </div>
            </div>

            <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-slate-200 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5">
              {hasVideo ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                  onClick={() => setActiveVideoWebinar(webinar)}
                  className="min-w-0 flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Play className="w-4 h-4 shrink-0" />
                  <span>Watch Online</span>
                </motion.button>
              ) : registration ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                  onClick={() => onOpenWebinarPortal(webinar.id)}
                  className="min-w-0 flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-teal-900 bg-teal-50 border border-teal-300 hover:bg-teal-100 rounded-lg transition-colors whitespace-nowrap"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                  <span className="truncate">Registered ({registration.confirmationId})</span>
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                  onClick={() => onOpenWebinarPortal(webinar.id)}
                  className="min-w-0 flex-1 py-2.5 px-4 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  Register in APN Portal
                </motion.button>
              )}

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                onClick={() => onOpenWebinarPortal(webinar.status === 'Upcoming' ? webinar.id : undefined)}
                className="group/btn inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-teal-800 border border-slate-300 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>APN Portal</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover/btn:translate-x-1 transition-transform duration-200" />
              </motion.button>
            </div>
          </motion.div>
        </StaggerItem>
      );
    };

    return (
      <div className="bg-white">
        <div className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: ENTERPRISE_EASE }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
              <span>Back to Home</span>
            </button>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-sm font-semibold text-teal-300 mb-2">
                  Executive Briefings &amp; Technical Sessions
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
                  APN Consulting Webinars
                </h1>
                <p className="text-base sm:text-lg text-slate-300 max-w-2xl">
                  Watch our recorded ServiceNow ITOM, GRC, AI, and CMDB sessions directly online,
                  or register via the APN Portal for upcoming live briefings.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                  onClick={() => onOpenWebinarPortal()}
                  className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Open APN Registration Portal</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                  onClick={() => onOpenConsultation('Private Team Briefing / Webinar Request')}
                  className="px-5 py-3 text-sm font-semibold text-white border border-slate-700 hover:bg-slate-900 rounded-lg transition-colors whitespace-nowrap"
                >
                  Request Custom Briefing
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-14">
          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="flex flex-wrap gap-2">
              {(['All', 'Upcoming', 'On-Demand'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setWebinarFilter(tab)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    webinarFilter === tab
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {tab === 'All'
                    ? `All Sessions (${WEBINARS.length})`
                    : tab === 'Upcoming'
                      ? `Upcoming (${upcomingWebinars.length})`
                      : `Watch Online (${recordedWebinars.length})`}
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-500">
              Source:{' '}
              <a
                href="https://apnconsultinginc.com/webinars/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-teal-800 hover:underline"
              >
                apnconsultinginc.com/webinars
              </a>
            </div>
          </div>

          {/* Watch Online Webinars Section */}
          {(webinarFilter === 'All' || webinarFilter === 'On-Demand') && (
            <section aria-labelledby="watch-online-webinars-heading">
              <FadeInSection className="mb-6">
                <p className="text-xs font-semibold text-teal-800 mb-1">
                  Stream Full Sessions · apnconsultinginc.com/webinars
                </p>
                <h2
                  id="watch-online-webinars-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight"
                >
                  Watch Webinars Online
                </h2>
              </FadeInSection>
              <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {recordedWebinars.map(renderWebinarCard)}
              </StaggerContainer>
            </section>
          )}

          {/* Upcoming Webinars Section */}
          {(webinarFilter === 'All' || webinarFilter === 'Upcoming') && (
            <section aria-labelledby="upcoming-webinars-heading">
              <FadeInSection className="mb-6">
                <p className="text-xs font-semibold text-teal-800 mb-1">Live Schedule</p>
                <h2
                  id="upcoming-webinars-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight"
                >
                  Upcoming Webinars
                </h2>
              </FadeInSection>
              <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                {upcomingWebinars.map(renderWebinarCard)}
              </StaggerContainer>
            </section>
          )}
        </div>

        {/* Widescreen Theater Video Player Modal */}
        {activeVideoWebinar && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="webinar-player-title"
            onClick={() => setActiveVideoWebinar(null)}
          >
            <div
              className="w-full max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-slate-200">
                <div>
                  <div className="text-xs font-semibold text-teal-800 mb-0.5">
                    {activeVideoWebinar.topicFocus}
                  </div>
                  <h3
                    id="webinar-player-title"
                    className="font-display text-lg sm:text-xl font-bold text-slate-950"
                  >
                    {activeVideoWebinar.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideoWebinar(null)}
                  aria-label="Close video player"
                  className="w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-slate-950 aspect-video w-full">
                {activeVideoWebinar.videoUrl && !videoErrors[activeVideoWebinar.id] ? (
                  <video
                    src={activeVideoWebinar.videoUrl}
                    poster={activeVideoWebinar.posterUrl}
                    controls
                    autoPlay
                    playsInline
                    controlsList="nodownload"
                    onError={() => markVideoError(activeVideoWebinar.id)}
                    className="w-full h-full"
                  >
                    Your browser does not support HTML5 video playback.
                  </video>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white">
                    <p className="text-sm text-slate-300 mb-3">
                      Video playback could not be loaded inside this frame.
                    </p>
                    <a
                      href={activeVideoWebinar.videoUrl || 'https://apnconsultinginc.com/webinars/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg"
                    >
                      <span>Open Video in New Tab</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>

              <div className="p-6 overflow-y-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50">
                <p className="text-sm text-slate-600 max-w-2xl">{activeVideoWebinar.summary}</p>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeVideoWebinar.title;
                    setActiveVideoWebinar(null);
                    onOpenConsultation(`Webinar Follow-Up: ${title}`);
                  }}
                  className="px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0"
                >
                  Speak with an Architect
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ---------------- BLOG CMS ADMIN PANEL (ADMIN ONLY) ---------------- */
  if (route === 'admin-blogs') {
    return (
      <AdminAuthGate
        authReady={authReady}
        user={adminUser}
        isAdmin={isAdmin}
        authError={authError}
        onSignInWithGoogle={onSignInWithGoogle}
        onSignOut={onSignOut}
        onNavigate={onNavigate}
      >
        <BlogAdminPanel
          articles={allBlogArticles}
          adminEmail={adminUser?.email}
          onSaveArticle={onSaveBlogArticle}
          onDeleteArticle={onDeleteBlogArticle}
          onUpdateStatus={onUpdateBlogStatus}
          onPreviewArticle={onPreviewBlogArticle}
          onResetDefaults={onResetBlogDefaults}
          onSignOut={onSignOut}
          onNavigate={onNavigate}
        />
      </AdminAuthGate>
    );
  }

  /* ---------------- BLOG HUB PAGE ---------------- */
  if (route === 'resources-blog') {
    const categories = ['All', ...Array.from(new Set(publicBlogArticles.map((b) => b.category)))];
    const posts =
      blogFilter === 'All'
        ? publicBlogArticles
        : publicBlogArticles.filter((b) => b.category === blogFilter);

    return (
      <div className="bg-white">
        <div className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: ENTERPRISE_EASE }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
              <span>Back to Home</span>
            </button>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-sm font-semibold text-teal-300 mb-2">
                  Insights &amp; Thought Leadership
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
                  APN Consulting Blog
                </h1>
                <p className="text-base sm:text-lg text-slate-300 max-w-2xl">
                  Practical perspectives from our ServiceNow architects, compliance advisors, and
                  enterprise recruiting leaders across ITOM, ITSM, Insurance CSM, Healthcare GRC,
                  and AI talent trends.
                </p>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                onClick={() => onNavigate('admin-blogs')}
                className={`group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto ${
                  isAdmin
                    ? 'text-white bg-teal-600 hover:bg-teal-500'
                    : 'text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700'
                }`}
              >
                <span>{isAdmin ? 'Manage Blogs (CMS Admin)' : 'Blog CMS Sign-In'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setBlogFilter(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  blogFilter === cat
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {posts.map((post) => (
              <StaggerItem key={post.id} className="flex">
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                  className="group w-full border border-slate-200 rounded-2xl overflow-hidden bg-white flex flex-col justify-between hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                >
                  <div>
                    <div className="aspect-[16/10] w-full bg-slate-900 border-b border-slate-100 overflow-hidden">
                      {post.image ? (
                        <SafeImage
                          src={post.image}
                          alt={post.imageAlt || post.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          fallbackTitle={post.category}
                          fallbackSubtitle={post.title}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-slate-900 to-teal-950 p-6 flex flex-col justify-end text-white">
                          <span className="text-xs font-medium text-teal-300 mb-1">
                            {post.category}
                          </span>
                          <span className="font-display font-bold text-base line-clamp-2">
                            {post.title}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="text-xs text-slate-500 mb-2.5">
                        <span className="font-medium text-teal-800">{post.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{post.date}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{post.readTime}</span>
                      </div>
                      <h2 className="font-display text-lg font-bold text-slate-950 mb-2.5 leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectArticle(post)}
                          className="text-left group-hover:text-teal-900 hover:text-teal-800 transition-colors"
                        >
                          {post.title}
                        </button>
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500 truncate">{post.author}</span>
                    <button
                      type="button"
                      onClick={() => onSelectArticle(post)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-teal-800 hover:text-teal-950 whitespace-nowrap shrink-0"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                    </button>
                  </div>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    );
  }

  /* ---------------- PRICING PAGE ---------------- */
  if (route === 'pricing') {
    return (
      <div className="bg-white">
        <div className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: ENTERPRISE_EASE }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
              <span>Back to Home</span>
            </button>
            <p className="text-sm font-semibold text-teal-300 mb-2">
              Managed Services &amp; Advisory Retainers
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              Enterprise Engagement Pricing
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl">
              Predictable monthly ServiceNow administration, architecture, automated QA
              governance, and flexible engineering capacity tailored to your roadmap.
            </p>
          </motion.div>
        </div>

        <PricingTiersSection onSelectPricing={onSelectPricing} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <FadeInSection className="p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-950 mb-1.5">
                Need a Custom Multi-Instance, GCC, or Country Enablement SOW?
              </h2>
              <p className="text-sm text-slate-600 max-w-2xl">
                Our solution architects structure custom dedicated pods, hybrid onshore/offshore
                ServiceNow teams, and India GCC workforce scaling agreements.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
              onClick={() => onOpenConsultation('Custom Enterprise Pricing & SOW')}
              className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.button>
          </FadeInSection>
        </div>
      </div>
    );
  }

  /* ---------------- CONTACT PAGE ---------------- */
  return (
    <div className="bg-white">
      <div className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: ENTERPRISE_EASE }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Contact APN Consulting
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl">
            Reach our Monmouth Junction Corporate Headquarters or regional delivery hubs across
            Canada, the United Kingdom, and India.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 items-stretch">
          <StaggerItem className="flex">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
              className="w-full p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-md hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
            >
              <Building2 className="w-5 h-5 text-teal-700 mb-3" />
              <h2 className="font-display font-bold text-slate-950 mb-2">
                {COMPANY_CONTACT.headquarters.title}
              </h2>
              <div className="text-sm text-slate-600 space-y-0.5 mb-3">
                {COMPANY_CONTACT.headquarters.lines.map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </div>
              <div className="text-xs font-mono text-teal-800">{COMPANY_CONTACT.phone}</div>
            </motion.div>
          </StaggerItem>

          {GLOBAL_OFFICES.map((office) => (
            <StaggerItem key={office.region} className="flex">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                className="w-full p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-700/40 hover:shadow-md hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
              >
                <Globe className="w-5 h-5 text-teal-700 mb-3" />
                <h2 className="font-display font-bold text-slate-950 mb-2">{office.title}</h2>
                <div className="text-sm text-slate-600 space-y-0.5">
                  {office.lines.map((l) => (
                    <div key={l}>{l}</div>
                  ))}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <LetsConnectSection onOpenPrivacy={onOpenPrivacy} />
    </div>
  );
};
