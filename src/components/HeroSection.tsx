import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Cpu,
  Mail,
  Phone,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_CONTACT, CORE_HIGHLIGHTS, HERO_SLIDES } from '../data/apnData';
import { PageRoute } from '../types/apn';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigate: (route: PageRoute) => void;
  onOpenConsultation: (topic?: string) => void;
}

const highlightIcons = {
  server: Server,
  cloud: Cloud,
  shield: ShieldCheck,
  cpu: Cpu,
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Hero showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-white border-b border-slate-200"
    >
      {/* Main Hero Banner */}
      <div className="relative overflow-hidden bg-slate-950 min-h-[540px] lg:min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <SafeImage
            src={currentSlide.image}
            alt={currentSlide.imageAlt}
            className="w-full h-full object-cover transition-opacity duration-500"
            fallbackTitle="APN Consulting, Inc."
            fallbackSubtitle={currentSlide.kicker}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-teal-300 tracking-wide mb-4">
              {currentSlide.kicker}
            </p>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.08] tracking-tight mb-6">
              {currentSlide.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-8">
              {currentSlide.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                type="button"
                onClick={() => onOpenConsultation(currentSlide.kicker)}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:ring-teal-400"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate(currentSlide.secondaryRoute)}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{currentSlide.secondaryLabel}</span>
              </button>
            </div>

            {/* Direct Contact Strip + Slide Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/15">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
                <a
                  href={COMPANY_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal-400" />
                  <span className="font-mono tabular-nums">{COMPANY_CONTACT.phone}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-teal-400" />
                  <span>{COMPANY_CONTACT.email}</span>
                </a>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero slides">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Slide ${idx + 1}: ${slide.kicker}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeIndex
                          ? 'w-7 bg-teal-400'
                          : 'w-2 bg-white/35 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5 ml-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="w-9 h-9 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="w-9 h-9 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Core Capability Highlight Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_HIGHLIGHTS.map((item) => {
            const Icon = highlightIcons[item.iconName];
            return (
              <div
                key={item.id}
                className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between transition-colors hover:border-teal-700/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                      {item.index}
                    </span>
                    <Icon className="w-5 h-5 text-teal-700" strokeWidth={1.75} />
                  </div>
                  <h2 className="font-display text-lg font-bold text-slate-950 mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/80 text-xs font-mono font-medium text-teal-800 tabular-nums">
                  {item.metric}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
