import { Briefcase } from "lucide-react";
import { jobs } from "../data/experience";
import { useInView } from "../hooks/useInView";
import { cn } from "../lib/utils";
import Confetti from "./Confetti";

export default function Experience() {
  const { ref, inView } = useInView({ rootMargin: "0px 0px -100px 0px" });

  return (
    <section id="experience" className="relative py-20 overflow-hidden" ref={ref}>
      <Confetti type="plus" color="#ffc531" size={20} className="top-16 left-[10%]" />
      <Confetti type="half" color="#12b3a4" size={24} className="bottom-12 right-[12%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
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
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {jobs.map((job, idx) => (
            <div
              key={job.id}
              className={cn(
                "bg-cream border-[3px] border-ink rounded-2xl p-6 shadow-hard memphis-card transition-all duration-500",
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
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

              <h3 className="font-display font-bold text-xl text-ink">{job.company}</h3>
              <div className="flex items-center gap-2 mt-1 mb-3">
                <span className="text-sm font-medium text-ink/60">{job.role}</span>
                <span className="text-xs text-ink/40">|</span>
                <span className="text-xs font-bold text-ink/50">{job.period}</span>
              </div>

              <ul className="space-y-2">
                {job.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex gap-2 text-sm text-ink/70 leading-relaxed">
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
      </div>
    </section>
  );
}
