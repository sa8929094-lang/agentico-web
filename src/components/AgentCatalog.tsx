import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  AgentSketch,
  DEPARTMENT_GROUPS,
  WATCH_SCENARIOS,
} from '../data/agenticoData';

interface AgentCatalogProps {
  onOpenSketch: (sketch: AgentSketch) => void;
  onScrollToPrompt: () => void;
}

export const AgentCatalog: React.FC<AgentCatalogProps> = ({ onOpenSketch, onScrollToPrompt }) => {
  const [activeDeptId, setActiveDeptId] = useState<'sales' | 'support' | 'operations' | 'finance'>('support');
  const [activeWatchId, setActiveWatchId] = useState<string>('lead');

  const activeDept = DEPARTMENT_GROUPS.find((d) => d.id === activeDeptId) ?? DEPARTMENT_GROUPS[1];
  const activeWatch = WATCH_SCENARIOS.find((w) => w.id === activeWatchId) ?? WATCH_SCENARIOS[0];

  return (
    <>
      {/* Section 1: What We Build — One agent per job */}
      <section id="agents" className="scroll-mt-16 border-b border-stone-200 bg-[#F6F4EF] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-xs bg-[#EA4B24]" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500">
              WHAT WE BUILD
            </span>
          </div>

          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl">
            One agent per job.{' '}
            <span className="text-stone-400">Each with a clear rule for when to ask a person.</span>
          </h2>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            {/* Left Vertical Department List */}
            <div className="flex flex-row gap-4 overflow-x-auto lg:col-span-3 lg:flex-col lg:gap-5">
              {DEPARTMENT_GROUPS.map((dept) => {
                const isActive = dept.id === activeDeptId;
                return (
                  <button
                    key={dept.id}
                    onClick={() => setActiveDeptId(dept.id)}
                    className="flex cursor-pointer items-baseline gap-3 text-left transition-colors"
                  >
                    <span
                      className={`font-mono text-xs ${
                        isActive ? 'font-bold text-[#EA4B24]' : 'text-stone-400'
                      }`}
                    >
                      {dept.number}
                    </span>
                    <span
                      className={`font-display text-2xl font-bold tracking-tight sm:text-3xl ${
                        isActive ? 'text-[#141413]' : 'text-stone-300 hover:text-stone-500'
                      }`}
                    >
                      {dept.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right 3-Column Agent Cards */}
            <div className="lg:col-span-9">
              <div className="grid divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {activeDept.agents.map((agent) => (
                  <div
                    key={agent.id}
                    onClick={() => onOpenSketch(agent.sketch)}
                    className="group flex cursor-pointer flex-col justify-between p-6 transition-colors hover:bg-stone-50/80"
                  >
                    <div>
                      <h3 className="font-display text-base font-bold text-[#141413] group-hover:text-[#EA4B24]">
                        {agent.name}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-stone-600">{agent.description}</p>

                      <div className="mt-6 flex items-start gap-2.5">
                        <span className="pt-1 font-mono text-[9px] uppercase tracking-wider text-stone-400">
                          TOOLS
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {agent.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-md border border-stone-200 bg-[#F6F4EF] px-2 py-0.5 text-[11px] font-medium text-stone-700"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-stone-100 pt-4 text-xs leading-relaxed text-stone-600">
                      <strong className="text-[#141413]">Asks a person when</strong> {agent.asksPersonWhen}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 text-xs text-stone-500">
                Don’t see your workflow? Most of what we build is custom.{' '}
                <button
                  onClick={onScrollToPrompt}
                  className="cursor-pointer font-semibold text-[#141413] underline underline-offset-4 hover:text-[#EA4B24]"
                >
                  Describe it and get a sketch →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Watch an agent finish a job */}
      <section className="border-b border-stone-200 bg-[#F6F4EF] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl">
            Watch an agent finish a job.{' '}
            <span className="text-stone-400">Then hand the risky part to a person.</span>
          </h2>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            {/* Left Scenario Selector */}
            <div className="divide-y divide-stone-200 lg:col-span-5">
              {WATCH_SCENARIOS.map((sc) => {
                const isSelected = sc.id === activeWatchId;
                return (
                  <button
                    key={sc.id}
                    onClick={() => setActiveWatchId(sc.id)}
                    className="w-full cursor-pointer py-5 text-left transition-all"
                  >
                    <div
                      className={`font-display text-lg font-bold ${
                        isSelected ? 'text-[#141413]' : 'text-stone-400 hover:text-stone-700'
                      }`}
                    >
                      {sc.headline}
                    </div>
                    {isSelected && (
                      <>
                        <p className="mt-2 text-xs leading-relaxed text-stone-600">{sc.subtext}</p>
                        <div className="mt-4 h-[2px] w-full bg-stone-200">
                          <div className="h-[2px] w-1/3 bg-[#141413]" />
                        </div>
                      </>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Dark Terminal Run Card */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-stone-800 bg-[#141413] text-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-stone-800 px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-stone-700" />
                      <span className="h-2.5 w-2.5 rounded-full bg-stone-700" />
                      <span className="h-2.5 w-2.5 rounded-full bg-stone-700" />
                    </div>
                    <span className="font-mono text-xs text-stone-300">{activeWatch.agentLabel}</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-stone-500">
                    ILLUSTRATIVE RUN
                  </span>
                </div>

                <div className="p-6">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-stone-500">TRIGGER</div>
                  <p className="mt-1.5 text-sm font-medium text-white">{activeWatch.trigger}</p>

                  <div className="mt-6 space-y-4 border-t border-stone-800 pt-5">
                    {activeWatch.steps.map((step) => (
                      <div key={step.text} className="flex items-start gap-3">
                        {step.status === 'done' ? (
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                        ) : (
                          <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full border border-[#EA4B24]" />
                        )}
                        <div>
                          <div className="text-xs font-medium text-stone-100">{step.text}</div>
                          <div className="mt-0.5 font-mono text-[11px] text-stone-500">{step.meta}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
