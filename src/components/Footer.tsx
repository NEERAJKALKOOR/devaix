import { Code } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToElement = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-slate-50 border-t border-gray-200/80 font-sans py-16 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-gray-200/60">
          <div className="md:col-span-4 space-y-4">
            <div
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white shadow transition group-hover:bg-zinc-800">
                <Code className="h-3.5 w-3.5" />
              </div>
              <span className="font-display text-base font-bold tracking-tight text-slate-900">
                Deva<span className="text-zinc-800">ix</span>
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Devaix is an AI memory layer for developers, active codebases, and the missing context between files, transcripts, and decisions.
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="space-y-3">
              <h4 className="text-[10px] uppercase tracking-wider font-bold text-slate-400 font-mono">
                Product Links
              </h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => scrollToElement("features-section")} className="text-xs text-slate-600 hover:text-slate-900 transition cursor-pointer">
                    Features
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToElement("engine-section")} className="text-xs text-slate-600 hover:text-slate-900 transition cursor-pointer">
                    How It Works
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToElement("roadmap-section")} className="text-xs text-slate-600 hover:text-slate-900 transition cursor-pointer">
                    Roadmap
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToElement("preview-section")} className="text-xs text-slate-600 hover:text-slate-900 transition cursor-pointer">
                    Workspace Preview
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] uppercase tracking-wider font-bold text-slate-400 font-mono">
                Company Details
              </h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => scrollToElement("difference-section")} className="text-xs text-slate-600 hover:text-slate-900 transition cursor-pointer">
                    About Devaix
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToElement("roadmap-section")} className="text-xs text-slate-600 hover:text-slate-900 transition cursor-pointer">
                    Sprint Log
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToElement("cta-section")} className="text-xs text-slate-600 hover:text-slate-900 transition cursor-pointer">
                    Join Early Access
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] uppercase tracking-wider font-bold text-slate-400 font-mono">
                Build Vision
              </h4>
              <ul className="space-y-2 text-xs text-slate-500">
                <li>Local-first memory</li>
                <li>AWS-powered scale</li>
                <li>AI agent context layer</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] uppercase tracking-wider font-bold text-slate-400 font-mono">
                Contact
              </h4>
              <div className="space-y-2">
                <a
                  href="mailto:founder@devaix.live"
                  className="inline-block text-xs font-semibold text-zinc-800 hover:text-zinc-900 font-mono tracking-tight break-all"
                >
                  founder@devaix.live
                </a>
                <p className="text-[10px] text-slate-400 leading-normal font-sans">
                  Have questions or need team support? Reach out directly.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-400 gap-4">
          <div>&copy; {currentYear} Devaix Inc.</div>
          <div className="flex gap-4">
            <a href="/privacy.html" className="hover:text-slate-700 transition">
              Privacy Policy
            </a>
            <span>&middot;</span>
            <a href="/terms.html" className="hover:text-slate-700 transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
