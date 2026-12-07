import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSandbox } from './components/HeroSandbox';
import { AgentCatalog } from './components/AgentCatalog';
import { ArchitectureSection } from './components/ArchitectureSection';
import { PricingPaywall } from './components/PricingPaywall';
import { RoiCalculator } from './components/RoiCalculator';
import { FaqFooter } from './components/FaqFooter';
import { BlueprintModal } from './components/BlueprintModal';
import { PaywallModal } from './components/PaywallModal';
import { AgentSketch, matchPromptToSketch } from './data/agenticoData';

export function App() {
  const [activeSketch, setActiveSketch] = useState<AgentSketch | null>(null);
  const [fitTestOpen, setFitTestOpen] = useState(false);

  const handleSketchFromPrompt = (prompt: string) => {
    setActiveSketch(matchPromptToSketch(prompt));
  };

  const handleScrollToPrompt = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#141413]">
      <Navbar onOpenFitTest={() => setFitTestOpen(true)} />
      <main>
        <HeroSandbox onSketchAgent={handleSketchFromPrompt} />
        <AgentCatalog
          onOpenSketch={(sketch) => setActiveSketch(sketch)}
          onScrollToPrompt={handleScrollToPrompt}
        />
        <ArchitectureSection />
        <PricingPaywall onSelectPlan={() => setFitTestOpen(true)} />
        <RoiCalculator onOpenFitTest={() => setFitTestOpen(true)} />
      </main>
      <FaqFooter onOpenFitTest={() => setFitTestOpen(true)} />

      <BlueprintModal
        sketch={activeSketch}
        onClose={() => setActiveSketch(null)}
        onTakeFitTest={() => {
          setActiveSketch(null);
          setFitTestOpen(true);
        }}
      />

      <PaywallModal isOpen={fitTestOpen} onClose={() => setFitTestOpen(false)} />
    </div>
  );
}

export default App;
