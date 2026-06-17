import { motion } from "motion/react";
import { ArrowRight, Sparkles, AlertCircle, Play } from "lucide-react";
import HeroDashboardMockup from "./HeroDashboardMockup";

interface HeroSectionProps {
  onOpenEarlyAccess: () => void;
}

export default function HeroSection({ onOpenEarlyAccess }: HeroSectionProps) {
  const scrollToExplore = () => {
    const element = document.getElementById("problem-section");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative pt-20 pb-16 md:pt-24 md:pb-20 lg:pt-24 lg:pb-24 overflow-hidden min-h-[calc(100vh-80px)] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start lg:pt-8">
          
          {/* Left Side: Hero Copy */}
          <div className="lg:col-span-5 text-left space-y-6">
            {/* AWS Activate Tagline Replacement */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 text-slate-400 select-none pb-2 text-left"
            >
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] font-bold text-zinc-800">AI-Powered Context Engine</span>
            </motion.div>

            {/* Headline */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.05]">
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="block text-slate-800"
              >
                Tired of losing
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="block text-slate-950 font-black"
              >
                project context?
              </motion.span>
            </h1>

            {/* Supporting line */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg font-bold text-slate-700"
            >
              Code moves fast. Context disappears. Devaix brings it back.
            </motion.p>

            {/* Intro */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-base text-slate-500 leading-relaxed max-w-lg"
            >
              Meet Devaix — where every code change, meeting, decision, and OCR transcript becomes searchable intelligence for developers and AI agents.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
            >
              <button
                onClick={onOpenEarlyAccess}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 text-white px-6 py-3.5 text-sm font-semibold hover:bg-slate-800 transition shadow-md hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer"
              >
                Join Early Access
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={scrollToExplore}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-gray-200 text-slate-700 px-6 py-3.5 text-sm font-semibold hover:bg-gray-50 hover:border-gray-300 transition shadow-sm hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 text-zinc-800 fill-zinc-800" />
                See How It Works
              </button>
            </motion.div>

            {/* Trust Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-2 text-xs font-medium text-slate-400 pt-4 border-t border-gray-100"
            >
              <AlertCircle className="h-4 w-4 text-slate-300" />
              <span>Built for developers, AI coding agents, and teams that need memory beyond Git.</span>
            </motion.div>
          </div>

          {/* Right Side: Mockup Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 40, delay: 0.4 }}
            className="lg:col-span-7"
          >
            <div className="relative">
              {/* Modern drop shadow and decoration circles */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-zinc-800/10 to-zinc-400/10 blur-2xl opacity-100 pointer-events-none" />
              <div className="relative">
                <HeroDashboardMockup />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
