import { motion } from "motion/react";
import {
  Feather,
  Link,
  Search,
  CheckCircle,
  HelpCircle,
  Hash,
  Sparkles,
  GitPullRequest,
  Tv,
  ListFilter
} from "lucide-react";

export default function SolutionSection() {
  const steps = [
    {
      num: "01",
      title: "Capture the Trail",
      desc: "Track diffs, file events, meetings, videos, transcripts, and decisions as your project evolves.",
      icon: Feather,
      chipColor: "bg-zinc-100 text-zinc-800 border-zinc-200",
      visual: (
        <div className="border border-gray-100 rounded-xl bg-slate-50 p-2.5 space-y-1.5 text-[10px] font-mono text-slate-500">
          <div className="flex items-center gap-1.5 bg-white p-1 rounded border border-gray-200/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
            <span className="font-semibold text-slate-800">auth_service.py</span>
            <span className="text-[8px] bg-slate-100 text-slate-500 px-1 rounded ml-auto">diff +14 lines</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white p-1 rounded border border-gray-200/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            <span className="font-semibold text-slate-800">Transcript Synced</span>
            <span className="text-[8px] bg-green-50 text-green-600 px-1 rounded ml-auto">04:12 mins</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white p-1 rounded border border-gray-200/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)] opacity-60">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
            <span>Developer logged off session</span>
          </div>
        </div>
      )
    },
    {
      num: "02",
      title: "Build the Memory",
      desc: "Structure raw activity into timelines, indexes, relationships, and searchable project context.",
      icon: Link,
      chipColor: "bg-green-50 text-green-700 border-green-100",
      visual: (
        <div className="border border-gray-100 rounded-xl bg-slate-50 p-2.5 text-[9px] font-mono space-y-2">
          <div className="flex items-center justify-between text-slate-400 border-b border-gray-200/65 pb-1 font-bold">
            <span>INDEX PLANE</span>
            <span className="text-green-600">Active Map</span>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-slate-700 pl-1">
              <span className="text-green-500 font-bold">&#8627;</span>
              <span className="font-bold">#auth-endpoint</span>
              <span className="text-slate-400 ml-1">&#8594;</span>
              <span>4 files linked</span>
            </div>
            <div className="flex items-center gap-1 text-slate-700 pl-3">
              <span className="text-slate-400 font-bold">&#8627;</span>
              <span>meeting_transcript.vtt</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400 pl-3">
              <span className="text-slate-300 font-bold">&#8627;</span>
              <span>milestone-docs.md</span>
            </div>
          </div>
        </div>
      )
    },
    {
      num: "03",
      title: "Ask the System",
      desc: "Query your project in natural language — from file changes to feature history to meeting decisions.",
      icon: Search,
      chipColor: "bg-zinc-100 text-zinc-900 border-zinc-200",
      visual: (
        <div className="border border-gray-100 rounded-xl bg-slate-50 p-2.5 space-y-1.5">
          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono">
            Project Search
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-1.5 shadow-sm text-[10px] font-mono text-slate-800 flex items-center justify-between">
            <span className="truncate">Why did we deprecate main.go?</span>
            <span className="px-1.5 py-0.2 bg-zinc-100 text-zinc-800 rounded text-[8px] font-bold">Search</span>
          </div>
          <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "30%" }}
              whileInView={{ width: "100%" }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="h-full bg-slate-900 rounded-full"
            />
          </div>
        </div>
      )
    },
    {
      num: "04",
      title: "Trust the Evidence",
      desc: "Get answers backed by code diffs, timelines, snippets, transcripts, and recommended next steps.",
      icon: CheckCircle,
      chipColor: "bg-zinc-100 text-zinc-900 border-zinc-200",
      visual: (
        <div className="border border-gray-100 rounded-xl bg-slate-50 p-2.5 text-[9px] font-mono space-y-2">
          <div className="text-slate-800 font-bold">Trace Evidence:</div>
          <div className="flex flex-wrap gap-1">
            <span className="px-1.5 py-0.5 bg-slate-900 text-white rounded font-bold text-[8px] border border-slate-900">
              auth_service.py diff
            </span>
            <span className="px-1.5 py-0.5 bg-white text-slate-600 rounded text-[8px] border border-gray-200">
              Sprint Call Transcript
            </span>
            <span className="px-1.5 py-0.5 bg-white text-slate-600 rounded text-[8px] border border-gray-200">
              Dev Session Note
            </span>
          </div>
          <div className="text-[8px] text-green-600 font-semibold flex items-center gap-1">
            <span className="h-1 w-1 rounded-full bg-green-500" />
            Grounded in active workspace.
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="solution-section" className="py-20 md:py-28 bg-transparent border-b border-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Column */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3 text-slate-400 select-none pb-2">
            <span className="text-[10px] uppercase font-mono tracking-[0.3em] font-bold text-zinc-800">Active Memory Plane</span>
            
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Stop digging through history. <br className="hidden sm:inline" />
            <span className="text-zinc-800">Start asking your project.</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Devaix builds an integrated memory layer from code diffs, file events, meetings, and transcripts — then retrieves the exact context developers need to move faster.
          </p>
        </div>

        {/* Linear Workflow Connected Cards */}
        <div className="relative mt-20 max-w-6xl mx-auto">
          {/* Horizontal line (shows on desktop only) */}
          <div className="absolute top-[3.25rem] left-[5%] right-[5%] h-px bg-gray-200 hidden md:block z-0">
            {/* Animated drawing effect via framer motion */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="h-full bg-zinc-800 origin-left"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="bg-white rounded-2xl border border-gray-200 hover:border-gray-300 p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transform transition duration-300 flex flex-col text-left space-y-4 relative group"
                >
                  {/* Circle number & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 border border-gray-100 text-slate-800 transition group-hover:bg-slate-900 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display font-black text-2xl text-slate-200 transition group-hover:text-zinc-800">
                      {step.num}
                    </span>
                  </div>

                  {/* Step copy */}
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed min-h-[50px]">
                      {step.desc}
                    </p>
                  </div>

                  {/* HTML embedded mini-visual mock */}
                  <div className="pt-2">
                    {step.visual}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Closing Headline Centered */}
        <div className="text-center mt-16">
          <p className="text-sm font-semibold text-slate-500 font-sans italic">
            "From raw activity to reliable answers — Devaix makes project history queryable."
          </p>
        </div>

      </div>
    </section>
  );
}
