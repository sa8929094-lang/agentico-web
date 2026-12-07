import React from 'react';
import { X } from 'lucide-react';
import { AgentSketch } from '../data/agenticoData';

interface BlueprintModalProps {
  sketch: AgentSketch | null;
  onClose: () => void;
  onTakeFitTest: () => void;
}

export const BlueprintModal: React.FC<BlueprintModalProps> = ({ sketch, onClose, onTakeFitTest }) => {
  if (!sketch) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-stone-800 bg-[#141413] p-6 text-white shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          aria-label="Close sketch"
          className="absolute right-5 top-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-stone-700 bg-stone-900 text-stone-400 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-400">
          AGENT SKETCH
        </div>
        <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">{sketch.title}</h3>
        <p className="mt-1 text-xs text-stone-400">For: “{sketch.promptMatch}”</p>

        {/* Structured Spec Card */}
        <div className="mt-6 overflow-hidden rounded-xl border border-stone-800 bg-[#191918]">
          {/* Trigger / Hands off when */}
          <div className="grid divide-y divide-stone-800 border-b border-stone-800 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="p-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-stone-500">TRIGGER</div>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-200">{sketch.trigger}</p>
            </div>
            <div className="p-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-stone-500">HANDS OFF WHEN</div>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-200">{sketch.handsOffWhen}</p>
            </div>
          </div>

          {/* What it does */}
          <div className="border-b border-stone-800 p-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-stone-500">WHAT IT DOES</div>
            <ol className="mt-3 space-y-2.5">
              {sketch.steps.map((step, idx) => (
                <li key={step} className="flex items-start gap-3 text-xs text-stone-200">
                  <span className="font-mono text-[11px] font-semibold text-[#EA4B24]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Connects to / Where to start */}
          <div className="grid divide-y divide-stone-800 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="p-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-stone-500">CONNECTS TO</div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {sketch.connectsTo.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-stone-700 bg-[#141413] px-2.5 py-1 text-[11px] text-stone-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-stone-500">WHERE TO START</div>
              <p className="mt-2 text-xs leading-relaxed text-stone-300">{sketch.whereToStart}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="max-w-xs text-[11px] leading-relaxed text-stone-400">
            A rough sketch from our playbook, matched on your words. The real plan comes out of the audit.
          </p>
          <button
            onClick={onTakeFitTest}
            className="shrink-0 cursor-pointer rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#141413] transition-colors hover:bg-stone-200"
          >
            Take the 60-second fit test
          </button>
        </div>
      </div>
    </div>
  );
};
