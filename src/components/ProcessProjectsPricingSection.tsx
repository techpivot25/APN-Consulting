import React from 'react';
import { ArrowRight, ArrowUpRight, Check, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { PRICING_TIERS, PROJECT_CASES, WORKING_PROCESS } from '../data/apnData';
import { PricingTier, ProjectCase } from '../types/apn';
import {
  ENTERPRISE_EASE,
  FadeInSection,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface ProcessProjectsPricingProps {
  onOpenConsultation: (topic?: string) => void;
  onSelectProject: (project: ProjectCase) => void;
}

export const PricingTiersSection: React.FC<{ onSelectPricing: (tier: PricingTier) => void }> = ({
  onSelectPricing,
}) => (
  <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeInSection className="max-w-2xl mb-12">
        <p className="text-sm font-semibold text-teal-800 mb-2">
          Managed Delivery &amp; Advisory Retainers
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight mb-3">
          Transparent Engagement Pricing
        </h2>
        <p className="text-base text-slate-600">
          Predictable monthly retainers for ServiceNow administration, architecture, automated
          regression QA, and rapid engineering enhancement.
        </p>
      </FadeInSection>

      <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PRICING_TIERS.map((tier) => (
          <StaggerItem key={tier.id} className="flex">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
              className={`w-full rounded-2xl p-8 flex flex-col justify-between border transition-[box-shadow,border-color] duration-300 ${
                tier.recommended
                  ? 'bg-slate-950 text-white border-slate-900 hover:border-teal-500/70 hover:shadow-xl hover:shadow-slate-950/20'
                  : 'bg-slate-50 text-slate-950 border-slate-200 hover:border-teal-700/50 hover:shadow-lg hover:shadow-slate-900/5'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3 className="font-display text-2xl font-bold">{tier.name}</h3>
                  <span
                    className={`text-xs font-medium ${
                      tier.recommended ? 'text-teal-300' : 'text-slate-500'
                    }`}
                  >
                    {tier.recommended ? 'Most Popular · ' : ''}
                    {tier.cadence}
                  </span>
                </div>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="font-mono text-4xl font-bold tabular-nums tracking-tight">
                    {tier.price}
                  </span>
                  <span
                    className={`text-sm ${
                      tier.recommended ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    / month
                  </span>
                </div>

                <p
                  className={`text-sm leading-relaxed mb-6 ${
                    tier.recommended ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {tier.summary}
                </p>

                <ul
                  className={`space-y-3 pt-6 border-t mb-8 ${
                    tier.recommended ? 'border-slate-800' : 'border-slate-200'
                  }`}
                >
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          tier.recommended ? 'text-teal-400' : 'text-teal-700'
                        }`}
                      />
                      <span className={tier.recommended ? 'text-slate-200' : 'text-slate-700'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
                onClick={() => onSelectPricing(tier)}
                className={`w-full py-3 px-5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  tier.recommended
                    ? 'bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                Buy Now
              </motion.button>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  </section>
);

export const ProcessProjectsPricingSection: React.FC<ProcessProjectsPricingProps> = ({
  onOpenConsultation,
  onSelectProject,
}) => {
  return (
    <>
      {/* 4-Step Working Process */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-semibold text-teal-800 mb-2">How We Deliver</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
                Working Process
              </h2>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
              onClick={() => onOpenConsultation('Working Process Inquiry')}
              className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto shadow-sm"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>
          </FadeInSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {WORKING_PROCESS.map((step) => (
              <StaggerItem key={step.number} className="flex">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                  className="group w-full p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between transition-[box-shadow,border-color,background-color] duration-300 hover:bg-white hover:border-teal-700/50 hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <div>
                    <div className="font-mono text-2xl font-bold text-teal-700 tabular-nums mb-4 transition-transform duration-200 origin-left group-hover:scale-105">
                      {step.number}
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-950 mb-2.5 group-hover:text-teal-900 transition-colors">
                      {step.number}. {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-500">
                    <span className="font-semibold text-slate-800">Deliverable:</span>{' '}
                    {step.deliverable}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-semibold text-teal-800 mb-2">Selected Engagements</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
                Projects &amp; Outcomes
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md">
              Select any capability showcase to inspect solution architecture, integration
              patterns, and verified operational results.
            </p>
          </FadeInSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {PROJECT_CASES.map((project) => (
              <StaggerItem key={project.id} className="flex">
                <motion.button
                  type="button"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                  onClick={() => onSelectProject(project)}
                  className="group w-full text-left bg-white border border-slate-200 rounded-2xl overflow-hidden transition-[box-shadow,border-color] duration-300 hover:border-teal-700/50 hover:shadow-lg hover:shadow-slate-900/5 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                >
                  <div className="w-full">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-900 border-b border-slate-100">
                      {project.image ? (
                        <SafeImage
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          fallbackTitle={project.title}
                          fallbackSubtitle={project.category}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 p-6 flex flex-col justify-between text-white transition-transform duration-500 ease-out group-hover:scale-105">
                          <div className="flex items-center justify-between text-xs text-teal-300 font-mono">
                            <span>{project.clientSector}</span>
                            <Layers className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                          </div>
                          <div>
                            <div className="text-xs text-slate-300 mb-1">{project.category}</div>
                            <div className="font-display text-lg font-bold">{project.title}</div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="text-xs font-medium text-slate-500 mb-2">
                        <span>{project.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{project.clientSector}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-950 group-hover:text-teal-800 transition-colors mb-2.5">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                    </div>
                  </div>

                  <div className="w-full px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-teal-800 truncate">
                      {project.outcome}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-teal-800 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </motion.button>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
};
