import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQ_ITEMS } from '../data/agenticoData';

interface FaqFooterProps {
  onOpenFitTest: () => void;
}

export const FaqFooter: React.FC<FaqFooterProps> = ({ onOpenFitTest }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section id="faq" className="scroll-mt-16 border-b border-stone-200 bg-[#F6F4EF] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-xs bg-[#EA4B24]" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500">
              FAQ
            </span>
          </div>

          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#141413]">
            Straight answers.
          </h2>

          <div className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between py-5 text-left text-sm font-semibold text-[#141413] hover:text-[#EA4B24]"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0 text-stone-400" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0 text-stone-400" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-xs leading-relaxed text-stone-600">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-[#141413] py-12 text-stone-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white">
              <span className="h-2 w-2 rounded-full bg-[#EA4B24]" />
            </div>
            <span className="font-display text-sm font-bold text-white">Agentico</span>
            <span className="text-xs text-stone-500">• Custom AI Agents Agency</span>
          </div>

          <div className="flex items-center gap-6 text-xs">
            <button onClick={onOpenFitTest} className="cursor-pointer text-white hover:text-[#EA4B24]">
              60-second fit test
            </button>
            <a href="#agents" className="hover:text-white">Agents</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <span>© {new Date().getFullYear()} Agentico</span>
          </div>
        </div>
      </footer>
    </>
  );
};
