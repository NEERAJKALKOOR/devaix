import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  FileCode,
  Calendar,
  Layers,
  ChevronRight,
  Database,
  ArrowRight,
  Sparkles,
  ExternalLink,
  GitBranch,
  Video
} from "lucide-react";

export default function HeroDashboardMockup() {
  const [activeFile, setActiveFile] = useState<string>("session_guard.js");
  const [typedQuery, setTypedQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [highlightedEvidence, setHighlightedEvidence] = useState<string | null>(null);

  const fullQuery = "What changed in authentication last week, and why?";

  // Typing simulator
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullQuery.length) {
        setTypedQuery((prev) => prev + fullQuery.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setShowResults(true);
        }, 500);
      }
    }, 60);

    return () => clearInterval(interval);
  }, []);

  const files = [
    {
      name: "session_guard.js",
      type: "middleware",
      desc: "New middleware verifies active sessions.",
      diff: "@@ -1,3 +1,15 @@\n+ export function sessionGuard(req, res, next) {\n+   const token = req.headers['authorization'];\n+   if (!token) return res.status(401).send('Unauthorized');\n+   const session = sessionStore.verify(token);\n+   if (!session) return res.status(403).send('Expired session');\n+   req.session = session;\n+   next();\n+ }"
    },
    {
      name: "auth_service.py",
      type: "service",
      desc: "Login validation simplified; token generation separated from request handling.",
      diff: "@@ -40,11 +40,5 @@\n- def authenticate_user(user, password):\n-     # mixed responsibilities and token storage inside session store\n+ def login_user(username, password):\n+     valid = credentials.validate(username, password)\n+     return generate_auth_token(username) if valid else None"
    },
    {
      name: "auth_routes.js",
      type: "route",
      desc: "Login and logout routes updated for the new middleware flow.",
      diff: "@@ -12,4 +12,4 @@\n- router.post('/logout', logoutController);\n- router.get('/profile', getProfile);\n+ router.post('/logout', sessionGuard, logoutController);\n+ router.get('/profile', sessionGuard, getProfile);"
    },
    {
      name: "project_notes.md",
      type: "notes",
      desc: "Meeting note mentions moving validation out of controller.",
      diff: "## Decision Item (June 10)\n- Move authentication validation to dedicated middleware layer\n- Prevents redundant session lookups on profile, settings & data endpoints."
    }
  ];

  const timelineItems = [
    { time: "Mon, 10:42 AM", title: "Login controller modified", badge: "Code", desc: "auth_service.py payload structure refactored." },
    { time: "Mon, 11:18 AM", title: "Session middleware added", badge: "Code", desc: "Created session_guard.js to isolate validation." },
    { time: "Tue, 3:05 PM", title: "Logout route updated", badge: "Code", desc: "Appended sessionGuard middleware to auth_routes.js" },
    { time: "Wed, 6:30 PM", title: "Meeting transcript confirms refactor", badge: "Meeting Docs", desc: "Sprint sync: Devs vote to deprecate controllers validation logic." }
  ];

  const evidenceChips = [
    { id: "diff", label: "Code Diff", count: 3 },
    { id: "transcript", label: "Meeting Transcript", count: 12 },
    { id: "timeline", label: "File Timeline", count: 4 },
    { id: "notes", label: "Developer Notes", count: 1 },
    { id: "routes", label: "Related Routes", count: 2 }
  ];

  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-xl transition-all duration-300 hover:shadow-2xl hover:translate-y-[-2px] relative overflow-hidden font-sans">
      {/* Top Bar Decoration */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-400/80"></span>
          <span className="h-3 w-3 rounded-full bg-yellow-400/80"></span>
          <span className="h-3 w-3 rounded-full bg-green-400/80"></span>
          <span className="text-[11px] font-mono font-medium text-slate-400 ml-3 flex items-center gap-1">
            <GitBranch className="h-3 w-3" /> main-branch-head
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-1.5 w-1.5 rounded-full bg-zinc-600"></span>
          <span className="text-[11px] font-medium text-slate-500">Devaix Console v0.8</span>
        </div>
      </div>

      {/* Main Container */}
      <div className="space-y-4">
        {/* Mockup Ask Panel */}
        <div className="rounded-xl border border-gray-200/80 bg-slate-50 p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            <Search className="h-3.5 w-3.5 text-zinc-800" />
            <span>Ask your project anything</span>
          </div>
          <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200 px-3 py-2 shadow-sm">
            <div className="h-5 w-5 rounded bg-zinc-100 text-zinc-800 flex items-center justify-center font-mono text-xs font-bold">
              MT
            </div>
            <p className="text-sm font-medium text-slate-800 flex-1 font-mono">
              {typedQuery}
              <span className="inline-block w-1.5 h-4 bg-zinc-800 ml-0.5 animate-pulse"></span>
            </p>
          </div>
        </div>

        {/* Results Stream */}
        <AnimatePresence>
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              {/* Answer Summary Card */}
              <div className="p-4 rounded-xl border border-zinc-200 bg-zinc-100/20">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-200 text-zinc-800">
                    <Sparkles className="h-3 w-3" />
                  </div>
                  <span className="text-xs font-bold text-slate-900 font-display">
                    Answer Summary
                  </span>
                  <span className="text-[10px] font-mono text-zinc-800 bg-zinc-100 px-1.5 py-0.5 rounded ml-auto">
                    Confidence 98%
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 font-medium">
                  Authentication was refactored across the login, session, and route layers.
                  Token validation was moved into middleware (<span className="text-zinc-800 font-semibold font-mono bg-zinc-100/50 px-1 rounded border border-zinc-200/50">session_guard.js</span>)
                  to improve session safety and reduce duplicated logic as discussed in the Kiro cohort review.
                </p>
              </div>

              {/* Two Column Layout inside Dashboard */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Column Left (What Changed & File Viewer) */}
                <div className="lg:col-span-7 space-y-4">
                  {/* What Changed */}
                  <div className="rounded-xl border border-gray-200 bg-white p-3">
                    <h4 className="text-xs font-bold text-slate-900 mb-2 font-display flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-slate-400" />
                      What Changed (Files Affected)
                    </h4>
                    <div className="space-y-2">
                      {files.map((file) => (
                        <div
                          key={file.name}
                          onClick={() => setActiveFile(file.name)}
                          className={`group flex flex-col p-2 rounded-lg border text-left cursor-pointer transition ${
                            activeFile === file.name
                              ? "bg-slate-900 border-slate-950 text-white shadow-sm"
                              : "bg-slate-50 border-gray-200/70 text-slate-800 hover:bg-slate-100"
                          }`}
                        >
                          <div className="flex items-center gap-2 justify-between">
                            <span className="flex items-center gap-1.5 text-xs font-mono font-medium">
                              <FileCode className={`h-3.5 w-3.5 ${activeFile === file.name ? "text-zinc-500" : "text-slate-500"}`} />
                              {file.name}
                            </span>
                            <span className={`text-[9px] font-mono tracking-wider uppercase px-1.5 rounded ${
                              activeFile === file.name ? "bg-slate-800 text-zinc-400" : "bg-gray-200/80 text-slate-600"
                            }`}>
                              {file.type}
                            </span>
                          </div>
                          <p className={`text-[11px] mt-1 leading-normal ${activeFile === file.name ? "text-slate-300" : "text-slate-500"}`}>
                            {file.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active Diff Interactive Box */}
                  <div className="rounded-xl border border-gray-200 bg-slate-950 text-white p-3 font-mono text-[10px] shadow-inner overflow-hidden">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 mb-2 text-[9px] text-slate-400 uppercase tracking-wider">
                      <span>Interactive Diff Viewer</span>
                      <span className="text-zinc-500">active: {activeFile}</span>
                    </div>
                    <pre className="overflow-x-auto select-none max-h-[140px] leading-relaxed custom-scrollbar">
                      <code>
                        {files.find((f) => f.name === activeFile)?.diff}
                      </code>
                    </pre>
                  </div>
                </div>

                {/* Column Right (Why it changed & Timeline & Next Step) */}
                <div className="lg:col-span-5 space-y-4">
                  {/* Why It Changed */}
                  <div className="rounded-xl border border-gray-200 bg-white p-3">
                    <h4 className="text-xs font-bold text-slate-900 mb-1.5 font-display flex items-center gap-1.5">
                      <HelpCircleIcon className="h-3.5 w-3.5 text-zinc-600" />
                      Why It Changed
                    </h4>
                    <p className="text-[11px] leading-relaxed text-slate-600 bg-slate-50 p-2 rounded-lg border border-gray-100">
                      The previous login flow mixed responsibility inside custom codebases, resulting in duplicate queries. Commits list of June 10 shows the team voted to isolate validations.
                    </p>
                  </div>

                  {/* Timeline with vert line */}
                  <div className="rounded-xl border border-gray-200 bg-white p-3">
                    <h4 className="text-xs font-bold text-slate-900 mb-2.5 font-display flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      Evidence Timeline
                    </h4>
                    <div className="relative pl-3 border-l border-slate-200 space-y-3">
                      {timelineItems.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="relative group">
                          {/* Dot */}
                          <span className="absolute -left-[16.5px] top-1 h-2 w-2 rounded-full border border-white bg-slate-900 transition scale-100 group-hover:scale-125 group-hover:bg-zinc-800" />
                          <div className="text-[10px]">
                            <div className="flex items-center gap-1 text-slate-400 font-mono font-medium">
                              <span>{item.time}</span>
                              <span className="px-1 text-[8px] bg-slate-100 border border-slate-200 text-slate-600 rounded">
                                {item.badge}
                              </span>
                            </div>
                            <p className="font-semibold text-slate-800 mt-0.5">{item.title}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>


            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Inline fallback for Missing Lucide icon (HelpCircle/HelpCircleIcon has evolved etc)
function HelpCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}
