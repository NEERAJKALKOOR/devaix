import { useState } from "react";
import { motion } from "motion/react";
import {
  HelpCircle,
  GitBranch,
  Bot,
  Video,
  FileText,
  MousePointer,
  HelpCircle as QuestionIcon,
  PlaySquare,
  ArrowRight,
  Code,
  CheckCircle,
  Briefcase
} from "lucide-react";

export default function DifferenceSection() {
  const [activeHoverTool, setActiveHoverTool] = useState<string | null>(null);

  const scatteredTools = [
    { id: "git", label: "Git", desc: "What changed", gap: "Shows what changed. Missing why.", icon: GitBranch },
    { id: "ai", label: "AI Assistants", desc: "Code output", gap: "Generates code. Missing project memory.", icon: Bot },
    { id: "meetings", label: "Meeting Tools", desc: "Conversations", gap: "Records discussion. Missing code connection.", icon: FileText },
    { id: "notes", label: "Manual Notes", desc: "Thoughts", gap: "Relies on manual logs. Missing file automation.", icon: Briefcase },
    { id: "recordings", label: "Recordings", desc: "Raw video", gap: "Saves video. Missing search index.", icon: PlaySquare }
  ];

  const comparers = [
    {
      num: "01",
      title: "Git remembers versions.",
      highlight: "Devaix remembers context.",
      desc: "Git can show what changed in a commit file list, but Devaix helps developers understand why it changed, what files were connected, and what sprint decisions led to it."
    },
    {
      num: "02",
      title: "AI coding tools write faster.",
      highlight: "Devaix helps them think deeper.",
      desc: "Coding agents are powerful, but they need the right project context before editing. Devaix gives them relevant files, recent changes, decisions, and evidence instead of noisy file dumps."
    },
    {
      num: "03",
      title: "Meeting tools record conversations.",
      highlight: "Devaix connects them to code.",
      desc: "A transcript alone is not enough. Devaix links meeting decisions, screen activity, OCR frames, and developer discussions back to the actual codebase modifications."
    },
    {
      num: "04",
      title: "Notes store thoughts.",
      highlight: "Devaix captures work automatically.",
      desc: "Instead of depending on developers to manually document everything at the end of sprints, Devaix builds memory index trees from real developer events automatically."
    }
  ];

  return (
    <section id="difference-section" className="py-20 md:py-28 bg-transparent border-b border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3 text-slate-400 select-none pb-2">
            <span className="text-[10px] uppercase font-mono tracking-[0.3em] font-bold text-zinc-800">The Missing Layer</span>
            
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Most tools help you write code. <br />
            <span className="text-zinc-800 font-black">Devaix helps you remember why it exists.</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Git tracks commits. AI assistants generate code. Meeting tools record conversations. Devaix connects the missing context between all of them.
          </p>
        </div>

        {/* The Missing Layer Graphic visual */}
        <div className="max-w-4xl mx-auto bg-white border border-gray-200/80 rounded-3xl p-6 md:p-8 shadow-sm space-y-8 mb-16 relative overflow-hidden">
          
          <div className="text-center">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Visualizing the Context Deficit
            </span>
            <span className="text-xs text-slate-500">
              Hover on any tool on top to inspect the missing gap Devaix resolves.
            </span>
          </div>

          {/* Top Scattered Tools Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {scatteredTools.map((t) => {
              const ToolIcon = t.icon;
              return (
                <div
                  key={t.id}
                  onMouseEnter={() => setActiveHoverTool(t.id)}
                  onMouseLeave={() => setActiveHoverTool(null)}
                  className={`border rounded-2xl p-4 text-center transition cursor-default ${
                    activeHoverTool === t.id
                      ? "bg-slate-50 border-slate-900 scale-[1.02] shadow-sm animate-pulse"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 border border-gray-100/80 mx-auto text-slate-600 mb-2">
                    <ToolIcon className="h-4 w-4" />
                  </div>
                  <span className="block text-xs font-bold text-slate-900 font-display">
                    {t.label}
                  </span>
                  <span className="block text-[9px] font-mono text-slate-400">
                    {t.desc}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Connector Graphic SVG representation */}
          <div className="h-10 relative flex justify-center items-center pointer-events-none select-none">
            <svg className="h-full w-full text-slate-200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M 10,0 Q 50,50 50,100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3" />
              <path d="M 30,0 Q 50,50 50,100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3" />
              <path d="M 50,0 Q 50,50 50,100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3" />
              <path d="M 70,0 Q 50,50 50,100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3" />
              <path d="M 90,0 Q 50,50 50,100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3" />
            </svg>
          </div>

          {/* Interactive Tool Details Overlay inside graphic */}
          <div className="max-w-md mx-auto">
            {activeHoverTool ? (
              <div className="bg-slate-900 text-white rounded-xl p-3.5 border border-slate-950 shadow-md text-center text-xs animate-fadeIn">
                <span className="font-mono text-[9px] text-zinc-500 font-bold uppercase block mb-1">
                  CONTEXT GAP DETECTED IN WORKSPACE
                </span>
                <span className="font-bold text-white block mb-0.5">
                  {scatteredTools.find((s) => s.id === activeHoverTool)?.label} gap:
                </span>
                <span className="text-slate-300">
                  {scatteredTools.find((s) => s.id === activeHoverTool)?.gap}
                </span>
              </div>
            ) : (
              <div className="bg-slate-50 rounded-xl p-3.5 border border-gray-200 border-dashed text-center text-xs text-slate-400">
                <span className="font-mono text-[9px] font-bold uppercase block mb-0.5">
                  SYSTEM READY
                </span>
                <span>Select or hover any product block above to view local missing variables.</span>
              </div>
            )}
          </div>

          {/* Connected Central Devaix Outcome Card */}
          <div className="max-w-md mx-auto border border-zinc-200 rounded-3xl bg-zinc-100/15 p-5 text-center relative shadow-sm">
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-800 block mb-1 font-mono">
              THE ACTIVE MEMORY PLANE
            </span>
            <h3 className="font-display font-extrabold text-lg text-slate-950 mb-1.5 flex items-center justify-center gap-1.5">
              <span className="text-zinc-800">Devaix</span>
            </h3>
            <p className="text-[11px] font-medium leading-normal text-slate-600 max-w-sm mx-auto mb-3">
              Combines activity indicators in real-time, delivering the structural answers, evidence layers, timelines, files affected list, and AI-ready context packets.
            </p>
            <div className="flex flex-wrap justify-center gap-1.5 text-[9px] font-mono text-zinc-900">
              <span className="px-2 py-0.5 bg-zinc-200/50 rounded border border-zinc-300/50">Answers with context</span>
              <span className="px-2 py-0.5 bg-zinc-200/50 rounded border border-zinc-300/50">Unified Timeline</span>
              <span className="px-2 py-0.5 bg-zinc-200/50 rounded border border-zinc-300/50">Agent Context Packet</span>
            </div>
          </div>

        </div>

        {/* Detailed 2-column Comparison grid lines */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto text-left">
          {comparers.map((comp) => (
            <div
              key={comp.num}
              className="bg-white border border-gray-200/80 rounded-2xl p-6 lg:p-7 hover:border-gray-300 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-zinc-800 font-mono bg-zinc-100 px-2.5 py-0.5 rounded-full border border-zinc-200">
                  {comp.num}
                </span>
                <span className="text-xs font-bold text-slate-400">COMPARISON GATE</span>
              </div>
              <h3 className="font-display text-sm font-semibold text-slate-500 leading-snug">
                {comp.title}
              </h3>
              <h4 className="font-display text-base font-bold text-slate-900 mt-0.5">
                {comp.highlight}
              </h4>
              <p className="text-xs text-slate-500 mt-2.5 leading-relaxed font-sans">
                {comp.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Closing punchline */}
        <div className="text-center mt-16 max-w-lg mx-auto">
          <p className="text-sm font-semibold text-slate-500 italic">
            "Devaix doesn’t replace your developer tools. It connects the memory they leave behind."
          </p>
        </div>

      </div>
    </section>
  );
}
