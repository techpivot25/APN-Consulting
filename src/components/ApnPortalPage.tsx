import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Download,
  UserCheck,
} from 'lucide-react';
import { WEBINARS } from '../data/apnData';
import { PageRoute, WebinarRegistration } from '../types/apn';

interface ApnPortalPageProps {
  selectedWebinarId: string;
  onSelectWebinarId: (id: string) => void;
  registrations: WebinarRegistration[];
  onRegister: (registration: WebinarRegistration) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenPrivacy: () => void;
}

const WEBINAR_SCHEDULE_UTC: Record<string, { start: string; end: string }> = {
  'web-upcoming-1': { start: '20261218T180000Z', end: '20261218T184500Z' },
  'web-upcoming-2': { start: '20270114T160000Z', end: '20270114T170000Z' },
};

const downloadCalendarInvite = (reg: WebinarRegistration) => {
  const webinar = WEBINARS.find((w) => w.id === reg.webinarId);
  const title = webinar?.title || reg.webinarTitle;
  const desc = webinar?.summary || 'APN Consulting Live Webinar Session';
  const schedule = WEBINAR_SCHEDULE_UTC[reg.webinarId] || {
    start: '20261218T180000Z',
    end: '20261218T184500Z',
  };

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//APN Consulting Inc//APN Webinar Portal//EN',
    'BEGIN:VEVENT',
    `UID:${reg.confirmationId}@apnconsultinginc.com`,
    'DTSTAMP:20261202T120000Z',
    `DTSTART:${schedule.start}`,
    `DTEND:${schedule.end}`,
    `SUMMARY:APN Webinar: ${title}`,
    `DESCRIPTION:${desc} (Confirmation: ${reg.confirmationId})`,
    'LOCATION:APN Consulting Online Portal',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${reg.confirmationId.toLowerCase()}-webinar.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const ApnPortalPage: React.FC<ApnPortalPageProps> = ({
  selectedWebinarId,
  onSelectWebinarId,
  registrations,
  onRegister,
  onNavigate,
  onOpenPrivacy,
}) => {
  const upcomingWebinars = WEBINARS.filter((w) => w.status === 'Upcoming');
  const activeWebinar =
    upcomingWebinars.find((w) => w.id === selectedWebinarId) || upcomingWebinars[0];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [phone, setPhone] = useState('');
  const [attendanceMode, setAttendanceMode] = useState<'Live Individual' | 'Team Group Watch'>(
    'Live Individual'
  );
  const [questions, setQuestions] = useState('');
  const [smsReminder, setSmsReminder] = useState(false);
  const [formError, setFormError] = useState('');
  const [latestConfirmation, setLatestConfirmation] = useState<WebinarRegistration | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!activeWebinar) {
      setFormError('Please select an upcoming webinar session.');
      return;
    }
    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid business email address.');
      return;
    }
    if (!company.trim()) {
      setFormError('Please enter your company or organization name.');
      return;
    }
    if (!role.trim()) {
      setFormError('Please enter your job title or role.');
      return;
    }
    if (smsReminder && phone.replace(/\D/g, '').length < 10) {
      setFormError('Please provide a valid 10-digit phone number for SMS reminders.');
      return;
    }

    const confirmationId = `APN-WEB-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRegistration: WebinarRegistration = {
      confirmationId,
      webinarId: activeWebinar.id,
      webinarTitle: activeWebinar.title,
      webinarDate: activeWebinar.date,
      fullName: fullName.trim(),
      email: email.trim(),
      company: company.trim(),
      role: role.trim(),
      phone: phone.trim(),
      attendanceMode,
      questions: questions.trim(),
      smsReminder,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    onRegister(newRegistration);
    setLatestConfirmation(newRegistration);
  };

  const resetForAnother = () => {
    setLatestConfirmation(null);
    setQuestions('');
    setFormError('');
  };

  return (
    <div className="bg-white">
      {/* Portal Hero Header */}
      <div className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6 mb-6">
            <button
              type="button"
              onClick={() => onNavigate('resources-webinars')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Webinars</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-sm font-medium text-slate-400 hover:text-white"
            >
              Home
            </button>
          </div>

          <p className="text-sm font-semibold text-teal-300 mb-2">
            Live Session Registration &amp; Attendee Hub
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            APN Webinar Portal
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl">
            Reserve your seat for upcoming live ServiceNow, ITOM, GRC, and AI briefings, submit
            advance architecture questions for our speakers, and download your calendar pass.
          </p>
        </div>
      </div>

      {/* Portal Main Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Session Selector & Registered Passes */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-950 mb-4">
                1. Select Upcoming Webinar
              </h2>
              <div className="space-y-4">
                {upcomingWebinars.map((webinar) => {
                  const isSelected = activeWebinar?.id === webinar.id;
                  const alreadyRegistered = registrations.find(
                    (r) => r.webinarId === webinar.id
                  );

                  return (
                    <button
                      key={webinar.id}
                      type="button"
                      onClick={() => {
                        onSelectWebinarId(webinar.id);
                        setLatestConfirmation(null);
                      }}
                      className={`w-full text-left p-5 rounded-2xl border transition-colors ${
                        isSelected
                          ? 'bg-teal-50/70 border-teal-700'
                          : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs mb-2">
                        <span className="font-semibold text-teal-800">{webinar.topicFocus}</span>
                        {alreadyRegistered && (
                          <span className="inline-flex items-center gap-1 font-semibold text-teal-800">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Registered</span>
                          </span>
                        )}
                      </div>
                      <div className="font-display text-base font-bold text-slate-950 mb-2">
                        {webinar.title}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-600 mb-2">
                        <Calendar className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                        <span>
                          {webinar.date} · {webinar.duration}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500">
                        Speakers: <span className="text-slate-700">{webinar.speakers}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Registered Passes Summary */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-slate-950 font-display font-bold text-lg mb-2">
                <UserCheck className="w-5 h-5 text-teal-700" />
                <span>My Registered Sessions ({registrations.length})</span>
              </div>
              {registrations.length === 0 ? (
                <p className="text-sm text-slate-600">
                  No active registrations yet. Complete the registration form to reserve your
                  live webinar seat.
                </p>
              ) : (
                <div className="space-y-3 mt-4">
                  {registrations.map((reg) => (
                    <div
                      key={reg.confirmationId}
                      className="p-4 rounded-xl bg-white border border-slate-200 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-semibold text-teal-800 tabular-nums">
                          {reg.confirmationId}
                        </span>
                        <span className="text-slate-500">{reg.submittedAt}</span>
                      </div>
                      <div className="text-sm font-bold text-slate-950 leading-snug">
                        {reg.webinarTitle}
                      </div>
                      <div className="text-xs text-slate-600">
                        {reg.webinarDate} · Attendee: {reg.fullName}
                      </div>
                      <button
                        type="button"
                        onClick={() => downloadCalendarInvite(reg)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:text-teal-950 pt-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Calendar Invite (.ics)</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Registration Form / Confirmation Pass */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            {latestConfirmation ? (
              <div className="py-6 space-y-6">
                <div className="flex items-start gap-4 pb-6 border-b border-slate-200">
                  <CheckCircle2 className="w-10 h-10 text-teal-700 shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold text-teal-800 mb-1">
                      Registration Confirmed
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                      You&apos;re Registered for the Live Briefing
                    </h2>
                    <p className="text-sm text-slate-600 mt-2">
                      A calendar invitation and session join details have been prepared for{' '}
                      <strong className="text-slate-900">{latestConfirmation.email}</strong>.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Confirmation ID</span>
                    <span className="font-mono font-bold text-teal-800 tabular-nums">
                      {latestConfirmation.confirmationId}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Webinar Session</span>
                    <span className="font-semibold text-slate-950 text-right">
                      {latestConfirmation.webinarTitle}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Schedule</span>
                    <span className="text-slate-900 text-right">
                      {latestConfirmation.webinarDate}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Attendee</span>
                    <span className="text-slate-900 text-right">
                      {latestConfirmation.fullName} ({latestConfirmation.role},{' '}
                      {latestConfirmation.company})
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Attendance Format</span>
                    <span className="text-slate-900">{latestConfirmation.attendanceMode}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => downloadCalendarInvite(latestConfirmation)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Calendar Invite (.ics)</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetForAnother}
                    className="px-5 py-3 text-sm font-semibold text-slate-900 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    Register Another Attendee
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="pb-4 border-b border-slate-200">
                  <h2 className="font-display text-2xl font-bold text-slate-950">
                    2. Attendee Registration Form
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Complete your details below to reserve your seat and receive live access
                    credentials.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="portal-webinar-select"
                    className="block text-sm font-medium text-slate-900 mb-1.5"
                  >
                    Selected Webinar Session *
                  </label>
                  <select
                    id="portal-webinar-select"
                    value={activeWebinar?.id || ''}
                    onChange={(e) => onSelectWebinarId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-slate-50 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                  >
                    {upcomingWebinars.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.title} ({w.date})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="portal-fullname"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="portal-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Patel"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="portal-email"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Business Email *
                    </label>
                    <input
                      id="portal-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@enterprise.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="portal-company"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Company / Organization *
                    </label>
                    <input
                      id="portal-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Meridian Health Systems"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="portal-role"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Job Title / Role *
                    </label>
                    <input
                      id="portal-role"
                      type="text"
                      required
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="IT Operations Director"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="portal-phone"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="portal-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (609) 555-0192"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="portal-mode"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Attendance Format
                    </label>
                    <select
                      id="portal-mode"
                      value={attendanceMode}
                      onChange={(e) =>
                        setAttendanceMode(
                          e.target.value as 'Live Individual' | 'Team Group Watch'
                        )
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                    >
                      <option value="Live Individual">Live Individual Seat</option>
                      <option value="Team Group Watch">Team / Conference Room Watch</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="portal-questions"
                    className="block text-sm font-medium text-slate-900 mb-1.5"
                  >
                    Questions or Topics for Speakers (Optional)
                  </label>
                  <textarea
                    id="portal-questions"
                    rows={3}
                    value={questions}
                    onChange={(e) => setQuestions(e.target.value)}
                    placeholder="Share specific CMDB, ServiceNow ATF, or upgrade questions you would like covered during Q&A..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                  />
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={smsReminder}
                      onChange={(e) => setSmsReminder(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700"
                    />
                    <span className="text-xs text-slate-600 leading-relaxed">
                      Send me an SMS reminder 30 minutes prior to the live webinar start time.
                      Message and data rates may apply. Reply STOP to opt out. View our{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="font-semibold text-teal-800 underline underline-offset-2"
                      >
                        Privacy Policy
                      </button>
                      .
                    </span>
                  </label>
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {formError}
                  </p>
                )}

                {activeWebinar && (
                  <div className="pt-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                      <Check className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>
                        Includes live Q&amp;A access, slide deck summary, and session replay link.
                      </span>
                    </div>
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                    >
                      <span>Complete Registration</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
