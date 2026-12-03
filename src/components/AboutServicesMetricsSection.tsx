import React from 'react';
import { ArrowRight, ArrowUpRight, Check, PhoneCall } from 'lucide-react';
import { motion } from 'motion/react';
import {
  COMPANY_CONTACT,
  IMPACT_METRICS,
  SERVICES_OVERVIEW,
} from '../data/apnData';
import { PageRoute } from '../types/apn';
import {
  AnimatedCounter,
  ENTERPRISE_EASE,
  FadeInSection,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface AboutServicesMetricsProps {
  onNavigate: (route: PageRoute) => void;
  onOpenConsultation: (topic?: string) => void;
}

export const AboutServicesMetricsSection: React.FC<AboutServicesMetricsProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  return (
    <>
      {/* About Us: Setting Industry Standards */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <FadeInSection className="lg:col-span-5 flex">
              <div className="group relative w-full rounded-2xl overflow-hidden border border-slate-200 min-h-[340px]">
                <SafeImage
                  src="/src/assets/images/about_princeton_office_1796224023241.jpg"
                  alt="APN Consulting Corporate Headquarters at Princeton Park Corporate Center"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackTitle="Princeton Park Corporate Center"
                  fallbackSubtitle="Monmouth Junction, NJ"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-6">
                  <p className="text-xs font-medium text-teal-300">Corporate Headquarters</p>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    Monmouth Junction, New Jersey · Serving Clients Globally
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.08} className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-semibold text-teal-800 mb-3">About APN Consulting</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight mb-5">
                Setting Industry Standards
              </h2>

              <div className="space-y-4 text-base text-slate-600 leading-relaxed max-w-2xl">
                <p>
                  Founded over two decades ago, APN Consulting, Inc. has earned its reputation by
                  delivering disciplined IT staffing excellence to Fortune 500 enterprises and
                  high-growth technology organizations.
                </p>
                <p>
                  Building on that foundation of deep technical vetting, our dedicated{' '}
                  <strong className="font-semibold text-slate-900">
                    ServiceNow Consulting &amp; Implementation practice
                  </strong>{' '}
                  partners with CIOs, CISOs, and operational leaders to architect resilient
                  enterprise workflows across ITSM, ITOM, CSM, HRSD, and Integrated Risk
                  Management.
                </p>
                <p>
                  Through{' '}
                  <a
                    href={COMPANY_CONTACT.nowEdgeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1 font-semibold text-teal-800 underline decoration-teal-700/40 underline-offset-4 hover:text-teal-950"
                  >
                    <span>NowEdge (MyNowEdge.com)</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                  , we bring pre-validated CSDM governance frameworks, automated testing suites,
                  and rapid deployment accelerators that compress time-to-value without
                  compromising upgradeability.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-8">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                  onClick={() => onNavigate('about-why')}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                  href={COMPANY_CONTACT.nowEdgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-teal-800 border border-teal-700/30 hover:bg-teal-50 hover:border-teal-700/50 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Visit MyNowEdge.com</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Services We Offer (2x2 Balanced Grid) */}
      <section className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-semibold text-teal-800 mb-2">Practice Areas</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
                Services We Offer
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md">
              Integrated ServiceNow consulting, specialized IT staffing, India GCC build-out, and
              cross-border country enablement under one accountable leadership team.
            </p>
          </FadeInSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {SERVICES_OVERVIEW.map((service) => (
              <StaggerItem key={service.id} className="flex">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                  className="group w-full bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-[box-shadow,border-color] duration-300 hover:border-teal-700/50 hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs font-medium text-slate-500 mb-4">
                      <span className="font-mono text-teal-800 tabular-nums">
                        {service.index}. {service.subtitle}
                      </span>
                      {service.featured && (
                        <span className="text-slate-500">Core Enterprise Practice</span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl font-bold text-slate-950 mb-3 group-hover:text-teal-900 transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2.5 mb-8">
                      {service.highlightPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <Check className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-100">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                      onClick={() => onNavigate(service.route)}
                      className={`group/btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm ${
                        service.featured
                          ? 'bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-600 hover:to-teal-700'
                          : 'bg-slate-900 hover:bg-slate-800'
                      }`}
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </motion.button>

                    {service.featured && (
                      <a
                        href={COMPANY_CONTACT.nowEdgeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/ext relative pb-0.5 text-sm font-semibold text-slate-700 hover:text-teal-800 inline-flex items-center gap-1 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-teal-700 hover:after:w-full after:transition-all after:duration-300"
                      >
                        <span>NowEdge Framework</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 24/7 Callout & Impact Metrics */}
      <section className="py-16 lg:py-20 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-slate-800">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-teal-300 mb-2">
                Always-On Enterprise Support
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Call Us 24/7 — Let&apos;s Talk
              </h2>
              <p className="text-base text-slate-300 mt-3 max-w-xl">
                Need immediate ServiceNow advisory, P1 operational coverage, or pre-vetted IT
                specialists? Speak directly with an APN delivery lead anytime.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-4">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                href={COMPANY_CONTACT.phoneHref}
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <PhoneCall className="w-4 h-4 text-teal-700 transition-transform duration-200 group-hover:scale-110" />
                <span className="font-mono tabular-nums">{COMPANY_CONTACT.phone}</span>
              </motion.a>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                onClick={() => onOpenConsultation("Let's Talk — 24/7 Inquiry")}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>
            </div>
          </FadeInSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12">
            {IMPACT_METRICS.map((metric) => (
              <StaggerItem key={metric.id} className="space-y-2">
                <div className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                  <AnimatedCounter target={metric.target} suffix={metric.suffix} />
                </div>
                <div className="font-display text-lg font-semibold text-teal-300">
                  {metric.label}
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{metric.context}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
};
