import React from 'react';

interface RoiCalculatorProps {
  onOpenFitTest: () => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onOpenFitTest }) => {
  return (
    <section className="border-b border-stone-200 bg-[#F6F4EF] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl">
          This wall is open. <span className="text-stone-400">Your workflow could be the first on it.</span>
        </h2>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {/* Slot 01 */}
          <div className="flex flex-col justify-between rounded-2xl border border-dashed border-stone-300 bg-[#F6F4EF] p-7">
            <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
              SLOT 01 • OPEN
            </div>
            <div className="mt-14">
              <h3 className="font-display text-2xl font-bold text-stone-400">Your result goes here.</h3>
              <p className="mt-3 text-xs leading-relaxed text-stone-500">
                First builds are being booked now. Results get published with the client’s numbers, and only with
                their sign-off.
              </p>
            </div>
          </div>

          {/* Slot 02 */}
          <div className="flex flex-col justify-between rounded-2xl border border-dashed border-stone-300 bg-[#F6F4EF] p-7">
            <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
              SLOT 02 • OPEN
            </div>
            <div className="mt-14">
              <h3 className="font-display text-2xl font-bold text-stone-400">And here.</h3>
              <p className="mt-3 text-xs leading-relaxed text-stone-500">
                Until then, judge us on what you can check: the fit test, the fixed quote and the weekly demos.
              </p>
            </div>
          </div>

          {/* Book a call dark card */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#141413] p-7 text-white shadow-xl">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#EA4B24]">
              BOOK A CALL
            </div>
            <div className="mt-10">
              <div className="flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold tracking-tight">30</span>
                <span className="text-sm text-stone-400">min</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-stone-400">
                Fixed scope, live in weeks, and you’ll know on the call whether it’s buildable.
              </p>
              <button
                onClick={onOpenFitTest}
                className="mt-6 cursor-pointer rounded-full bg-[#EA4B24] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#d43f1a]"
              >
                Book a call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
