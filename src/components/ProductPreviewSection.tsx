import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ListFilter,
  Search,
  MessageSquare,
  HelpCircle,
  FileCode,
  Sparkles,
  Play,
  Globe,
  Database,
  ArrowRight,
  GitCommit,
  CheckCircle2,
  Calendar,
  AlertTriangle
} from "lucide-react";

interface QueryDataset {
  query: string;
  badge: string;
  confidence: string;
  summary: string;
  why: string;
  files: { name: string; changeType: string; snippet: string }[];
  timeline: { title: string; subtitle: string; time: string; source: string }[];
  evidence: { label: string; details: string }[];
  nextStep: string;
}

export default function ProductPreviewSection() {
  const [activeTab, setActiveTab] = useState<"auth" | "s3">("auth");

  const datasets: Record<"auth" | "s3", QueryDataset> = {
    auth: {
      query: "Why was session_guard.js middleware added?",
      badge: "Authentication Plane",
      confidence: "99% Confirmed",
      summary:
        "The session_guard.js middleware was implemented to consolidate session token validation into a single, high-security gate. This replaced redundant, manual validation functions scattered across 18 unique Express router handlers.",
      why: "A security vulnerability review highlighted that 3 endpoints lacked request validators. Placing validation inside the active middleware chain guarantees global coverage and simplifies endpoint code.",
      files: [
        { name: "src/middleware/session_guard.js", changeType: "added", snippet: "const session = await db.sessions.findUnique({ token });" },
        { name: "src/routes/user_routes.js", changeType: "modified", snippet: "+ router.get('/profile', sessionGuard, getUserProfile);" },
        { name: "package.json", changeType: "modified", snippet: "+ \"jsonwebtoken\": \"^9.0.2\"" }
      ],
      timeline: [
        { title: "Vulnerability audit flagged route flaws", subtitle: "Static analysis run #410", time: "Jun 12, 09:12 AM", source: "Security Scan" },
        { title: "Team sync: Voted to implement middleware helper", subtitle: "Sprint 4 planning call transcript", time: "Jun 12, 11:30 AM", source: "Meeting Room" },
        { title: "session_guard.js committed with token validation", subtitle: "Author: Sarah Jenkins (Lead Dev)", time: "Jun 13, 02:40 PM", source: "Git Commit" },
        { title: "Router handlers cleaned and verified", subtitle: "18 API files amended with sessionGuard middleware", time: "Jun 14, 10:15 AM", source: "Git Commit" }
      ],
      evidence: [
        { label: "Git Delta", details: "+120 lines / -40 lines" },
        { label: "Sprint Transcript", details: "Sarah's sync discussion at 14:02" },
        { label: "Security Report", details: "Vulnerability CVE-2026 audit logs" },
        { label: "Architectural Guideline", details: "Conforms to JWT Standard doc" }
      ],
      nextStep: "Audit and verify token expiry configuration inside the security settings panel before deployment."
    },
    s3: {
      query: "Who decided to migrate to Amazon S3, and what was the reason?",
      badge: "Storage Infrastructure",
      confidence: "96% Confirmed",
      summary:
        "The choice to switch storage infrastructure to Amazon S3 was decided by Dave Miller (VP Engineering) during the weekly architecture alignment sync on June 04. The primary driver was cost efficiency and scaling bounds.",
      why: "The previous local filesystem mount was hitting physical inode limits and increasing backup latencies by 420%. Switching to S3 standard storage reduces monthly cost estimates by $1,200.",
      files: [
        { name: "src/lib/storage_client.ts", changeType: "modified", snippet: "import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';" },
        { name: "config/production.json", changeType: "modified", snippet: "+ \"storage_driver\": \"s3\",\n+ \"s3_bucket\": \"devaix-prod-snapshots\"" },
        { name: "docker-compose.yml", changeType: "modified", snippet: "- ./data/local_storage:/app/storage" }
      ],
      timeline: [
        { title: "Local disk warnings triggered alert", subtitle: "Inode capacity exceeded 87% threshold", time: "Jun 02, 14:15 PM", source: "CloudWatch" },
        { title: "Architectural alignment sync hosted", subtitle: "Dave: 'Let's transition local drives to AWS S3 storage'", time: "Jun 04, 11:00 AM", source: "Zoom Meeting" },
        { title: "Prototype AWS S3 Client verified", subtitle: "Created storage_client.ts with s3 upload hooks", time: "Jun 05, 16:30 PM", source: "Git Commit" },
        { title: "Backup configs removed and local block retired", subtitle: "Deprecated legacy disk cleanups task", time: "Jun 06, 09:12 AM", source: "Git Commit" }
      ],
      evidence: [
        { label: "Architecture Sync", details: "Dave Miller's core speech audio snippet" },
        { label: "CloudWatch Logs", details: "Persistent disk alert ticket #1024" },
        { label: "S3 Client Commit", details: "Initial s3 config review log" },
        { label: "AWS Cost Sheet", details: "S3 savings forecast document" }
      ],
      nextStep: "Verify that IAM policies restrict access strictly inside the Devaix environment role before pushing live."
    }
  };

  const data = datasets[activeTab];

  return (
    <section id="preview-section" className="py-20 md:py-28 bg-transparent border-b border-gray-100">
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
            <span className="text-[10px] uppercase font-mono tracking-[0.3em] font-bold text-zinc-800">Interactive Demo Center</span>

          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            See your project history come alive.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Devaix gives developers one clean workspace to search code changes, inspect timelines, trace decisions, and understand why the project evolved over time.
          </p>
        </motion.div>

        {/* Console Selector Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab("auth")}
            className={`px-4 py-2 text-xs font-bold font-mono rounded-xl border transition ${activeTab === "auth"
                ? "bg-slate-900 border-slate-950 text-white shadow-sm"
                : "bg-white border-gray-200 text-slate-600 hover:bg-gray-50"
              }`}
          >
            Tab A: Auth Consolidated Middleware
          </button>
          <button
            onClick={() => setActiveTab("s3")}
            className={`px-4 py-2 text-xs font-bold font-mono rounded-xl border transition ${activeTab === "s3"
                ? "bg-slate-900 border-slate-950 text-white shadow-sm"
                : "bg-white border-gray-200 text-slate-600 hover:bg-gray-50"
              }`}
          >
            Tab B: S3 Migration Context
          </button>
        </div>

        {/* Large Devaix Console Card */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
          className="max-w-5xl mx-auto bg-white rounded-[2rem] border border-gray-200/80 shadow-2xl hover:shadow-zinc-300/40 overflow-hidden text-left transition-shadow duration-500 hover:-translate-y-1 transform"
        >
          {/* Header Bar */}
          <div className="bg-slate-900 text-white px-5 py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-slate-950">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-zinc-800 flex items-center justify-center text-white">
                <Search className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                  Devaix Workspace
                  <span className="text-[10px] bg-slate-800 text-zinc-500 font-mono font-medium px-1.5 py-0.5 rounded">
                    PRO MODEL
                  </span>
                </h3>
                <p className="text-[10px] text-slate-400 font-mono">Connected project context: main-branch-head</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] text-slate-300 font-mono">14,210 codebase traces indexed</span>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Ask panel displaying query */}
            <div className="rounded-xl border border-gray-100 bg-slate-50 p-4 relative overflow-hidden">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
                <Search className="h-24 w-24 text-slate-900" />
              </div>
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-2">
                Ask panel query
              </span>
              <div className="flex items-center gap-3">
                <span className="text-xl text-zinc-800 font-bold font-mono">Q:</span>
                <p className="text-base font-bold text-slate-900 font-display">
                  {data.query}
                </p>
              </div>
            </div>

            {/* Answer & Why Split */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Answer block */}
              <div className="md:col-span-7 space-y-5">
                <div className="bg-zinc-100/15 border border-zinc-200 p-4 rounded-xl space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-950">
                    <Sparkles className="h-4 w-4 text-zinc-800" />
                    <span>Answer Summary</span>
                    <span className="text-[9px] font-mono bg-zinc-100 text-zinc-900 px-2 rounded-full ml-auto border border-zinc-200">
                      {data.confidence}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed font-sans font-medium">
                    {data.summary}
                  </p>
                </div>

                {/* Evidence Panel */}
                <div className="border border-gray-200/70 rounded-xl p-4 space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 font-display flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Verified Evidence Packets ({data.evidence.length})
                  </h4>
                  <div className="grid grid-cols-2 gap-2.5">
                    {data.evidence.map((ev, idx) => (
                      <div key={idx} className="bg-slate-50 border border-gray-100 rounded-lg p-2.5 text-left">
                        <span className="block text-[9px] font-mono font-semibold text-slate-400 uppercase tracking-wider">
                          Source: {ev.label}
                        </span>
                        <span className="text-xs font-semibold text-slate-800 tracking-tight block truncate">
                          {ev.details}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated Files Affected list panel */}
                <div className="border border-gray-200/70 rounded-xl p-4 space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 font-display flex items-center gap-1.5">
                    <FileCode className="h-4 w-4 text-slate-400" />
                    Codebase Change Deltas
                  </h4>
                  <div className="space-y-2">
                    {data.files.map((file, idx) => (
                      <div key={idx} className="bg-slate-50 p-2.5 rounded-lg border border-gray-200/50 flex flex-col">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-slate-800">{file.name}</span>
                          <span className={`text-[8px] font-mono font-bold px-1.5 py-0.2 rounded uppercase ${file.changeType === "added" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-zinc-100 text-zinc-900 border border-zinc-200"
                            }`}>
                            {file.changeType}
                          </span>
                        </div>
                        <div className="mt-1.5 bg-slate-950 p-1.5 rounded text-[10px] text-zinc-100 font-mono tracking-tight whitespace-pre-wrap">
                          {file.snippet}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar: Why & Timeline */}
              <div className="md:col-span-5 space-y-6">

                {/* Why it changed card */}
                <div className="border border-gray-200 p-4 rounded-xl bg-slate-50/50 space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-900 font-display flex items-center gap-1.5">
                    <HelpCircle className="h-4 w-4 text-zinc-600" />
                    The Primary Decision Drivers
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed leading-relaxed font-sans font-medium">
                    {data.why}
                  </p>
                </div>

                {/* Timeline Panel */}
                <div className="border border-gray-200/70 rounded-xl p-4 space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 font-display flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-slate-400" />
                    Timeline Flow Records
                  </h4>
                  <div className="relative border-l border-gray-200 pl-4 space-y-4">
                    {data.timeline.map((item, idx) => (
                      <div key={idx} className="relative group text-left">
                        {/* Dot keyframe marker */}
                        <div className="absolute -left-[20.5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-slate-900 shadow-sm transition-all duration-300 group-hover:bg-zinc-800 group-hover:scale-125" />
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-[9px] font-mono font-semibold text-slate-400">
                              {item.time}
                            </span>
                            <span className="text-[8px] font-mono bg-slate-100 text-slate-500 px-1 border border-gray-200/60 rounded">
                              {item.source}
                            </span>
                          </div>
                          <span className="block text-xs font-bold text-slate-800 leading-tight">
                            {item.title}
                          </span>
                          <span className="block text-[10px] text-slate-500 font-medium">
                            {item.subtitle}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Proactive warning or recommended action */}
                <div className="p-3.5 bg-amber-50/45 border border-amber-200 rounded-xl flex gap-2.5">
                  <AlertTriangle className="h-4.5 w-4.5 text-amber-600 flex-shrink-0" />
                  <div className="text-[10px] text-amber-900 leading-relaxed font-sans">
                    <span className="font-bold">Next Recommended Action:</span> {data.nextStep}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </motion.div>

        {/* Console Punchline */}
        <div className="text-center mt-12">
          <p className="text-sm font-semibold text-slate-800">
            "Not a static history log. A searchable command center for your project."
          </p>
        </div>

      </div>
    </section>
  );
}
