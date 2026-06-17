import { useEffect, useState } from "react";
import { Code } from "lucide-react";
import StaggeredMenu from "./StaggeredMenu";

interface NavbarProps {
  onOpenEarlyAccess: () => void;
}

export default function Navbar({ onOpenEarlyAccess }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const navItems = [
    { label: "Product", link: "#problem-section" },
    { label: "Features", link: "#features-section" },
    { label: "How It Works", link: "#engine-section" },
    { label: "Vision", link: "#aws-section" },
    { label: "Roadmap", link: "#roadmap-section" },
    { label: "Contact", link: "#cta-section" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? "bg-white/60 backdrop-blur-xl border-zinc-200/50 shadow-sm py-4"
          : "bg-white/0 border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-10">
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white shadow-md transition group-hover:bg-zinc-800">
              <Code className="h-4 w-4" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              Deva<span className="text-zinc-800">ix</span>
            </span>
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <button
              id="cta-join-early-navbar"
              onClick={onOpenEarlyAccess}
              className="hidden md:inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
            >
              Join Early Access
            </button>

            <StaggeredMenu
              position="right"
              items={navItems}
              onMenuOpen={() => {}}
              onMenuClose={() => {}}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
