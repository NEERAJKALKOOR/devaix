import { motion } from "motion/react";
import { GitCommit, Calendar, MessagesSquare, RefreshCcw, HelpCircle, HardDrive } from "lucide-react";

export default function ProblemSection() {
  const cards = [
    {
      icon: GitCommit,
      heading: "Git shows the change, not the story",
      text: "Commits can tell you what changed, but they rarely explain the full reason behind the decision, the meeting that triggered it, or the files connected to it."
    },
    {
      icon: Calendar,
      heading: "Meetings become invisible after they end",
      text: "Important decisions happen during calls, debugging sessions, and screen shares — then disappear into memory, notes, or recordings nobody searches."
    },
    {
      icon: MessagesSquare,
      heading: "AI coding agents forget too quickly",
      text: "Most AI tools only see the current prompt, selected files, or recent context. They don't understand how your project evolved over multiple sprints."
    },
    {
      icon: RefreshCcw,
      heading: "Developers rebuild context again & again",
      text: "Before fixing a bug or adding a feature, developers waste time asking: What changed? Why was this added? Which file caused this? What did we decide last time?"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 60, damping: 15 }
    }
  };

  return (
    <section id="problem-section" className="py-20 md:py-28 bg-transparent border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex items-center justify-center gap-3 text-slate-400 select-none pb-2"
          >
            <span className="text-[10px] uppercase font-mono tracking-[0.3em] font-bold text-amber-600">The Context Problem</span>
            
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900"
          >
            Your codebase keeps changing. <br className="hidden sm:inline" />
            <span className="text-slate-500">The reasons keep disappearing.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto"
          >
            Every feature, bug fix, meeting, refactor, and decision leaves behind scattered traces — but developers still waste hours asking what changed, why it changed, and where the real context lives.
          </motion.p>
        </div>

        {/* 2x2 Grid of Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto mb-16"
        >
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="bg-white rounded-2xl border border-gray-200/80 p-6 lg:p-8 shadow-sm transition-all duration-350 hover:shadow-md hover:border-gray-300 hover:-translate-y-1 group text-left"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 border border-gray-100 text-slate-700 transition group-hover:bg-slate-900 group-hover:text-white mb-5">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-950 mb-2 group-hover:text-zinc-800 transition-colors">
                  {card.heading}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {card.text}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Closing Punchline Statement Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-xl mx-auto bg-slate-900 text-white rounded-2xl p-6 md:p-8 text-center border border-slate-950 shadow-xl relative overflow-hidden"
        >
          {/* Decorative background grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          
          <div className="relative z-10 space-y-2">
            <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 font-mono">
              The Reality Check
            </span>
            <h3 className="font-display text-2xl font-black tracking-tight">
              The code is still there. <br />
              <span className="text-slate-400">The context is not.</span>
            </h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto pt-1">
              Devaix stops this persistent resource drain by creating an active repository memory plane.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
