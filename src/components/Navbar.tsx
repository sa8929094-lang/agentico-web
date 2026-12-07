import React from 'react';

interface NavbarProps {
  onOpenFitTest: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenFitTest }) => {
  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#141413] px-4 py-2 text-center text-xs text-stone-300">
        <span>New: the 60-second fit test tells you if your workflow is worth an agent. </span>
        <button
          onClick={onOpenFitTest}
          className="cursor-pointer font-semibold text-white underline underline-offset-4 hover:text-[#EA4B24]"
        >
          Take it →
        </button>
      </div>

      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#F6F4EF]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#141413]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EA4B24]" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-[#141413]">Agentico</span>
          </a>

          <nav className="hidden items-center gap-7 text-[13px] font-medium text-stone-600 md:flex">
            <button
              onClick={onOpenFitTest}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap font-semibold text-[#141413] transition-colors hover:text-[#EA4B24]"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              60-second fit test
            </button>
            <a href="#agents" className="whitespace-nowrap transition-colors hover:text-[#141413]">
              Agents
            </a>
            <a href="#process" className="whitespace-nowrap transition-colors hover:text-[#141413]">
              Process
            </a>
            <a href="#pricing" className="whitespace-nowrap transition-colors hover:text-[#141413]">
              Pricing
            </a>
            <a href="#faq" className="whitespace-nowrap transition-colors hover:text-[#141413]">
              FAQ
            </a>
          </nav>

          <button
            onClick={onOpenFitTest}
            className="cursor-pointer whitespace-nowrap rounded-full bg-[#141413] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#EA4B24]"
          >
            Book a call
          </button>
        </div>
      </header>
    </>
  );
};
