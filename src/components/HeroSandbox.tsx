import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { QUICK_SKETCH_PROMPTS } from '../data/agenticoData';

interface HeroSandboxProps {
  onSketchAgent: (prompt: string) => void;
}

const ROTATING_DOMAINS = ['finance', 'support', 'sales', 'ops'];
const TICKER_ITEMS = [
  'LEAD RESPONDER',
  'TICKET RESOLVER',
  'INVOICE PROCESSOR',
  'REPORTING AGENT',
  'MEETING PREPPER',
  'FRONT DESK AGENT',
];

export const HeroSandbox: React.FC<HeroSandboxProps> = ({ onSketchAgent }) => {
  const [domainIndex, setDomainIndex] = useState(0);
  const [promptInput, setPromptInput] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setDomainIndex((i) => (i + 1) % ROTATING_DOMAINS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSketchAgent(promptInput.trim() || QUICK_SKETCH_PROMPTS[2]);
  };

  return (
    <section className="bg-dot-paper relative overflow-hidden border-b border-stone-200">
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        {/* Floating tilted status chips (desktop) */}
        <div className="pointer-events-none hidden lg:block">
          <div className="absolute right-8 top-28 rotate-2 rounded-xl border border-stone-200/90 bg-white/95 px-3.5 py-2.5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#141413]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Check className="h-2.5 w-2.5" />
              </span>
              Invoice matched to PO
            </div>
            <div className="pl-6 font-mono text-[9px] uppercase tracking-wider text-stone-400">
              FINANCE AGENT
            </div>
          </div>

          <div className="absolute left-6 bottom-44 -rotate-2 rounded-xl border border-stone-200/90 bg-white/95 px-3.5 py-2.5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#141413]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Check className="h-2.5 w-2.5" />
              </span>
              Refund ticket resolved
            </div>
            <div className="pl-6 font-mono text-[9px] uppercase tracking-wider text-stone-400">
              SUPPORT AGENT
            </div>
          </div>

          <div className="absolute right-10 bottom-36 -rotate-1 rounded-xl border border-stone-200/90 bg-white/95 px-3.5 py-2.5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#141413]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Check className="h-2.5 w-2.5" />
              </span>
              Monday report posted
            </div>
            <div className="pl-6 font-mono text-[9px] uppercase tracking-wider text-stone-400">
              OPS AGENT
            </div>
          </div>
        </div>

        {/* Centered Editorial Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3.5 py-1 shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-xs bg-[#EA4B24]" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-600">
              AI AGENT AGENCY
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[#141413] sm:text-6xl sm:leading-[1.06]">
            Custom AI agents
            <span className="block text-stone-400">
              that run your{' '}
              <span className="text-stone-300 transition-all duration-300">
                {ROTATING_DOMAINS[domainIndex]}
              </span>{' '}
              work.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-stone-600">
            Agentico designs, builds and runs agents inside the tools you already use. Fixed price, about four
            weeks, and a person approves anything that matters.
          </p>

          {/* Interactive "Sketch my agent" Prompt Card */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-9 max-w-xl rounded-2xl border border-stone-200/90 bg-white p-4 shadow-lg shadow-stone-900/5"
          >
            <input
              type="text"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="Describe a workflow, e.g. match invoices to purchase orders..."
              className="w-full bg-transparent px-2 py-2 text-sm text-[#141413] placeholder-stone-400 focus:outline-none"
            />
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-stone-100 pt-3">
              <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-stone-400">
                GET A ROUGH AGENT SKETCH
              </span>
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#EA4B24] px-5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#d43f1a]"
              >
                Sketch my agent →
              </button>
            </div>
          </form>

          {/* Quick-fill workflow pills */}
          <div className="mx-auto mt-4 flex max-w-2xl flex-wrap items-center justify-center gap-2">
            {QUICK_SKETCH_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => {
                  setPromptInput(q);
                  onSketchAgent(q);
                }}
                className="cursor-pointer rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs text-stone-600 transition-colors hover:border-stone-400 hover:text-[#141413]"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4-Column Spec Strip */}
      <div className="border-t border-stone-200 bg-[#F6F4EF]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-stone-200 sm:grid-cols-4 sm:divide-y-0">
          <div className="px-6 py-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">SCOPE</div>
            <div className="mt-1 text-sm font-semibold text-[#141413]">One workflow per build</div>
          </div>
          <div className="px-6 py-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">TIMELINE</div>
            <div className="mt-1 text-sm font-semibold text-[#141413]">About four weeks</div>
          </div>
          <div className="px-6 py-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">PRICE</div>
            <div className="mt-1 text-sm font-semibold text-[#141413]">Fixed, agreed upfront</div>
          </div>
          <div className="px-6 py-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">OWNERSHIP</div>
            <div className="mt-1 text-sm font-semibold text-[#141413]">Code and prompts are yours</div>
          </div>
        </div>
      </div>

      {/* Dark Marquee Strip */}
      <div className="overflow-hidden bg-[#141413] py-2.5 text-stone-200">
        <div className="animate-marquee font-mono text-[11px] tracking-[0.16em]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="mx-6 inline-flex items-center gap-6">
              <span className="h-1.5 w-1.5 rotate-45 bg-[#EA4B24]" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
