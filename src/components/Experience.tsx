import { Briefcase } from "lucide-react";
import { jobs } from "../data/experience";
import { cn } from "../lib/utils";
import Confetti from "./Confetti";

export default function Experience({ detailed = false }: { detailed?: boolean } = {}) {
  return (
    <section id="experience" className="relative py-12 lg:py-14 overflow-hidden">
      <Confetti type="plus" color="#ffc531" size={20} className="top-16 left-[10%]" />
      <Confetti type="half" color="#12b3a4" size={24} className="bottom-12 right-[12%]" />

      <div className="max-w-[1280px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal text-cream border-[3px] border-ink rounded-full shadow-hard-sm mb-4">
            <Briefcase size={14} />
            <span className="text-sm font-bold">Experience</span>
          </div>
          <h2 className="font-display font-[800] text-4xl sm:text-5xl text-ink">
            Where I've{" "}
            <span className="marker-highlight marker-mustard">worked</span>
          </h2>
        </div>

        {/* Job cards */}
        <div className="grid grid-cols-1 min-[700px]:grid-cols-2 min-[1024px]:grid-cols-3 gap-6 items-stretch">
          {jobs.map((job, idx) => (
            <div
              key={job.id}
              className={cn(
                "bg-cream border-[3px] border-ink rounded-2xl p-6 shadow-hard memphis-card h-full"
              )}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              {/* Icon chip */}
              <div
                className="w-12 h-12 rounded-xl border-[3px] border-ink flex items-center justify-center mb-4"
                style={{ backgroundColor: job.color }}
              >
                <Briefcase size={20} className="text-cream" />
              </div>

              <h3 className="font-display font-bold text-[22px] text-ink">{job.company}</h3>
              <div className="flex items-center gap-2 mt-1 mb-3">
                <span className="text-[15px] font-medium text-ink/60">{job.role}</span>
                <span className="text-xs text-ink/40">|</span>
                <span className="text-xs font-bold text-ink/50">{job.period}</span>
              </div>

              <ul className="space-y-2">
                {job.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex gap-2 text-[15px] text-ink/70 leading-[1.5]">
                    <span
                      className="mt-1.5 w-2 h-2 rounded-full border-[2px] border-ink flex-shrink-0"
                      style={{ backgroundColor: job.color }}
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {detailed && <div className="grid sm:grid-cols-3 gap-4 mt-10">{[["4", "full-stack projects"], ["1", "live store"], ["2", "years client-facing"]].map(([value, label]) => <article key={label} className="p-5 bg-mustard border-[3px] border-ink rounded-xl shadow-hard-sm memphis-card"><strong className="font-display text-3xl">{value}</strong><h3 className="font-bold">{label}</h3></article>)}</div>}
      </div>
    </section>
  );
}
