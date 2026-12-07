import React, { useState } from 'react';
import { ArrowUpRight, Check, Clock, FileText, Mail, Plus, X } from 'lucide-react';

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WORKFLOW_OPTIONS = [
  { id: 'lead', label: 'Lead follow-up', icon: ArrowUpRight },
  { id: 'support', label: 'Support tickets', icon: Mail },
  { id: 'invoices', label: 'Invoices and finance', icon: FileText },
  { id: 'reporting', label: 'Reporting', icon: Clock },
  { id: 'scheduling', label: 'Scheduling', icon: Clock },
  { id: 'other', label: 'Something else', icon: Plus },
];

const FREQUENCY_OPTIONS = [
  'A few times a week',
  'Every day',
  'Dozens a day',
  'Hundreds a day',
];

const JUDGMENT_OPTIONS = [
  { id: 'rules', label: 'Clear rules — easy to write down as SOPs' },
  { id: 'some', label: 'Some judgment — needs context from tools' },
  { id: 'high', label: 'High judgment — nuanced or sensitive cases' },
];

export const PaywallModal: React.FC<PaywallModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedWorkflows, setSelectedWorkflows] = useState<string[]>(['lead']);
  const [frequency, setFrequency] = useState('A few times a week');
  const [judgment, setJudgment] = useState('some');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');

  if (!isOpen) return null;

  const toggleWorkflow = (id: string) => {
    setSelectedWorkflows((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((item) => item !== id) : prev) : [...prev, id],
    );
  };

  const isLowVolumeOrHighJudgment =
    frequency === 'A few times a week' || judgment === 'high';

  const progressPct = step === 1 ? '25%' : step === 2 ? '50%' : step === 3 ? '75%' : '100%';

  const handleResetAndClose = () => {
    setStep(1);
    onClose();
  };

  const handleBookCall = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(5);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="relative grid max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl md:grid-cols-12">
        <button
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 cursor-pointer rounded-full p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Dark Info Column */}
        <div className="flex flex-col justify-between bg-[#141413] p-7 text-white md:col-span-5">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#EA4B24]">
              FREE FIT CALL
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-white">
              30 minutes.
              <br />
              No slides.
            </h3>

            <ul className="mt-6 space-y-3 text-xs text-stone-300">
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EA4B24]" />
                <span>We look at one workflow together</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EA4B24]" />
                <span>You hear if an agent would pay back</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EA4B24]" />
                <span>Reply within one business day</span>
              </li>
            </ul>
          </div>

          <p className="mt-10 text-[11px] leading-relaxed text-stone-500">
            You leave with a shortlist of what’s worth automating, whether you hire us or not.
          </p>
        </div>

        {/* Right Interactive Quiz / Booking Column */}
        <div className="flex flex-col justify-between p-7 md:col-span-7">
          {step < 5 && (
            <div className="mb-6 flex items-center gap-3 pr-6">
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-stone-400">
                {step === 4 ? 'YOUR RESULT' : `${progressPct} COMPLETED`}
              </span>
              <div className="h-[2px] flex-1 bg-stone-200">
                <div
                  className="h-[2px] bg-[#141413] transition-all duration-300"
                  style={{ width: progressPct }}
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h4 className="font-display text-xl font-bold text-[#141413]">
                What should an agent take off your plate?
              </h4>
              <p className="mt-1 text-xs text-stone-500">Select all that apply.</p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {WORKFLOW_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = selectedWorkflows.includes(opt.id);
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => toggleWorkflow(opt.id)}
                      className={`relative flex cursor-pointer flex-col items-start justify-between rounded-xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#EA4B24] bg-white ring-1 ring-[#EA4B24]'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      {active && (
                        <span className="absolute right-2.5 top-2.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#141413] text-white">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                      )}
                      <Icon className="h-3.5 w-3.5 text-stone-400" />
                      <span className="mt-4 text-xs font-semibold text-[#141413]">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="cursor-pointer rounded-full bg-[#141413] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#EA4B24]"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h4 className="font-display text-xl font-bold text-[#141413]">How often does it come up?</h4>
              <p className="mt-1 text-xs text-stone-500">Select one.</p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {FREQUENCY_OPTIONS.map((opt) => {
                  const active = frequency === opt;
                  return (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => setFrequency(opt)}
                      className={`relative flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left text-xs font-semibold transition-all ${
                        active
                          ? 'border-[#EA4B24] bg-white text-[#141413] ring-1 ring-[#EA4B24]'
                          : 'border-stone-200 text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      <span>{opt}</span>
                      {active && (
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#141413] text-white">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="cursor-pointer rounded-full border border-stone-200 px-5 py-2 text-xs font-semibold text-[#141413] hover:border-stone-400"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="cursor-pointer rounded-full bg-[#141413] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#EA4B24]"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h4 className="font-display text-xl font-bold text-[#141413]">
                How much judgment does each case take?
              </h4>
              <p className="mt-1 text-xs text-stone-500">Select one.</p>

              <div className="mt-5 space-y-2.5">
                {JUDGMENT_OPTIONS.map((opt) => {
                  const active = judgment === opt.id;
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setJudgment(opt.id)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left text-xs font-semibold transition-all ${
                        active
                          ? 'border-[#EA4B24] bg-white text-[#141413] ring-1 ring-[#EA4B24]'
                          : 'border-stone-200 text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {active && (
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#141413] text-white">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="cursor-pointer rounded-full border border-stone-200 px-5 py-2 text-xs font-semibold text-[#141413] hover:border-stone-400"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="cursor-pointer rounded-full bg-[#141413] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#EA4B24]"
                >
                  See my result
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <form onSubmit={handleBookCall}>
              <div className="rounded-xl border border-stone-200 bg-[#F6F4EF] p-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#EA4B24]">
                  {isLowVolumeOrHighJudgment ? 'PROBABLY NOT YET' : 'STRONG FIT FOR A BUILD'}
                </div>
                <h4 className="mt-1 font-display text-lg font-bold text-[#141413]">
                  {isLowVolumeOrHighJudgment
                    ? 'An agent may not pay back here.'
                    : 'This workflow should pay back in weeks.'}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  {isLowVolumeOrHighJudgment
                    ? "At this volume, or with this much judgment per case, the math is often thin. Book the free call anyway and we'll tell you straight."
                    : 'High repetition with clear rules is ideal for a 4-week fixed-scope Build. Book a free call to lock scope and your target metric.'}
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold text-[#141413]">Work email</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1 w-full rounded-lg border border-stone-300 bg-[#F6F4EF] px-3 py-2 text-xs focus:border-[#141413] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#141413]">Your name</label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1 w-full rounded-lg border border-stone-300 bg-[#F6F4EF] px-3 py-2 text-xs focus:border-[#141413] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-3">
                <label className="block text-[11px] font-semibold text-[#141413]">
                  Company <span className="font-normal text-stone-400">Optional</span>
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-[#F6F4EF] px-3 py-2 text-xs focus:border-[#141413] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="cursor-pointer rounded-full border border-stone-200 px-5 py-2 text-xs font-semibold text-[#141413] hover:border-stone-400"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#141413] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#EA4B24]"
                >
                  Book my call
                </button>
              </div>
            </form>
          )}

          {step === 5 && (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Check className="h-6 w-6" />
              </div>
              <h4 className="mt-4 font-display text-xl font-bold text-[#141413]">Fit Call Requested</h4>
              <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-stone-600">
                Thanks, <strong>{name || 'there'}</strong>. We’ll reply to <strong>{email}</strong> within one
                business day with calendar times.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 cursor-pointer rounded-full bg-[#141413] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#EA4B24]"
              >
                Back to Agentico
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
