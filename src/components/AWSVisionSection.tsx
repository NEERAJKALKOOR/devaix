import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Cloud,
  Layers,
  Database,
  Cpu,
  Brain,
  Search,
  CheckCircle,
  HelpCircle,
  Activity,
  HardDrive,
  Network,
  User,
  Users
} from "lucide-react";

export default function AWSVisionSection() {
  const [selectedService, setSelectedService] = useState<string>("bedrock");

  const layers = [
    {
      num: 4,
      title: "Developer + AI Agent Answers",
      desc: "Summaries · Evidence · Files · Next steps · Agent-ready context",
      subtext: "Grounded semantic responses formatted for IDEs, CLI dashboards, and autonomous coding agents."
    },
    {
      num: 3,
      title: "AWS Scale Layer",
      desc: "S3 · Lambda · ECS · Bedrock · OpenSearch · DynamoDB/RDS · Kiro",
      subtext: "Secure cloud parallelization running high-throughput pipelines, OCR scanning, and vector storage.",
      highlight: true
    },
    {
      num: 2,
      title: "Devaix Memory Layer",
      desc: "Timelines · Metadata · Transcripts · Context · Evidence packets",
      subtext: "Relational knowledge maps matching developer sessions to the specific code commits they produced."
    },
    {
      num: 1,
      title: "Developer Workspace (Local Core)",
      desc: "Local folders · File watcher · Code diffs · Screen recordings · Meeting transcripts",
      subtext: "Lightweight local host monitor extracting real-time editor activity and syncing local memory keys."
    }
  ];

  const awsServices = [
    {
      id: "s3",
      name: "Amazon S3",
      role: "Long-term Memory Storage",
      desc: "Stores project snapshots, raw transcripts, screen recordings, media frames, and offline index artifacts securely. High durability ensures zero context gaps."
    },
    {
      id: "processing",
      name: "AWS Lambda / ECS",
      role: "Processing Pipelines",
      desc: "Triggers on file actions and meeting sessions. Computes code diff summaries, runs asynchronous OCR detection on media frames, and indexes files with zero CPU impact on your host."
    },
    {
      id: "bedrock",
      name: "Amazon Bedrock",
      role: "AI Reasoning & RAG Answers",
      desc: "Powers the core semantic reasoning, meeting summarization, and query execution. Ensures output answers remain grounded in actual project files and commits."
    },
    {
      id: "opensearch",
      name: "Amazon OpenSearch",
      role: "Rapid Memory Search",
      desc: "Indexes file names, text segments, transcription strings, and code snippets for instant keyword and semantic-vector lookups across terabytes of codebase history."
    },
    {
      id: "databases",
      name: "DynamoDB / RDS",
      role: "Relational Timeline Storage",
      desc: "Hosts structural timelines, developer sessions, file relationships, and user mappings with minimal read-write latencies."
    },
    {
      id: "kiro",
      name: "Kiro Integration",
      role: "Product Acceleration Engine",
      desc: "Orchestrates deployment flows, registers cohort API gateways, and supports fast infrastructure orchestration to scale Devaix globally."
    }
  ];

  return (
    <section id="aws-section" className="py-20 md:py-28 bg-transparent border-b border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="flex items-center justify-center gap-3 text-slate-400 select-none pb-2">
            <span className="text-[10px] uppercase font-mono tracking-[0.3em] font-bold text-zinc-800">Enterprise AWS Architecture</span>
            
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Built local-first. <br />
            <span className="text-slate-500">Ready to scale on AWS.</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Devaix starts where developers work — inside their project folders — and grows into a cloud-ready memory infrastructure for teams, AI agents, and long-running software projects.
          </p>
        </motion.div>

        {/* Stacked Cloud Architecture Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto mb-16">
          
          {/* Layer Stacks (7 columns) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="text-left mb-4">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                Interactive Stack View (Hover to highlight layers)
              </span>
            </div>
            
            <div className="relative space-y-3.5">
              {layers.map((layer) => (
                <div
                  key={layer.num}
                  className={`border rounded-2xl p-5 text-left transition-all duration-300 relative group overflow-hidden hover:-translate-y-1 hover:shadow-lg hover:shadow-zinc-200/50 ${
                    layer.highlight
                      ? "bg-slate-900 border-slate-950 text-white shadow-xl scale-[1.01]"
                      : "bg-white border-gray-200 text-slate-800 hover:border-gray-300 hover:bg-slate-50/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      layer.highlight ? "bg-zinc-800 text-white" : "bg-slate-100 text-slate-700"
                    }`}>
                      LAYER 0{layer.num}
                    </span>
                    <span className={`text-[10px] font-mono ${layer.highlight ? "text-slate-400" : "text-slate-400"}`}>
                      {layer.num === 1 ? "LOCAL CORE" : layer.num === 3 ? "AWS SCALE CORE" : "INTEGRATION PLANE"}
                    </span>
                  </div>

                  <h3 className={`font-display text-base font-bold ${layer.highlight ? "text-white" : "text-slate-950"}`}>
                    {layer.title}
                  </h3>
                  
                  <p className={`text-xs mt-1 leading-relaxed ${layer.highlight ? "text-slate-300" : "text-slate-500"}`}>
                    {layer.desc}
                  </p>

                  <div className={`mt-3 pt-2 text-[10px] border-t leading-normal font-medium ${
                    layer.highlight ? "border-slate-800 text-slate-400" : "border-gray-100 text-slate-400"
                  }`}>
                    {layer.subtext}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AWS Services Cards (5 columns) */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <div>
              <span className="text-[10px] font-mono font-bold text-zinc-800 uppercase tracking-widest block mb-1">
                AWS Infrastructure Nodes
              </span>
              <h4 className="font-display font-semibold text-lg text-slate-950 mb-1">
                Cloud Orchestration
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Click on any verified AWS core resource below to see how Devaix utilizes AWS Activate architecture to index project sessions.
              </p>
            </div>

            {/* Grid of AWS Services */}
            <div className="grid grid-cols-2 gap-3">
              {awsServices.map((srv) => (
                <button
                  key={srv.id}
                  onClick={() => setSelectedService(srv.id)}
                  className={`p-3 text-left border rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                    selectedService === srv.id
                      ? "bg-white border-zinc-800 ring-2 ring-zinc-100/50 shadow-md"
                      : "bg-white/70 border-gray-200/80 hover:border-gray-300"
                  }`}
                  aria-label={`Select ${srv.name}`}
                >
                  <span className="block text-xs font-bold text-slate-900 font-display">
                    {srv.name}
                  </span>
                  <span className="block text-[9px] font-mono text-slate-400 mt-0.5">
                    {srv.role}
                  </span>
                </button>
              ))}
            </div>

            {/* Explanatory Details Box */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm relative min-h-[140px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {selectedService && (
                  <motion.div
                    key={selectedService}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900 border-b border-gray-100 pb-2">
                      <Network className="h-4 w-4 text-zinc-800" />
                      <span>{awsServices.find((s) => s.id === selectedService)?.name} Roles</span>
                      <span className="text-[9px] font-mono bg-zinc-100 text-zinc-900 px-1.5 py-0.2 rounded ml-auto">
                        ACTIVE CLOUD READY
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-sans font-medium">
                      {awsServices.find((s) => s.id === selectedService)?.desc}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="text-[9px] text-slate-400 font-mono mt-4 pt-1 flex items-center justify-between border-t border-gray-100">
                <span>🛡️ Shared Responsibility Model</span>
                <span>⚡ Low Latency Edge routing</span>
              </div>
            </div>
          </div>

        </div>

        {/* Closing Lines as requested */}
        <div className="max-w-4xl mx-auto border-t border-gray-200 pt-10 text-center space-y-6">
          <p className="text-sm font-semibold text-slate-500 font-mono">
            Devaix is not just a developer tool. It is memory infrastructure for AI-native software teams.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mt-8">
            {/* Solo Developer Card */}
            <div className="relative group rounded-2xl p-px bg-gradient-to-b from-gray-200 to-transparent hover:from-slate-800 transition-all duration-500 text-left">
              <div className="absolute inset-0 bg-zinc-900/5 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative h-full bg-white/80 backdrop-blur-xl border border-white/50 rounded-[15px] p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-inner transform group-hover:scale-105 transition-transform duration-300">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-slate-400 font-bold tracking-widest uppercase block mb-0.5">Built for today</span>
                    <h3 className="font-display text-sm font-bold text-slate-900 leading-none">Solo Developers</h3>
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Runs blazingly fast in your IDE context folder. Absolute privacy with secure local encryption keys. Your code, your context.
                </p>
              </div>
            </div>

            {/* AI Team Card */}
            <div className="relative group rounded-2xl p-px bg-gradient-to-b from-gray-200 to-transparent hover:from-slate-800 transition-all duration-500 text-left">
              <div className="absolute inset-0 bg-zinc-900/5 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative h-full bg-white/80 backdrop-blur-xl border border-white/50 rounded-[15px] p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 flex items-center justify-center shadow-sm transform group-hover:scale-105 transition-transform duration-300">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-slate-400 font-bold tracking-widest uppercase block mb-0.5">Ready for tomorrow</span>
                    <h3 className="font-display text-sm font-bold text-slate-900 leading-none">AI-Native Teams</h3>
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Powers cloud memory networks enabling shared workspaces and autonomous coding agents to collaborate instantly.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
