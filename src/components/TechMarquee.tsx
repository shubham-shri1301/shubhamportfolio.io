import { toolsRow1, toolsRow2 } from "../data/tools";

function ToolCard({ name, initials, color, note }: { name: string; initials: string; color: string; note: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 bg-cream border-[3px] border-ink rounded-xl shadow-hard-sm flex-shrink-0 w-[250px]">
      <div
        className="w-10 h-10 rounded-lg border-[3px] border-ink flex items-center justify-center font-display font-bold text-cream text-sm flex-shrink-0"
        style={{ backgroundColor: color }}
      >
        {initials}
      </div>
      <div>
        <div className="font-bold text-sm text-ink leading-tight">{name}</div>
        <div className="text-xs text-ink/50">{note}</div>
      </div>
    </div>
  );
}

export default function TechMarquee({ detailed = false }: { detailed?: boolean } = {}) {
  return (
    <section id="tech" className="relative py-12 bg-ink overflow-hidden">
      {/* Section label */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-mustard border-[2px] border-cream/30 rounded-full">
          <h2 className="text-xs font-bold text-ink uppercase tracking-wider">Tech Stack</h2>
        </div>
      </div>

      {/* Row 1 - scroll left */}
      <div
        className="flex gap-4 mb-4"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div
          className="flex gap-4 animate-[marquee-left_30s_linear_infinite] hover:[animation-play-state:paused]"
        >
          {[...toolsRow1, ...toolsRow1].map((tool, i) => (
            <div key={`r1-${i}`} aria-hidden={i >= toolsRow1.length}>
              <ToolCard {...tool} />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 - scroll right */}
      <div
        className="flex gap-4"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div
          className="flex gap-4 animate-[marquee-right_35s_linear_infinite] hover:[animation-play-state:paused]"
        >
          {[...toolsRow2, ...toolsRow2].map((tool, i) => (
            <div key={`r2-${i}`} aria-hidden={i >= toolsRow2.length}>
              <ToolCard {...tool} />
            </div>
          ))}
        </div>
      </div>
      {detailed && <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{[{ name: "Frontend", tools: [...toolsRow1].filter((tool) => ["Next.js", "TypeScript", "React", "Tailwind CSS"].includes(tool.name)) }, { name: "Backend", tools: [...toolsRow1, ...toolsRow2].filter((tool) => ["Node.js", "Supabase", "PostgreSQL + PL/pgSQL"].includes(tool.name)) }, { name: "Database", tools: [...toolsRow2].filter((tool) => tool.name.includes("PostgreSQL")) }, { name: "Tools", tools: [...toolsRow2].filter((tool) => ["Vercel", "Resend", "Cashfree", "Google OAuth"].includes(tool.name)) }].map((group) => <section key={group.name} className="p-5 bg-cream border-[3px] border-ink rounded-2xl shadow-hard-sm memphis-card"><h2 className="font-display text-2xl font-bold mb-4">{group.name}</h2><div className="space-y-3">{group.tools.map((tool) => <div key={tool.name} className="flex items-center gap-3"><span className="w-10 h-10 rounded-full border-[3px] border-ink flex items-center justify-center text-cream font-bold" style={{ backgroundColor: tool.color }}>{tool.initials}</span><span className="font-bold">{tool.name}</span></div>)}</div></section>)}</div>}
    </section>
  );
}
