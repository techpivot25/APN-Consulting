import React, { useEffect, useRef, useState } from 'react';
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
import { motion, useScroll, useTransform } from 'motion/react';
import { COMPANY_CONTACT, CORE_HIGHLIGHTS, HERO_SLIDES } from '../data/apnData';
import { PageRoute } from '../types/apn';
import { ENTERPRISE_EASE, StaggerContainer, StaggerItem } from './MotionPrimitives';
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

const heroContentVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: ENTERPRISE_EASE,
    },
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start start', 'end start'],
  });

  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const gridParallaxY = useTransform(scrollYProgress, [0, 1], ['0px', '32px']);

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
      <div
        ref={bannerRef}
        className="relative overflow-hidden bg-slate-950 min-h-[540px] lg:min-h-[600px] flex items-center"
      >
        <motion.div
          style={{ y: bgParallaxY }}
          className="absolute inset-0 -top-[6%] -bottom-[6%] will-change-transform"
        >
          <SafeImage
            src={currentSlide.image}
            alt={currentSlide.imageAlt}
            className="w-full h-full object-cover transition-opacity duration-500"
            fallbackTitle="APN Consulting, Inc."
            fallbackSubtitle={currentSlide.kicker}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/45" />
        </motion.div>

        {/* Subtle Geometric Grid Overlay with Ambient Parallax */}
        <motion.div
          aria-hidden="true"
          style={{
            y: gridParallaxY,
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
          className="pointer-events-none absolute inset-0 opacity-70"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl">
            <motion.div
              key={currentSlide.id}
              variants={heroContentVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.p
                variants={heroItemVariants}
                className="text-sm font-semibold text-teal-300 tracking-wide mb-4"
              >
                {currentSlide.kicker}
              </motion.p>

              <motion.h1
                variants={heroItemVariants}
                className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.08] tracking-tight mb-6"
              >
                {currentSlide.headline}
              </motion.h1>

              <motion.p
                variants={heroItemVariants}
                className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-8"
              >
                {currentSlide.subheadline}
              </motion.p>

              <motion.div
                variants={heroItemVariants}
                className="flex flex-wrap items-center gap-4 mb-10"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                  onClick={() => onOpenConsultation(currentSlide.kicker)}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:ring-teal-400 shadow-sm hover:shadow-md"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                  onClick={() => onNavigate(currentSlide.secondaryRoute)}
                  className="group inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/35 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{currentSlide.secondaryLabel}</span>
                  <ArrowRight className="w-4 h-4 opacity-80 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>
              </motion.div>
            </motion.div>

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
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? 'w-7 bg-teal-400'
                          : 'w-2 bg-white/35 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5 ml-2">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="w-9 h-9 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="w-9 h-9 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Core Capability Highlight Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_HIGHLIGHTS.map((item) => {
            const Icon = highlightIcons[item.iconName];
            return (
              <StaggerItem key={item.id} className="flex">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                  className="group w-full p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between transition-[box-shadow,border-color,background-color] duration-300 hover:bg-white hover:border-teal-700/50 hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs font-medium text-slate-400 tabular-nums group-hover:text-teal-700 transition-colors">
                        {item.index}
                      </span>
                      <div className="w-9 h-9 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center transition-colors duration-200 group-hover:bg-teal-50 group-hover:border-teal-200">
                        <Icon
                          className="w-5 h-5 text-teal-700 transition-transform duration-200 group-hover:scale-110"
                          strokeWidth={1.75}
                        />
                      </div>
                    </div>
                    <h2 className="font-display text-lg font-bold text-slate-950 mb-2">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/80 text-xs font-mono font-medium text-teal-800 tabular-nums">
                    {item.metric}
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};
