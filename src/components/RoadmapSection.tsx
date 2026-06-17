import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Map,
  ChevronRight,
  ArrowRight,
  CheckCircle,
  HelpCircle,
  Clock,
  Pin,
  Bot,
  Layers,
  ChevronDown,
  Activity
} from "lucide-react";

interface PhaseData {
  num: string;
  action: string;
  title: string;
  tagline: string;
  badgeType: "current" | "next" | "future";
  focus: string;
  capabilities: string[];
  userValue: string;
  techStat: string;
}

export default function RoadmapSection() {
  const [selectedPhaseIdx, setSelectedPhaseIdx] = useState<number>(0);

  const phases: PhaseData[] = [
    {
      num: "01",
      action: "Capture",
      title: "Local Memory Core",
      tagline: "Capture what changed.",
      badgeType: "current",
      techStat: "io_core.fswatcher",
      focus: "File tracking, code diffs, workspace sessions, and local project activity logs.",
      capabilities: [
        "File create/edit/delete/rename tracking",
        "Readable unified code diffs",
        "Developer sessions recording",
        "Timeline history indexes",
        "Local key-value memory database"
      ],
      userValue: "Developers can finally see what changed across their project without manually searching through folders or git commits."
    },
    {
      num: "02",
      action: "Retrieve",
      title: "Queryable Code History",
      tagline: "Ask your project what happened.",
      badgeType: "next",
      techStat: "db_vector.dense",
      focus: "Natural language search across code changes, directory file states, and historical timeline events.",
      capabilities: [
        "File-based semantic search",
        "Timeline-scoped questions responder",
        "Sparse & dense vector queries",
        "Grounded code snippet citations",
        "Developer-friendly textual summaries"
      ],
      userValue: "Developers can ask: 'What changed in auth?', 'Which files were deleted?', 'Why was this route modified?'"
    },
    {
      num: "03",
      action: "Understand",
      title: "Video + Meeting Memory",
      tagline: "Make meetings searchable.",
      badgeType: "future",
      techStat: "media.whisper_ocr",
      focus: "Connecting active screens, debugging video recordings, audio transcripts, and OCR text with live file changes.",
      capabilities: [
        "Video screen frame metadata extraction",
        "High-accuracy OCR from window shares",
        "Speaker-aware audio transcript sync",
        "Topic & conversational categorization",
        "Meeting-to-code history citation mappings"
      ],
      userValue: "Decisions discussed during Zoom meetings and live debugging sessions become searchable nodes bound to the precise code they inspired."
    },
    {
      num: "04",
      action: "Equip",
      title: "AI Agent Context Layer",
      tagline: "Give AI agents the right memory.",
      badgeType: "future",
      techStat: "api.agent_context",
      focus: "Feeding high-accuracy context arrays and historical codebase decisions to autonomous coding agents (Cline/Cursor).",
      capabilities: [
        "Dynamic relevant file selectors",
        "Summarized changes tracking logs",
        "Architectural decisions indices",
        "Confidence and safe-edit directories",
        "Standardized agent-ready memory payload"
      ],
      userValue: "AI agents stop working with shallow prompts and start using real project memory, reducing code hallucinations by up to 80%."
    },
    {
      num: "05",
      action: "Scale",
      title: "Cloud Team Memory",
      tagline: "Turn project memory into team infrastructure.",
      badgeType: "future",
      techStat: "infra.lambda_sync",
      focus: "Shared memory instances, team metrics pipelines, automated cloud backups, and scalable AWS parallel processors.",
      capabilities: [
        "Shared web workspaces and access tokens",
        "Global encrypted cloud data syncing",
        "Collaborative timelines dashboard",
        "Serverless AWS parallel indexing pipelines",
        "Long-term multi-project semantic mappings"
      ],
      userValue: "Engineering teams obtain a single source of memory across codebase modifications, sprint discussions, and AI agent edits."
    }
  ];

  const currentPhase = phases[selectedPhaseIdx];

  return (
    <section id="roadmap-section" className="py-20 md:py-28 bg-transparent border-b border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3 text-slate-400 select-none pb-2">
            <span className="text-[10px] uppercase font-mono tracking-[0.3em] font-bold text-zinc-800">Evolution Roadmap</span>
            
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            From local memory to team intelligence.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Devaix begins as a local developer memory system, then grows into a shared intelligence layer for teams, AI coding agents, and cloud-scale engineering workflows.
          </p>
        </div>

        {/* Horizontal Evolution timeline track (slides/hscroll on mobile, grid on desktop) */}
        <div className="relative max-w-6xl mx-auto mb-12">
          {/* Timeline background line */}
          <div className="absolute top-[3.75rem] left-[10%] right-[10%] h-[1.5px] bg-slate-100 hidden md:block z-0" />

          {/* Cards wrapper */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
            {phases.map((p, idx) => {
              const isSelected = selectedPhaseIdx === idx;
              return (
                <button
                  key={p.num}
                  onClick={() => setSelectedPhaseIdx(idx)}
                  className={`bg-white border rounded-2xl p-5 text-left transition duration-300 relative group flex flex-col justify-between space-y-5 cursor-pointer ${
                    isSelected
                      ? "border-zinc-800 shadow-md ring-2 ring-zinc-100/50 scale-[1.01]"
                      : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
                  }`}
                  aria-label={`Select Phase ${p.num}: ${p.title}`}
                >
                  <div className="space-y-2">
                    {/* Header: Number & Tagline */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-mono font-bold ${isSelected ? "text-zinc-800" : "text-slate-400"}`}>
                        PHASE {p.num}
                      </span>
                      
                      {/* Pulse Status indicator for active phase */}
                      {p.badgeType === "current" && (
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                      )}
                    </div>

                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                      {p.action}
                    </div>

                    <h3 className="font-display font-bold text-sm text-slate-900 leading-tight">
                      {p.title}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[11px] text-slate-500 leading-tight min-h-[34px]">
                      {p.tagline}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-[10px] font-mono text-slate-400">
                      <span className="flex items-center gap-1.5 font-medium text-slate-500">
                        <span className={`h-1.5 w-1.5 rounded-full ${
                          p.badgeType === "current" ? "bg-green-500 animate-pulse" : p.badgeType === "next" ? "bg-zinc-600" : "bg-slate-300"
                        }`} />
                        {p.techStat}
                      </span>
                      <ChevronDown className={`h-3 w-3 text-slate-400 transition-transform ${isSelected ? "text-zinc-600 transform rotate-180" : ""}`} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Expanded Detail Panel below */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPhaseIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="bg-[#F8FAFC]/75 border border-gray-200/80 rounded-2xl p-6 md:p-8 text-left grid grid-cols-1 md:grid-cols-12 gap-8 shadow-inner relative"
            >
              {/* Star details mark */}
              <div className="absolute right-6 top-6 bg-white p-1.5 rounded-lg border border-gray-200 text-zinc-800">
                <Sparkles className="h-4 w-4" />
              </div>

              {/* Core Details Column */}
              <div className="md:col-span-4 space-y-4">
                <div>
                  <span className="text-[10px] font-mono font-bold text-zinc-800 uppercase tracking-widest block">
                    ACTIVE PARAMETER FOCUS
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-950 mt-1">
                    Phase {currentPhase.num} — {currentPhase.title}
                  </h3>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                    Phase summary Description
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
                    {currentPhase.focus}
                  </p>
                </div>

                <div className="pt-2 bg-white/70 border border-gray-200/50 rounded-xl p-3.5 space-y-1">
                  <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    Direct User Value:
                  </span>
                  <p className="text-xs text-slate-800 leading-relaxed font-sans font-semibold">
                    {currentPhase.userValue}
                  </p>
                </div>
              </div>

              {/* Key Capabilities Column */}
              <div className="md:col-span-8 space-y-4">
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    Deliverables Inside This Milestone
                  </span>
                  <h4 className="font-display font-bold text-sm text-slate-900 mt-1">
                    Key Features / Capability Deliverables ({currentPhase.capabilities.length})
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentPhase.capabilities.map((cap, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-gray-100 rounded-xl p-3 flex items-start gap-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.01)] hover:border-zinc-300 transition"
                    >
                      <CheckCircle className="h-4 w-4 text-zinc-800 mt-0.5 flex-shrink-0" />
                      <span className="text-xs font-semibold text-slate-700 leading-snug">
                        {cap}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Roadmap Slogan below */}
        <div className="max-w-4xl mx-auto mt-16 border-t border-gray-150 pt-10 text-center space-y-4">
          <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
            Evolution Slogan
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-bold text-slate-700 font-sans">
            <span>• Capture what happened</span>
            <span>• Retrieve the right context</span>
            <span>• Understand missing signals</span>
            <span>• Equip AI agents with memory</span>
            <span>• Scale it for teams</span>
          </div>
          <p className="text-[11px] text-slate-400 pt-1 max-w-lg mx-auto">
            "Devaix starts by remembering your files. It grows into memory infrastructure for the way modern teams build software."
          </p>
        </div>

      </div>
    </section>
  );
}
