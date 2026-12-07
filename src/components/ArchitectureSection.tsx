import React, { useState } from 'react';
import { CONTROL_MODES } from '../data/agenticoData';

export const ArchitectureSection: React.FC = () => {
  const [modeId, setModeId] = useState('balanced');
  const activeMode = CONTROL_MODES.find((m) => m.id === modeId) ?? CONTROL_MODES[1];

  return (
    <section id="process" className="scroll-mt-16 bg-[#141413] py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Control Copy + Mode Selector */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-xs bg-[#EA4B24]" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-400">
                CONTROL
              </span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              You set the leash.{' '}
              <span className="text-stone-500">Per action, and you can change it any time.</span>
            </h2>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {CONTROL_MODES.map((m) => {
                const isSelected = m.id === modeId;
                return (
                  <button
                    key={m.id}
                    onClick={() => setModeId(m.id)}
                    className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-white bg-white text-[#141413]'
                        : 'border-stone-800 bg-[#1B1B19] text-stone-300 hover:border-stone-600'
                    }`}
                  >
                    <div className="text-xs font-bold">{m.title}</div>
                    <div className={`mt-1 text-[11px] ${isSelected ? 'text-stone-600' : 'text-stone-500'}`}>
                      {m.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Example Policy Table */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-stone-800 bg-[#1B1B19] p-6">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4 font-mono text-[10px] uppercase tracking-wider">
                <span className="text-stone-400">SUPPORT AGENT • EXAMPLE POLICY</span>
                <span className="text-[#EA4B24]">APPROVE</span>
              </div>

              <div className="mt-4 space-y-2.5">
                {activeMode.policy.map((row) => (
                  <div
                    key={row.action}
                    className="flex items-center justify-between rounded-xl border border-stone-800/80 bg-[#141413] px-4 py-3"
                  >
                    <span className="text-xs font-medium text-stone-200">{row.action}</span>
                    <span
                      className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold uppercase ${
                        row.tone === 'orange'
                          ? 'bg-[#EA4B24]/15 text-[#EA4B24]'
                          : row.tone === 'amber'
                          ? 'bg-amber-500/15 text-amber-400'
                          : 'bg-stone-800 text-stone-400'
                      }`}
                    >
                      {row.rule}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-stone-500">
                Every action is logged with the reason the agent gave. You can audit it or undo it.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Trust Strip */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-stone-800 pt-10 sm:grid-cols-4">
          {[
            { num: '01', title: 'Built in your accounts' },
            { num: '02', title: 'You own everything' },
            { num: '03', title: 'Your data stays yours' },
            { num: '04', title: 'Tested before trusted' },
          ].map((item) => (
            <div key={item.num}>
              <div className="font-mono text-[10px] font-semibold text-[#EA4B24]">{item.num}</div>
              <div className="mt-2 text-sm font-semibold text-white">{item.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
