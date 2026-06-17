import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProblemSection from "./components/ProblemSection";
import SolutionSection from "./components/SolutionSection";
import ProductPreviewSection from "./components/ProductPreviewSection";
import FeaturesBentoSection from "./components/FeaturesBentoSection";
import MemoryEngineSection from "./components/MemoryEngineSection";
import AWSVisionSection from "./components/AWSVisionSection";
import RoadmapSection from "./components/RoadmapSection";
import DifferenceSection from "./components/DifferenceSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import EarlyAccessModal from "./components/EarlyAccessModal";
import DotField from "./components/DotField";

export default function App() {
  const [isEarlyAccessOpen, setIsEarlyAccessOpen] = useState(false);

  useEffect(() => {
    // Force scroll to top on page load/refresh
    window.scrollTo(0, 0);
    
    // Clear the hash from the URL so it doesn't jump down on subsequent reloads
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  const handleOpenEarlyAccess = () => {
    setIsEarlyAccessOpen(true);
  };

  const handleCloseEarlyAccess = () => {
    setIsEarlyAccessOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-white text-slate-900 selection:bg-zinc-200 selection:text-black font-sans antialiased overflow-x-hidden">
      {/* Global Interactive Dot Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <DotField
          dotRadius={1.8}
          dotSpacing={18}
          cursorRadius={300}
          cursorForce={0.1}
          bulgeOnly={true}
          bulgeStrength={60}
          glowRadius={0}
          sparkle={false}
          waveAmplitude={0}
          gradientFrom="rgba(39, 39, 42, 0.6)"
          gradientTo="rgba(82, 82, 91, 0.5)"
          glowColor="transparent"
        />
      </div>

      {/* Translucent ambient gradients scattered in the background for visual depth */}
      <div className="absolute top-[1500px] left-[-20%] w-[600px] h-[600px] bg-zinc-600/5 blur-[120px] rounded-full pointer-events-none select-none z-0" />
      <div className="absolute top-[3500px] right-[-20%] w-[700px] h-[700px] bg-slate-500/5 blur-[150px] rounded-full pointer-events-none select-none z-0" />
      <div className="absolute top-[5500px] left-[-15%] w-[500px] h-[500px] bg-zinc-600/5 blur-[120px] rounded-full pointer-events-none select-none z-0" />

      {/* Sticky header navbar navigation */}
      <Navbar onOpenEarlyAccess={handleOpenEarlyAccess} />

      {/* Core Landings Page Sections */}
      <main className="relative z-10">
        <HeroSection onOpenEarlyAccess={handleOpenEarlyAccess} />
        
        <ProblemSection />
        
        <SolutionSection />
        
        <ProductPreviewSection />
        
        <FeaturesBentoSection />
        
        <MemoryEngineSection />
        
        <AWSVisionSection />
        
        <RoadmapSection />
        
        <DifferenceSection />
        
        <CTASection onOpenEarlyAccess={handleOpenEarlyAccess} />
      </main>

      {/* Brand footer details */}
      <Footer />

      {/* Shared Early Access Registration Modal */}
      <EarlyAccessModal isOpen={isEarlyAccessOpen} onClose={handleCloseEarlyAccess} />
    </div>
  );
}
