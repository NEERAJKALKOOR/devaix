import { motion } from "motion/react";
import { Sparkles, ArrowRight, Mail, HardDrive, ShieldCheck } from "lucide-react";

interface CTASectionProps {
  onOpenEarlyAccess: () => void;
}

export default function CTASection({ onOpenEarlyAccess }: CTASectionProps) {
  return (
    <section id="cta-section" className="py-24 bg-transparent relative overflow-hidden font-sans border-b border-gray-100">
      {/* Subtle background decoration grids */}
      <div className="absolute inset-0 top-0 left-1/2 -translate-x-1/2 h-[500px] w-full max-w-[1240px] bg-[radial-gradient(100%_60%_at_50%_100%,rgba(37,99,235,0.025)_0%,rgba(255,255,255,0)_100%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* The calm premium closing card container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-slate-50 border border-gray-200/80 rounded-[32px] p-8 md:p-14 text-center shadow-xl relative overflow-hidden"
        >
          {/* Decorative small node points on corners */}
          <div className="absolute left-6 top-6 h-1 w-1 bg-gray-300 rounded-full" />
          <div className="absolute right-6 top-6 h-1 w-1 bg-gray-300 rounded-full" />
          <div className="absolute left-6 bottom-6 h-1 w-1 bg-gray-300 rounded-full" />
          <div className="absolute right-6 bottom-6 h-1 w-1 bg-gray-300 rounded-full" />

          <div className="space-y-6 max-w-2xl mx-auto">
            
            {/* Top Badge replacement */}
            <div className="flex items-center justify-center gap-3 text-slate-400 select-none mx-auto">
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] font-bold text-zinc-800">Secure Your Spot</span>
              
            </div>

            {/* Heading */}
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-[1.12]">
              Give your project the <br className="hidden sm:inline" />
              <span className="text-zinc-800">memory it deserves.</span>
            </h2>

            {/* Subheading */}
            <p className="text-base text-slate-500 leading-relaxed">
              Devaix is being built for developers, AI coding agents, and software teams that need more than commits, notes, and scattered context.
            </p>

            {/* Additional mini cta line */}
            <p className="text-sm font-bold text-slate-800 pt-2 font-display">
              Stop losing the story behind your work. Start building with memory.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <button
                onClick={onOpenEarlyAccess}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 text-white px-7 py-4 text-sm font-semibold hover:bg-slate-800 transition shadow-md hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Join Early Access
                <ArrowRight className="h-4 w-4" />
              </button>
              
              <a
                href="mailto:founder@devaix.live?subject=Devaix%20Founder%20Inquiry"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-gray-200 text-slate-700 px-7 py-4 text-sm font-semibold hover:bg-gray-50 hover:border-gray-300 transition shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4 text-zinc-800 animate-pulse" />
                Contact Founder
              </a>
            </div>

            {/* Trust line indicator footer */}
            <div className="pt-8 border-t border-gray-200/80 mt-8 grid grid-cols-3 gap-2 text-[10px] font-mono text-slate-400">
              <div className="flex items-center justify-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-zinc-600" />
                <span>Built local-first</span>
              </div>
              <div className="flex items-center justify-center gap-1">
                <HardDrive className="h-3.5 w-3.5 text-zinc-600" />
                <span>Ready to scale on AWS</span>
              </div>
              <div>
                <span>Launching soon v0.8</span>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
