import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  FileText,
  Landmark,
  ShieldCheck,
  X,
} from 'lucide-react';
import { COMPANY_CONTACT } from '../data/apnData';
import { BlogArticle, PricingTier, ProjectCase } from '../types/apn';

type PaymentMethodId = 'card' | 'ach' | 'invoice' | 'wire';
type BillingCycle = 'monthly' | 'annual';

const SERVICE_OPTIONS = [
  'ServiceNow (Consulting, Implementation & Managed Services)',
  'IT Staffing Services',
  'Global Capability Center (GCC)',
  'Country Enablement & Global Delivery',
  'Managed Services & Optimization',
] as const;

const PAYMENT_METHODS: {
  id: PaymentMethodId;
  label: string;
  subtitle: string;
  icon: 'card' | 'ach' | 'invoice' | 'wire';
}[] = [
  {
    id: 'card',
    label: 'Corporate Card',
    subtitle: 'Secure tokenized link · Instant activation',
    icon: 'card',
  },
  {
    id: 'ach',
    label: 'ACH Bank Transfer',
    subtitle: 'US checking / treasury debit · Zero fee',
    icon: 'ach',
  },
  {
    id: 'invoice',
    label: 'Invoice / Net-30 PO',
    subtitle: 'Enterprise Purchase Order billing',
    icon: 'invoice',
  },
  {
    id: 'wire',
    label: 'Wire Transfer',
    subtitle: 'Domestic & international SWIFT settlement',
    icon: 'wire',
  },
];

function getDefaultServicesForTier(tier?: PricingTier | null): string[] {
  if (!tier) return [];
  if (tier.id === 'silver') {
    return [
      'ServiceNow (Consulting, Implementation & Managed Services)',
      'Managed Services & Optimization',
    ];
  }
  if (tier.id === 'gold') {
    return [
      'ServiceNow (Consulting, Implementation & Managed Services)',
      'Managed Services & Optimization',
    ];
  }
  return [
    'ServiceNow (Consulting, Implementation & Managed Services)',
    'IT Staffing Services',
    'Global Capability Center (GCC)',
    'Country Enablement & Global Delivery',
    'Managed Services & Optimization',
  ];
}

function parseMonthlyPrice(priceStr: string): number {
  const num = Number(priceStr.replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) && num > 0 ? num : 0;
}

/* ---------------- CONSULTATION / BUY NOW MODAL ---------------- */
interface ConsultationModalProps {
  isOpen: boolean;
  initialTopic?: string;
  selectedTier?: PricingTier | null;
  onClose: () => void;
  onOpenPrivacy: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  initialTopic,
  selectedTier,
  onClose,
  onOpenPrivacy,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState(initialTopic || 'Free Consultation');
  const [notes, setNotes] = useState('');
  const [smsConsent, setSmsConsent] = useState(false);

  // Buy Now: Services + Payment Method state
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('card');
  const [cardholderName, setCardholderName] = useState('');
  const [cardBrand, setCardBrand] = useState('Visa');
  const [billingZip, setBillingZip] = useState('');
  const [bankName, setBankName] = useState('');
  const [poNumber, setPoNumber] = useState('');
  const [apEmail, setApEmail] = useState('');
  const [orderRefId, setOrderRefId] = useState('');

  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (selectedTier) {
      setTopic(`${selectedTier.name} Plan (${selectedTier.price}/mo)`);
      setSelectedServices(getDefaultServicesForTier(selectedTier));
      setBillingCycle('monthly');
      setPaymentMethod('card');
    } else if (initialTopic) {
      setTopic(initialTopic);
      setSelectedServices([]);
    }
    setDone(false);
    setError('');
  }, [initialTopic, selectedTier, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen, onClose]);

  const billingAmountDisplay = useMemo(() => {
    if (!selectedTier) return '';
    const base = parseMonthlyPrice(selectedTier.price);
    if (billingCycle === 'annual') {
      const discountedMonthly = Math.round(base * 0.9);
      return `$${discountedMonthly.toLocaleString()}/mo ($${(discountedMonthly * 12).toLocaleString()}/yr)`;
    }
    return `${selectedTier.price}/mo`;
  }, [selectedTier, billingCycle]);

  if (!isOpen) return null;

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email.');
      return;
    }

    if (selectedTier) {
      if (selectedServices.length === 0) {
        setError('Please select at least one service to include in this engagement.');
        return;
      }
      if (!company.trim()) {
        setError('Please enter your company or organization name for billing.');
        return;
      }
      if (paymentMethod === 'card' && !cardholderName.trim()) {
        setError('Please enter the authorized cardholder name.');
        return;
      }
      if (paymentMethod === 'ach' && !bankName.trim()) {
        setError('Please enter your issuing bank or treasury institution name.');
        return;
      }
      if (
        (paymentMethod === 'invoice' || paymentMethod === 'wire') &&
        apEmail.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(apEmail.trim())
      ) {
        setError('Please provide a valid Accounts Payable email address.');
        return;
      }
      const suffix = String(Date.now()).slice(-6);
      setOrderRefId(`APN-${selectedTier.id.toUpperCase()}-${suffix}`);
    }

    setDone(true);
  };

  const selectedPaymentLabel =
    PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.label || 'Corporate Card';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-consultation-title"
      onClick={onClose}
    >
      <div
        className={`w-full ${
          selectedTier ? 'max-w-2xl' : 'max-w-lg'
        } bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-teal-800 mb-1">
              {selectedTier ? 'APN Managed Services Checkout' : 'APN Consulting, Inc.'}
            </p>
            <h2 id="modal-consultation-title" className="font-display text-2xl font-bold text-slate-950">
              {selectedTier ? `${selectedTier.name} Plan Onboarding & Payment` : 'Schedule a Free Consultation'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {done ? (
          <div className="py-4">
            <div className="text-center mb-6">
              <CheckCircle2 className="w-12 h-12 text-teal-700 mx-auto mb-3" />
              <h3 className="font-display text-xl font-bold text-slate-950 mb-1.5">
                {selectedTier ? 'Retainer Order & Payment Authorization Logged' : 'Request Received'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedTier ? (
                  <>
                    Confirmation sent to <strong className="text-slate-900">{email}</strong>. Our
                    billing and onboarding team will finalize your {selectedPaymentLabel} setup
                    within one business day.
                  </>
                ) : (
                  <>
                    Our Princeton consulting team has logged your request for{' '}
                    <strong className="text-slate-900">{topic}</strong> and will reach out to{' '}
                    <span className="font-medium text-slate-900">{email}</span> within one business
                    day.
                  </>
                )}
              </p>
            </div>

            {selectedTier && (
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-sm mb-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <span className="text-slate-500">Order Reference</span>
                  <span className="font-mono font-semibold text-slate-950">{orderRefId}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Selected Plan</span>
                  <span className="font-semibold text-slate-950">
                    {selectedTier.name} ({billingAmountDisplay})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Payment Method</span>
                  <span className="font-semibold text-teal-800">{selectedPaymentLabel}</span>
                </div>
                <div className="pt-2 border-t border-slate-200">
                  <div className="text-xs font-semibold text-slate-700 mb-1.5">
                    Selected Services ({selectedServices.length})
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {selectedServices.map((srv) => (
                      <li key={srv} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="text-center">
              <p className="text-xs text-slate-500 mb-4">
                For urgent assistance, call{' '}
                <span className="font-mono text-slate-900">{COMPANY_CONTACT.phone}</span>.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {selectedTier ? (
              <div className="p-4 rounded-xl bg-slate-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-medium text-teal-300">{selectedTier.cadence}</div>
                  <div className="font-display text-lg font-bold">
                    {selectedTier.name} Retainer Plan
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="font-mono text-xl font-bold tabular-nums">
                    {billingAmountDisplay}
                  </div>
                  <div className="flex items-center gap-1.5 mt-1 sm:justify-end">
                    <button
                      type="button"
                      onClick={() => setBillingCycle('monthly')}
                      className={`px-2 py-0.5 text-[11px] font-semibold rounded ${
                        billingCycle === 'monthly'
                          ? 'bg-teal-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:text-white'
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      type="button"
                      onClick={() => setBillingCycle('annual')}
                      className={`px-2 py-0.5 text-[11px] font-semibold rounded ${
                        billingCycle === 'annual'
                          ? 'bg-teal-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:text-white'
                      }`}
                    >
                      Annual (-10%)
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Inquiry / Engagement
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
                />
              </div>
            )}

            {/* Selected Services Checklist when buying a plan */}
            {selectedTier && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-900">
                    Services Included in Your Engagement *
                  </label>
                  <span className="text-xs font-mono text-teal-800 tabular-nums">
                    {selectedServices.length} selected
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SERVICE_OPTIONS.map((service) => {
                    const checked = selectedServices.includes(service);
                    return (
                      <label
                        key={service}
                        className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                          checked
                            ? 'bg-white border-teal-700 text-slate-950 font-medium'
                            : 'bg-white/60 border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleService(service)}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700 shrink-0"
                        />
                        <span>{service}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Business Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@enterprise.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Company / Organization {selectedTier ? '*' : ''}
              </label>
              <input
                type="text"
                required={Boolean(selectedTier)}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Enterprise Corp"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            {/* Enterprise Payment Method Selector (Buy Now only) */}
            {selectedTier && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">Select Payment Method *</span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-800">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Enterprise Billing</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PAYMENT_METHODS.map((pm) => {
                    const active = paymentMethod === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`text-left p-3 rounded-lg border transition-colors flex items-start gap-2.5 ${
                          active
                            ? 'bg-white border-teal-700 ring-1 ring-teal-700'
                            : 'bg-white/70 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`mt-0.5 shrink-0 ${
                            active ? 'text-teal-700' : 'text-slate-400'
                          }`}
                        >
                          {pm.icon === 'card' && <CreditCard className="w-4 h-4" />}
                          {pm.icon === 'ach' && <Landmark className="w-4 h-4" />}
                          {pm.icon === 'invoice' && <FileText className="w-4 h-4" />}
                          {pm.icon === 'wire' && <Building2 className="w-4 h-4" />}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-slate-950">{pm.label}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">{pm.subtitle}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === 'card' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Authorized Cardholder Name *
                      </label>
                      <input
                        type="text"
                        value={cardholderName}
                        onChange={(e) => setCardholderName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Card Network
                      </label>
                      <select
                        value={cardBrand}
                        onChange={(e) => setCardBrand(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                      >
                        <option value="Visa">Visa Corporate</option>
                        <option value="Mastercard">Mastercard</option>
                        <option value="Amex">American Express</option>
                      </select>
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Billing Postal / ZIP Code
                      </label>
                      <input
                        type="text"
                        value={billingZip}
                        onChange={(e) => setBillingZip(e.target.value)}
                        placeholder="08852"
                        className="w-full sm:w-44 px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                      />
                      <p className="text-[11px] text-slate-500 mt-1.5">
                        A PCI-compliant hosted payment link will be sent to {email || 'your business email'} to complete card authorization—no full card numbers are collected in this form.
                      </p>
                    </div>
                  </div>
                )}

                {paymentMethod === 'ach' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Issuing Bank / Institution *
                      </label>
                      <input
                        type="text"
                        value={bankName}
                        onChange={(e) => setBankName(e.target.value)}
                        placeholder="JPMorgan Chase / Bank of America"
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Treasury / AP Email
                      </label>
                      <input
                        type="email"
                        value={apEmail}
                        onChange={(e) => setApEmail(e.target.value)}
                        placeholder="ap@enterprise.com"
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                      />
                    </div>
                  </div>
                )}

                {(paymentMethod === 'invoice' || paymentMethod === 'wire') && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Purchase Order (PO) Number
                      </label>
                      <input
                        type="text"
                        value={poNumber}
                        onChange={(e) => setPoNumber(e.target.value)}
                        placeholder="PO-2026-0412 (optional)"
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Accounts Payable Email
                      </label>
                      <input
                        type="email"
                        value={apEmail}
                        onChange={(e) => setApEmail(e.target.value)}
                        placeholder="ap@enterprise.com"
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Goals &amp; Timeline
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your ServiceNow modules, staffing needs, or target go-live date..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={smsConsent}
                onChange={(e) => setSmsConsent(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-teal-700 focus:ring-teal-700"
              />
              <span>
                Opt in to SMS scheduling reminders under our{' '}
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="font-semibold text-teal-800 underline"
                >
                  Privacy Policy
                </button>
                .
              </span>
            </label>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <span>
                {selectedTier
                  ? `Confirm ${selectedTier.name} Engagement (${selectedPaymentLabel})`
                  : 'Submit Request'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

/* ---------------- PROJECT CASE STUDY MODAL ---------------- */
export const ProjectModal: React.FC<{
  project: ProjectCase | null;
  onClose: () => void;
  onOpenConsultation: (topic?: string) => void;
}> = ({ project, onClose, onOpenConsultation }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="text-xs font-medium text-teal-800">
            {project.category} <span aria-hidden="true">·</span> {project.clientSector}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h2 className="font-display text-2xl font-bold text-slate-950 mb-3">{project.title}</h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
          {project.summary}
        </p>

        <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-sm font-semibold text-teal-900 mb-6">
          Verified Outcome: {project.outcome}
        </div>

        <h3 className="font-display text-sm font-bold text-slate-950 mb-3">
          Architecture &amp; Delivery Highlights
        </h3>
        <ul className="space-y-2.5 mb-8">
          {project.architectureNotes.map((note) => (
            <li key={note} className="flex items-start gap-2.5 text-sm text-slate-700">
              <Check className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
              <span>{note}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => {
            const title = project.title;
            onClose();
            onOpenConsultation(`Similar Project: ${title}`);
          }}
          className="w-full py-3 px-5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
        >
          Discuss a Similar Initiative
        </button>
      </div>
    </div>
  );
};

/* ---------------- BLOG ARTICLE READER MODAL ---------------- */
export const ArticleModal: React.FC<{
  article: BlogArticle | null;
  onClose: () => void;
  onOpenConsultation: (topic?: string) => void;
}> = ({ article, onClose, onOpenConsultation }) => {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-10 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="text-xs text-slate-500">
            <span className="font-semibold text-teal-800">{article.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.date}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 leading-tight mb-3">
          {article.title}
        </h2>
        <p className="text-xs text-slate-500 pb-6 border-b border-slate-200 mb-6">
          By <strong className="text-slate-800">{article.author}</strong> — {article.authorRole}
        </p>

        <div className="space-y-6">
          {article.introParagraphs.map((para, idx) => (
            <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {para}
            </p>
          ))}
          {article.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2.5">
              <h3 className="font-display text-lg font-bold text-slate-950">
                {sec.heading}
              </h3>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-1.5 pt-1">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {article.sourceUrl ? (
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-teal-800 hover:underline"
            >
              Original Source on apnconsultinginc.com →
            </a>
          ) : (
            <span className="text-sm text-slate-600">
              Want to apply these practices in your environment?
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              const title = article.category;
              onClose();
              onOpenConsultation(`Advisory: ${title}`);
            }}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg whitespace-nowrap shrink-0"
          >
            Speak with an Architect
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---------------- PRIVACY POLICY MODAL ---------------- */
export const PrivacyModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Privacy Policy &amp; SMS Terms
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
          <p>
            APN Consulting, Inc. (&ldquo;APN&rdquo;), headquartered at Princeton Park Corporate
            Center, 1100 Cornwall Road, Suite 219, Monmouth Junction, NJ 08852, respects your
            privacy and handles personal contact and candidate information strictly for requested
            consulting, staffing, and support communications.
          </p>
          <p>
            <strong className="text-slate-900">SMS Opt-In &amp; Messaging Consent:</strong> Mobile
            information and SMS opt-in consent data will not be shared with third parties or
            affiliates for marketing or promotional purposes. Message frequency varies based on
            your active consultation or interview schedule. Reply STOP to opt out or HELP for
            support.
          </p>
          <p>
            <strong className="text-slate-900">Contact Privacy Officer:</strong> For data access or
            deletion requests, contact{' '}
            <a
              href={`mailto:${COMPANY_CONTACT.email}`}
              className="text-teal-800 underline"
            >
              {COMPANY_CONTACT.email}
            </a>{' '}
            or call {COMPANY_CONTACT.phone}.
          </p>
        </div>
      </div>
    </div>
  );
};
