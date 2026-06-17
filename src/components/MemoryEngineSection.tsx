import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Cpu,
  ArrowDown,
  GitCompare,
  FileSpreadsheet,
  Tv2,
  FileText,
  UserCheck,
  Code2,
  CheckCircle,
  Clock,
  Sparkles,
  Layers,
  ChevronRight
} from "lucide-react";

export default function MemoryEngineSection() {
  const [activeOutputStep, setActiveOutputStep] = useState<number>(0);

  const steps = [
    {
      num: "01",
      title: "Signals Flow In",
      text: "Devaix watches development activity as it happens — file changes, diffs, deleted files, renamed files, meetings, videos, OCR frames, transcripts, and notes."
    },
    {
      num: "02",
      title: "The Memory Engine Connects Them",
      text: "Devaix does not store events as isolated logs. It links them by file, feature, time, session, decision, and meaning."
    },
    {
      num: "03",
      title: "Developers Ask the Project",
      text: "Instead of digging through commits, folders, videos, and notes, developers ask one simple conversational question: 'Why was authentication refactored last week?'"
    },
    {
      num: "04",
      title: "Evidence Comes Back",
      text: "Devaix returns affected files, summaries, timelines, snippets, transcripts, and next steps. You get actual truth, with direct citations."
    }
  ];

  // Auto-cycling active step demo
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveOutputStep((prev) => (prev + 1) % 4);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const signalCards = [
    { icon: Code2, label: "Code Diff", color: "text-zinc-600 bg-zinc-100/50 border-zinc-200", delay: 0 },
    { icon: FileSpreadsheet, label: "Meeting Note", color: "text-emerald-500 bg-emerald-50/50 border-emerald-100", delay: 0.3 },
    { icon: Tv2, label: "OCR Frame", color: "text-zinc-600 bg-zinc-100/50 border-zinc-200", delay: 0.6 },
    { icon: FileText, label: "Transcript", color: "text-amber-500 bg-amber-50/50 border-amber-100", delay: 0.9 },
    { icon: Clock, label: "File Event", color: "text-pink-500 bg-pink-50/50 border-pink-100", delay: 1.2 },
    { icon: UserCheck, label: "Decision Note", color: "text-slate-500 bg-slate-50/50 border-slate-200", delay: 1.5 }
  ];

  return (
    <section id="engine-section" className="py-20 md:py-28 bg-transparent border-b border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3 text-slate-400 select-none pb-2">
            <span className="text-[10px] uppercase font-mono tracking-[0.3em] font-bold text-zinc-800">Core Technology</span>
            
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Your project leaves a trail. <br />
            <span className="text-zinc-800">Devaix turns it into memory.</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Every file edit, meeting moment, transcript, screen frame, and decision becomes a signal. Devaix captures those signals, connects them, and turns them into answers developers can trust.
          </p>
        </div>

        {/* The Memory Engine Visual Workspace */}
        <div className="max-w-5xl mx-auto bg-slate-50 border border-gray-200/60 rounded-3xl p-6 md:p-10 shadow-inner grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          
          {/* Column Left: Input Signals & Engine Diagram */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center min-h-[380px] p-4 bg-white/40 rounded-2xl border border-gray-200/50">
            
            {/* Background SVG connecting line network */}
            <svg className="absolute inset-0 w-full h-full text-slate-200 select-none pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <line x1="15%" y1="20%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4" />
              <line x1="85%" y1="20%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4" />
              <line x1="15%" y1="50%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4" />
              <line x1="85%" y1="50%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4" />
              <line x1="15%" y1="80%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4" />
              <line x1="85%" y1="80%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4" />
            </svg>

            {/* Central Engine Card */}
            <motion.div
              animate={{
                boxShadow: ["0 4px 6px -1px rgba(37,99,235,0.06), 0 2px 4px -1px rgba(37,99,235,0.06)", "0 10px 15px -3px rgba(37,99,235,0.12), 0 4px 6px -2px rgba(37,99,235,0.1)", "0 4px 6px -1px rgba(37,99,235,0.06), 0 2px 4px -1px rgba(37,99,235,0.06)"]
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative z-10 bg-slate-900 text-white rounded-2xl p-5 border border-slate-950 text-center w-52 shadow-xl"
            >
              <Cpu className="h-8 w-8 text-zinc-600 mx-auto mb-2.5 animate-spin" style={{ animationDuration: "12s" }} />
              <h4 className="font-display font-bold text-sm tracking-tight text-white mb-1">
                Devaix Engine
              </h4>
              <div className="flex flex-wrap justify-center gap-1 pt-1.5 text-[8px] font-mono text-slate-400">
                <span className="px-1 py-0.2 bg-slate-800 rounded">Cap</span>
                <span className="px-1 py-0.2 bg-slate-800 rounded">Link</span>
                <span className="px-1 py-0.2 bg-slate-800 rounded">Ret</span>
                <span className="px-1 py-0.2 bg-slate-800 rounded">Exp</span>
              </div>
            </motion.div>

            {/* Positioned Floating Signal Cards */}
            <div className="absolute inset-0 pointer-events-none">
              
              {/* Card 1: Code Diff (Top Left) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3.2, delay: 0, ease: "easeInOut" }}
                className="absolute top-[10%] left-[2%] bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm text-center w-28 pointer-events-auto flex items-center gap-1.5"
              >
                <Code2 className="h-4 w-4 text-zinc-600" />
                <span className="text-[10px] font-bold text-slate-800">Code Diff</span>
              </motion.div>

              {/* Card 2: Meeting Note (Top Right) */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2.8, delay: 0.3, ease: "easeInOut" }}
                className="absolute top-[10%] right-[2%] bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm text-center w-32 pointer-events-auto flex items-center gap-1.5"
              >
                <FileSpreadsheet className="h-4 w-4 text-emerald-500" />
                <span className="text-[10px] font-bold text-slate-800">Meeting Note</span>
              </motion.div>

              {/* Card 3: OCR Frame (Middle Left) */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, delay: 0.6, ease: "easeInOut" }}
                className="absolute top-[45%] left-[-4%] bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm text-center w-28 pointer-events-auto flex items-center gap-1.5"
              >
                <Tv2 className="h-4 w-4 text-zinc-300 stroke-zinc-800" />
                <span className="text-[10px] font-bold text-slate-800">OCR Frame</span>
              </motion.div>

              {/* Card 4: Transcript (Middle Right) */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 3.0, delay: 0.9, ease: "easeInOut" }}
                className="absolute top-[45%] right-[-4%] bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm text-center w-28 pointer-events-auto flex items-center gap-1.5"
              >
                <FileText className="h-4 w-4 text-amber-500" />
                <span className="text-[10px] font-bold text-slate-800">Transcript</span>
              </motion.div>

              {/* Card 5: File Event (Bottom Left) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3.4, delay: 1.2, ease: "easeInOut" }}
                className="absolute bottom-[10%] left-[2%] bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm text-center w-28 pointer-events-auto flex items-center gap-1.5"
              >
                <Clock className="h-4 w-4 text-pink-500" />
                <span className="text-[10px] font-bold text-slate-800">File Event</span>
              </motion.div>

              {/* Card 6: Decision Note (Bottom Right) */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2.9, delay: 1.5, ease: "easeInOut" }}
                className="absolute bottom-[10%] right-[2%] bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm text-center w-32 pointer-events-auto flex items-center gap-1.5"
              >
                <UserCheck className="h-4 w-4 text-zinc-600" />
                <span className="text-[10px] font-bold text-slate-800">Decision Note</span>
              </motion.div>

            </div>
          </div>

          {/* Column Right: Active Memory Outlines */}
          <div className="lg:col-span-6 space-y-5 text-left">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold text-zinc-800 uppercase tracking-widest block">
                Structured knowledge outcomes
              </span>
              <h4 className="font-display font-semibold text-lg text-slate-900">
                Grounded Answers on Demand
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Connect the scattered dots automatically. Hover below to explore the structures Devaix constructs dynamically inside each developer session.
              </p>
            </div>

            {/* Output chips selector */}
            <div className="flex flex-wrap gap-1.5 pb-2">
              {["Summary", "Timeline", "Files", "Evidence", "Next Step"].map((chipLabel, idx) => (
                <button
                  key={idx}
                  onMouseEnter={() => setActiveOutputStep(idx)}
                  className={`px-3 py-1 text-[10px] font-mono font-bold rounded-full border transition cursor-default ${
                    activeOutputStep === idx
                      ? "bg-slate-900 border-slate-950 text-white"
                      : "bg-white border-gray-200 text-slate-600 hover:border-gray-300"
                  }`}
                >
                  {chipLabel}
                </button>
              ))}
            </div>

            {/* Dynamic Result panel code block */}
            <div className="min-h-[140px] bg-slate-900 rounded-xl p-4 border border-slate-950 shadow-inner text-white font-mono text-xs relative overflow-hidden flex flex-col justify-between">
              {/* Glowing accent border */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-zinc-600 via-emerald-500 to-transparent" />

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold border-b border-slate-800 pb-1.5">
                  <Sparkles className="h-3 w-3 text-zinc-600" />
                  <span>OUTPUT LAYER PROTO: [STEP {activeOutputStep + 1}]</span>
                </div>

                <AnimatePresence mode="wait">
                  {activeOutputStep === 0 && (
                    <motion.p
                      key="summary-out"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-slate-200 text-[11px] leading-relaxed"
                    >
                      "Highly structured digest outlining the core motivation, target components, and active files modified over the custom timeframe. Fully searchable."
                    </motion.p>
                  )}
                  {activeOutputStep === 1 && (
                    <motion.div
                      key="timeline-out"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-1 text-slate-200 text-[10px]"
                    >
                      <div>• Monday: auth_service.py payload structure refactored</div>
                      <div>• Tuesday: session_guard.js validation interceptor added</div>
                      <div>• Wednesday: route endpoints locked via middleware layers</div>
                    </motion.div>
                  )}
                  {activeOutputStep === 2 && (
                    <motion.div
                      key="files-out"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-1 text-slate-200 text-[10px]"
                    >
                      <div className="text-zinc-500">~/app/src/middleware/session_guard.js (+80 lines)</div>
                      <div className="text-zinc-400">~/app/src/services/auth_service.py (-12 lines)</div>
                      <div className="text-zinc-400">~/app/src/routes/auth_routes.js (+11 lines)</div>
                    </motion.div>
                  )}
                  {activeOutputStep === 3 && (
                    <motion.div
                      key="evidence-out"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-slate-200 text-[11px] leading-relaxed"
                    >
                      "Verified links pointing to specific Zoom speaker timestamps (Sarah at 14:02), secure Git diff blobs, and static vulnerability CVE tickets."
                    </motion.div>
                  )}
                  {activeOutputStep === 4 && (
                    <motion.div
                      key="next-out"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-amber-400 text-[11px] font-sans font-medium"
                    >
                      "Check for token expiration leaks before deploying files to production, and ensure tests mock expired states successfully."
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <span className="text-[9px] text-slate-500 text-right mt-2 self-end">
                Memory Layer Verified
              </span>
            </div>
          </div>

        </div>

        {/* Detailed Horizontal Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {steps.map((p, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200/80 rounded-2xl p-5 text-left hover:border-gray-300 hover:shadow-sm transition"
            >
              <div className="text-xs font-bold text-zinc-800 font-mono mb-2 uppercase tracking-wide">
                Phase {p.num}
              </div>
              <h4 className="font-display font-bold text-sm text-slate-900 mb-1.5">
                {p.title}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}
        </div>

        {/* Closing punchline */}
        <div className="text-center mt-14">
          <p className="text-base font-bold text-slate-900 font-display italic">
            "Your project doesn’t need another history tab. <span className="text-zinc-800">It needs a memory.</span>"
          </p>
        </div>

      </div>
    </section>
  );
}
