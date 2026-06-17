import { motion } from "motion/react";
import {
  FileCode,
  Calendar,
  Layers,
  Sparkles,
  Tv,
  Bot,
  Search,
  CheckCircle2,
  Trash2,
  Share2,
  Activity
} from "lucide-react";

export default function FeaturesBentoSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 60, damping: 14 }
    }
  };

  return (
    <section id="features-section" className="py-20 md:py-28 bg-transparent border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="flex items-center justify-center gap-3 text-slate-400 select-none pb-2">
            <span className="text-[10px] uppercase font-mono tracking-[0.3em] font-bold text-slate-500">Memory Command Center</span>
            
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            One place for every change, <br className="hidden sm:inline" />
            <span className="text-slate-500">decision, and forgotten detail.</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Devaix connects code history, meetings, transcripts, videos, and file activity into a searchable memory layer for developers and AI agents.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 max-w-6xl mx-auto"
        >
          {/* Top Row — Left Card: File Change Memory (4 cols) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-5 bg-white border border-gray-200 hover:border-gray-300 rounded-3xl p-6 lg:p-7 shadow-sm hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300 hover:-translate-y-1.5 group text-left flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="h-10 w-10 bg-slate-50 border border-gray-100 rounded-xl flex items-center justify-center text-slate-800">
                <FileCode className="h-5 w-5 text-zinc-800" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-slate-900">File Change Memory</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Track edits, deletes, renames, and diffs as your project evolves. No more guessing why files vanished.
                </p>
              </div>
            </div>

            {/* Micro visual inside */}
            <div className="border border-gray-100 rounded-xl bg-slate-50 p-3 font-mono text-[10px] space-y-2">
              <div className="flex items-center gap-1.5 text-slate-800 font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                <span>session_guard.js</span>
                <span className="text-[9px] text-green-600 bg-green-50 px-1 rounded ml-auto">modified</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-800 font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                <span>auth_service.py</span>
                <span className="text-[9px] text-zinc-800 bg-zinc-100 px-1 rounded ml-auto">refactored</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 group-hover:text-red-500 transition-colors">
                <Trash2 className="h-3 w-3" />
                <span>old_login_flow.py</span>
                <span className="text-[9px] text-red-500 bg-red-50/50 px-1 rounded ml-auto">deleted (-120 lines)</span>
              </div>
            </div>
          </motion.div>

          {/* Top Row — Right Card: Developer Timeline (7 cols) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-7 bg-white border border-gray-200 hover:border-gray-300 rounded-3xl p-6 lg:p-7 shadow-sm hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300 hover:-translate-y-1.5 group text-left flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="h-10 w-10 bg-slate-50 border border-gray-100 rounded-xl flex items-center justify-center text-slate-800">
                <Calendar className="h-5 w-5 text-zinc-800" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-slate-900">Developer Timeline</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  See how your project changed across directories, user sessions, and decisions. Filter activity by feature scope or time.
                </p>
              </div>
            </div>

            {/* Micro visual inside */}
            <div className="border border-gray-100 rounded-xl bg-slate-50 p-3 font-mono text-[10px] space-y-2 relative">
              <div className="absolute left-4 top-3 bottom-3 w-px bg-slate-200 pointer-events-none" />
              <div className="flex items-center gap-3 pl-4 relative">
                <div className="absolute left-[-16px] h-2 w-2 rounded-full border border-white bg-zinc-800" />
                <span className="text-[9px] text-gray-400 font-medium">10:42 AM</span>
                <span className="font-semibold text-slate-800">auth_service.py modified</span>
              </div>
              <div className="flex items-center gap-3 pl-4 relative">
                <div className="absolute left-[-16px] h-2 w-2 rounded-full border border-white bg-zinc-800" />
                <span className="text-[9px] text-gray-400 font-medium">11:18 AM</span>
                <span className="font-semibold text-slate-800">session_guard.js middleware added</span>
              </div>
              <div className="flex items-center gap-3 pl-4 relative">
                <div className="absolute left-[-16px] h-2 w-2 rounded-full border border-white bg-zinc-800" />
                <span className="text-[9px] text-gray-400 font-medium">03:05 PM</span>
                <span className="font-semibold text-slate-800">logout route linked to middleware</span>
              </div>
            </div>
          </motion.div>

          {/* Middle Row — centerpiece: Searchable Project Memory (12 cols - wide centered card) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-12 bg-slate-50 border border-gray-200 hover:border-zinc-300 rounded-[2rem] p-6 lg:p-8 shadow-md hover:shadow-2xl hover:shadow-zinc-200/50 transition-all duration-300 hover:-translate-y-1.5 group text-left grid grid-cols-1 lg:grid-cols-12 gap-8 relative overflow-hidden"
          >
            {/* Background glowing gradient decoration */}
            <div className="absolute -right-1/4 -bottom-1/4 w-[350px] h-[350px] bg-zinc-600/5 blur-[80px] rounded-full pointer-events-none" />

            {/* Left side text */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1 text-[9px] font-bold bg-zinc-200/50 text-zinc-900 px-2.5 py-0.5 rounded-full border border-zinc-300/50 uppercase tracking-widest font-mono">
                  Featured Node
                </span>
                <h3 className="font-display font-bold text-2xl text-slate-950">Searchable Project Memory</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  The ultimate centerpiece of Devaix. Query your codebase, files, transcripts, or notes using descriptive conversational prompts. Devaix scans and surfaces exactly who, what, when, and most importantly, why.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-2.5 py-1 bg-white hover:bg-slate-100 rounded-lg text-xs font-medium text-slate-600 border border-gray-200 transition-colors">
                  Search across code
                </span>
                <span className="px-2.5 py-1 bg-white hover:bg-slate-100 rounded-lg text-xs font-medium text-slate-600 border border-gray-200 transition-colors">
                  Filter transcripts
                </span>
                <span className="px-2.5 py-1 bg-white hover:bg-slate-100 rounded-lg text-xs font-medium text-slate-600 border border-gray-200 transition-colors">
                  Extract decisions
                </span>
              </div>
            </div>

            {/* Right side interactive visual */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-sm space-y-4 relative">
                
                {/* Search bar mockup */}
                <div className="flex items-center gap-2 bg-slate-50 border border-gray-200 rounded-xl px-3.5 py-2.5">
                  <Search className="h-4 w-4 text-slate-400 group-hover:text-zinc-600 transition-colors" />
                  <span className="text-sm font-mono text-slate-700 flex-1">
                    “Why was authentication refactored?”
                    <span className="inline-block w-1 h-3.5 bg-zinc-800 ml-0.5 animate-pulse" />
                  </span>
                </div>

                {/* Connected Evidence Chips */}
                <div className="space-y-2">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                    Connected evidence trace maps:
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-600">
                    <div className="flex items-center gap-1.5 bg-slate-50 border border-gray-100 rounded-lg p-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>Code Diff • 3 files</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-slate-50 border border-gray-100 rounded-lg p-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                      <span>Timeline • 4 events</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-slate-50 border border-gray-100 rounded-lg p-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      <span>Transcript • zoom.vtt</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-slate-50 border border-gray-100 rounded-lg p-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                      <span>Notes • sprint-6.md</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Bottom Row — Left Card: Evidence-Based Answers (4 cols) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-4 bg-white border border-gray-200 hover:border-gray-300 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300 hover:-translate-y-1 group text-left flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="h-10 w-10 bg-slate-50 border border-gray-100 rounded-xl flex items-center justify-center text-slate-800">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-slate-900">Evidence-Based Answers</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  No hallucinating or guessing. Devaix grounds every answer inside your actual active repository files, pull request logs, and chat notes.
                </p>
              </div>
            </div>

            {/* Visual Box */}
            <div className="border border-gray-100 rounded-xl bg-slate-50 p-3 space-y-2 text-[10px] font-mono">
              <div className="text-slate-400 font-bold">Answer backed by:</div>
              <div className="flex flex-wrap gap-1">
                <span className="px-1.5 py-0.5 bg-zinc-100 text-zinc-800 rounded border border-zinc-200">diff</span>
                <span className="px-1.5 py-0.5 bg-zinc-100 text-zinc-800 rounded border border-zinc-200">snippet</span>
                <span className="px-1.5 py-0.5 bg-zinc-100 text-zinc-800 rounded border border-zinc-200">timeline</span>
                <span className="px-1.5 py-0.5 bg-zinc-100 text-zinc-800 rounded border border-zinc-200">transcripts</span>
              </div>
            </div>
          </motion.div>

          {/* Bottom Row — Middle Card: Video & Meeting Intelligence (4 cols) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-4 bg-white border border-gray-200 hover:border-gray-300 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300 hover:-translate-y-1 group text-left flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="h-10 w-10 bg-slate-50 border border-gray-100 rounded-xl flex items-center justify-center text-slate-800">
                <Tv className="h-5 w-5 text-zinc-800" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-slate-900">Video & Meeting Intelligence</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Turn Zoom calls, design recordings, video frames, OCR, and speaker transcripts into searchable project timelines and link them to code.
                </p>
              </div>
            </div>

            {/* Visual Box */}
            <div className="border border-gray-100 rounded-xl bg-slate-50 p-3 space-y-1.5 text-[9px] font-mono text-slate-600">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                <span>Recording Extract [Frame 04:12]</span>
              </div>
              <div className="bg-white p-1 rounded border border-gray-200">
                OCR detected text: <span className="text-zinc-800 font-bold">"token validation"</span>
              </div>
              <div className="text-slate-400">Speaker Dev 1: "Let's move validation here."</div>
            </div>
          </motion.div>

          {/* Bottom Row — Right Card: AI Agent Context Layer (4 cols) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-4 bg-white border border-gray-200 hover:border-gray-300 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300 hover:-translate-y-1 group text-left flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="h-10 w-10 bg-slate-50 border border-gray-100 rounded-xl flex items-center justify-center text-slate-800">
                <Bot className="h-5 w-5 text-zinc-800" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-slate-900">AI Agent Context Layer</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Supply AI coding agents (such as Cline, Cursor, or Copilot) with crystal clear, scoped context details before they even begin refactoring.
                </p>
              </div>
            </div>

            {/* Visual Box */}
            <div className="border border-gray-100 rounded-xl bg-slate-50 p-2.5 text-[9px] font-mono space-y-1.5">
              <div className="text-slate-800 font-bold uppercase tracking-wider text-[8px]">Agent context snapshot</div>
              <div className="space-y-1 text-slate-500">
                <div className="flex items-center gap-1">
                  <span className="text-zinc-600">•</span>
                  <span>3 relevant target files selected</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-zinc-600">•</span>
                  <span>Related design parameters indexed</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-zinc-600">•</span>
                  <span>Safe edit hints loaded (Kiro cohort guidelines)</span>
                </div>
              </div>
            </div>
          </motion.div>

        </motion.div>

        {/* Section punchline */}
        <div className="text-center mt-12">
          <p className="text-base font-bold text-slate-900 font-display">
            Devaix doesn’t just remember files. <span className="text-zinc-800">It remembers the work behind them.</span>
          </p>
        </div>

      </div>
    </section>
  );
}
