import { MapPin, Sparkles } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { cn } from "../lib/utils";
import Confetti from "./Confetti";

const SKILL_GROUPS = [
  {
    label: "Frontend",
    color: "#ff5b57",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5 & CSS3", "Tailwind CSS", "Angular"],
  },
  {
    label: "Backend & APIs",
    color: "#12b3a4",
    skills: ["Node.js", "Express", "Java", "Spring Boot", "REST APIs", "JWT Auth", "Payment gateway integration (Cashfree)", "Row Level Security"],
  },
  {
    label: "Databases",
    color: "#6b5be6",
    skills: ["MySQL", "MongoDB", "PostgreSQL", "Supabase", "SQL"],
  },
  {
    label: "AI",
    color: "#ffc531",
    skills: ["Agentic AI", "LLMs", "Prompt Design", "OpenAI APIs"],
  },
  {
    label: "Tools",
    color: "#3aa0ff",
    skills: ["Git & GitHub", "Docker", "Postman", "Linux", "Vite", "Vercel"],
  },
];

export default function About({ preview = false, detailed = false }: { preview?: boolean; detailed?: boolean } = {}) {
  const { ref, inView } = useInView({ rootMargin: "0px 0px -80px 0px" });

  return (
    <section id="about" className="relative py-20 overflow-hidden" ref={ref}>
      <Confetti type="quarter" color="#12b3a4" size={28} className="top-12 right-[8%]" />
      <Confetti type="zigzag" color="#ffc531" size={38} className="bottom-16 left-[6%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "grid lg:grid-cols-12 gap-12 items-center transition-all duration-500",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          {/* Left: tilted portrait with mustard half-circle */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 sm:w-80">
              {/* Mustard half-circle accent behind photo */}
              <div
                className="absolute -bottom-6 -left-6 w-52 h-26 bg-mustard border-[3px] border-ink rounded-t-full z-0"
                aria-hidden="true"
              />
              {/* Coral dot accent */}
              <div
                className="absolute -top-4 -right-4 w-10 h-10 bg-coral border-[3px] border-ink rounded-full z-20"
                aria-hidden="true"
              />
              <div className="relative z-10 bg-cream border-[3px] border-ink rounded-2xl overflow-hidden shadow-hard -rotate-2 memphis-card">
            <img
                  src="/assets/profile.jpg"
                  alt="Shubham Pramod Shrivastav wearing a navy blazer and glasses with a laptop"
                  width={640}
                  height={800}
                  className="w-full aspect-[4/5] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right: bio, looking for, skill chips */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-coral text-cream border-[3px] border-ink rounded-full shadow-hard-sm">
              <Sparkles size={14} />
              <span className="text-sm font-bold">About Me</span>
            </div>

            <h2 className="font-display font-[800] text-4xl sm:text-5xl text-ink">
              Building{" "}
              <span className="marker-highlight marker-mustard">real software</span>
              <br />
              for real problems.
            </h2>

            <p className="text-lg text-ink/80 leading-relaxed">
              {preview ? "I build useful web and mobile software, and I am currently working on an AI-assisted CRM." : <>I build software that solves real business problems, from responsive web apps
              to Android applications. I'm a B.Tech CSE graduate ('26) working with React,
              Node.js and SQL. Right now I'm building LeadPilot, an AI-assisted CRM.</>}
            </p>

            {/* Looking for card */}
            <div className="bg-cream border-[3px] border-ink rounded-xl p-4 shadow-hard-sm">
              <div className="flex items-center gap-2 font-display font-bold text-ink mb-1">
                <MapPin size={16} className="text-coral" />
                <span>Looking for</span>
              </div>
              <p className="text-sm text-ink/75 leading-relaxed">
                SDE, Full Stack, Frontend and Android roles at product companies and startups
                in Mumbai, Bengaluru, Hyderabad, Delhi NCR, plus remote and international teams.
              </p>
            </div>
            {detailed && <div className="grid sm:grid-cols-3 gap-3">{[["City", "Mumbai"], ["Languages", "Hindi and English"], ["Current focus", "AI CRM"]].map(([label, value]) => <article key={label} className="p-4 bg-mustard border-[3px] border-ink rounded-xl shadow-hard-sm memphis-card"><h3 className="font-bold text-sm">{label}</h3><p className="font-display font-bold text-lg">{value}</p></article>)}</div>}

            {/* Grouped skill chips */}
            <div className="space-y-3 pt-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.label} className="flex flex-wrap items-center gap-2">
                  <span
                    className="px-2.5 py-1 text-xs font-bold text-cream border-[2px] border-ink rounded-md"
                    style={{
                      backgroundColor: group.color,
                      color: group.color === "#ffc531" ? "#17140d" : "#f5efe2",
                    }}
                  >
                    {group.label}
                  </span>
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-cream text-ink text-xs font-bold border-[2px] border-ink rounded-full shadow-[2px_2px_0_#17140d]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
