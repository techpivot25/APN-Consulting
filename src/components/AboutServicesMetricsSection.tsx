import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, PhoneCall } from 'lucide-react';
import {
  COMPANY_CONTACT,
  IMPACT_METRICS,
  SERVICES_OVERVIEW,
} from '../data/apnData';
import { PageRoute } from '../types/apn';
import { SafeImage } from './SafeImage';

interface AboutServicesMetricsProps {
  onNavigate: (route: PageRoute) => void;
  onOpenConsultation: (topic?: string) => void;
}

const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({
  target,
  suffix,
}) => {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 1100;
          const start = performance.now();

          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(target * eased));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {value.toLocaleString()}
      {suffix}
    </span>
  );
};

export const AboutServicesMetricsSection: React.FC<AboutServicesMetricsProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [featuredService, ...otherServices] = SERVICES_OVERVIEW;

  return (
    <>
      {/* About Us: Setting Industry Standards */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-200 min-h-[340px]">
              <SafeImage
                src="/src/assets/images/about_princeton_office_1796224023241.jpg"
                alt="APN Consulting Corporate Headquarters at Princeton Park Corporate Center"
                className="w-full h-full object-cover"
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

            <div className="lg:col-span-7 flex flex-col justify-center">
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
                    className="inline-flex items-center gap-1 font-semibold text-teal-800 underline decoration-teal-700/40 underline-offset-4 hover:text-teal-950"
                  >
                    <span>NowEdge (MyNowEdge.com)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  , we bring pre-validated CSDM governance frameworks, automated testing suites,
                  and rapid deployment accelerators that compress time-to-value without
                  compromising upgradeability.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('about-why')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={COMPANY_CONTACT.nowEdgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-teal-800 border border-teal-700/30 hover:bg-teal-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Visit MyNowEdge.com</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services We Offer (Asymmetric Editorial Grid) */}
      <section className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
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
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Featured ServiceNow Card */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-4">
                  <span className="font-mono text-teal-800 tabular-nums">
                    {featuredService.index}. {featuredService.subtitle}
                  </span>
                  <span>Core Enterprise Practice</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mb-4">
                  {featuredService.title}
                </h3>

                <p className="text-base text-slate-600 leading-relaxed mb-6">
                  {featuredService.description}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {featuredService.highlightPoints.map((point) => (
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

              <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onNavigate(featuredService.route)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{featuredService.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={COMPANY_CONTACT.nowEdgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-slate-700 hover:text-teal-800 inline-flex items-center gap-1"
                >
                  <span>NowEdge Framework</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Secondary Practice Column */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-6">
              {otherServices.map((service) => (
                <div
                  key={service.id}
                  className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-teal-700/40 transition-colors"
                >
                  <div>
                    <div className="text-xs font-medium text-slate-500 mb-2">
                      <span className="font-mono text-teal-800 tabular-nums">{service.index}.</span>{' '}
                      <span aria-hidden="true">·</span> <span>{service.subtitle}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-950 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onNavigate(service.route)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-950 transition-colors"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 24/7 Callout & Impact Metrics */}
      <section className="py-16 lg:py-20 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-slate-800">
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
              <a
                href={COMPANY_CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <PhoneCall className="w-4 h-4 text-teal-700" />
                <span className="font-mono tabular-nums">{COMPANY_CONTACT.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenConsultation("Let's Talk — 24/7 Inquiry")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.id} className="space-y-2">
                <div className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                  <AnimatedCounter target={metric.target} suffix={metric.suffix} />
                </div>
                <div className="font-display text-lg font-semibold text-teal-300">
                  {metric.label}
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
