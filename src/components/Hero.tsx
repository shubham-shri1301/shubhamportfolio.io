import { ArrowDown, FileText } from "lucide-react";
import RetroTV from "./RetroTV";
import Confetti from "./Confetti";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-16"
    >
      {/* Confetti decoration */}
      <Confetti type="triangle" color="#ff5b57" size={28} className="top-24 left-[8%]" />
      <Confetti type="quarter" color="#ffc531" size={32} className="top-32 right-[12%]" />
      <Confetti type="dot" color="#12b3a4" size={16} className="bottom-24 left-[15%]" />
      <Confetti type="plus" color="#6b5be6" size={22} className="top-[60%] right-[8%]" />
      <Confetti type="zigzag" color="#3aa0ff" size={40} className="bottom-32 right-[20%]" />
      <Confetti type="squiggle" color="#ff5b57" size={36} className="top-[45%] left-[5%]" />
      <Confetti type="half" color="#ffc531" size={28} className="bottom-16 left-[40%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: editorial headline */}
          <div className="space-y-6">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-mustard border-[3px] border-ink rounded-full shadow-hard-sm">
              <span className="w-2 h-2 rounded-full bg-coral animate-pulse" />
              <span className="text-sm font-bold text-ink">Full Stack Developer</span>
            </div>

            {/* Headline */}
            <h1 className="font-display font-[800] text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98] text-ink">
              Hi, I'm{" "}
              <span className="marker-highlight marker-mustard">Shubham</span>
              <br />
              I build things
              <br />
              for the{" "}
              <span className="marker-highlight marker-teal">web</span>
            </h1>

            {/* Sub */}
            <p className="text-lg text-ink/70 max-w-lg font-body leading-relaxed">
              Full-stack developer crafting fast, accessible web applications
              with React, Node.js, and modern cloud infrastructure.
              Currently building AI-powered tools and open-source projects.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="/projects"
                onClick={(e) => { e.preventDefault(); window.history.pushState({}, "", "/projects"); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-coral text-cream font-bold border-[3px] border-ink rounded-full shadow-hard-sm memphis-card"
              >
                <ArrowDown size={18} />
                View Projects
              </a>
              <a
                href="/Shubham_Shrivastav_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-cream text-ink font-bold border-[3px] border-ink rounded-full shadow-hard-sm memphis-card"
              >
                <FileText size={18} />
                Resume
              </a>
            </div>

            {/* Trust row */}
            <div className="flex items-center gap-3 pt-4">
              {/* Overlapping avatar stack */}
              <div className="flex -space-x-2">
                <img
                  src="/assets/profile.jpg"
                  alt="Shubham"
                  width={36}
                  height={36}
                  className="w-9 h-9 rounded-full border-[2px] border-ink object-cover"
                />
                <div className="w-9 h-9 rounded-full border-[2px] border-ink bg-teal flex items-center justify-center text-xs font-bold text-cream">
                  10+
                </div>
                <div className="w-9 h-9 rounded-full border-[2px] border-ink bg-violet flex items-center justify-center text-xs font-bold text-cream">
                  AI
                </div>
              </div>
              <span className="text-sm text-ink/60 font-medium">
                4 full-stack projects shipped. 1 live e-commerce store. Currently building LeadPilot, an AI CRM.
              </span>
            </div>
          </div>

          {/* Right: Retro TV */}
          <div className="flex justify-center lg:justify-end">
            <RetroTV />
          </div>
        </div>
      </div>
    </section>
  );
}
