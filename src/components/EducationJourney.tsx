import { useRef, useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import { GraduationCap, BookOpen, Award, Rocket, RotateCcw } from "lucide-react";
import { milestones } from "../data/education";
import { cn } from "../lib/utils";

const ICONS: Record<string, React.ElementType> = {
  GraduationCap,
  BookOpen,
  Award,
  Rocket,
};

const DESKTOP_PATH_D =
  "M 50,75 C 130,20 210,125 290,75 C 370,20 450,125 530,75 C 610,20 680,120 740,70";
const MOBILE_PATH_D =
  "M 28,24 C 48,90 8,170 28,240 C 48,310 8,390 28,460 C 48,520 28,560 28,580";

const NODE_FRACTIONS = [0.04, 0.36, 0.68, 0.97];
const JOURNEY_DURATION = 5.1;

interface Point {
  x: number;
  y: number;
}

export default function EducationJourney({ detailed = false }: { detailed?: boolean } = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopPathRef = useRef<SVGPathElement>(null);
  const desktopDotRef = useRef<SVGCircleElement>(null);
  const mobilePathRef = useRef<SVGPathElement>(null);
  const mobileDotRef = useRef<SVGCircleElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const hasPlayedRef = useRef(false);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [litNodes, setLitNodes] = useState<boolean[]>([false, false, false, false]);
  const [desktopPoints, setDesktopPoints] = useState<Point[]>([
    { x: 50, y: 75 },
    { x: 290, y: 75 },
    { x: 530, y: 75 },
    { x: 740, y: 70 },
  ]);
  const [mobilePoints, setMobilePoints] = useState<Point[]>([
    { x: 28, y: 24 },
    { x: 28, y: 210 },
    { x: 28, y: 400 },
    { x: 28, y: 570 },
  ]);

  /* Check reduced motion */
  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotion = () => {
      setReducedMotion(mqMotion.matches);
      if (mqMotion.matches) {
        setLitNodes([true, true, true, true]);
      }
    };

    updateMotion();
    mqMotion.addEventListener("change", updateMotion);
    return () => {
      mqMotion.removeEventListener("change", updateMotion);
    };
  }, []);

  /* Compute exact node positions and path lengths on mount & resize */
  const measurePaths = useCallback(() => {
    if (desktopPathRef.current) {
      const len = desktopPathRef.current.getTotalLength();
      const pts = NODE_FRACTIONS.map((f) => {
        const pt = desktopPathRef.current!.getPointAtLength(len * f);
        return { x: pt.x, y: pt.y };
      });
      setDesktopPoints(pts);
      desktopPathRef.current.style.strokeDasharray = `${len}`;
      if (!hasPlayedRef.current && !reducedMotion) {
        desktopPathRef.current.style.strokeDashoffset = `${len}`;
      } else {
        desktopPathRef.current.style.strokeDashoffset = "0";
      }
    }

    if (mobilePathRef.current) {
      const len = mobilePathRef.current.getTotalLength();
      const pts = NODE_FRACTIONS.map((f) => {
        const pt = mobilePathRef.current!.getPointAtLength(len * f);
        return { x: pt.x, y: pt.y };
      });
      setMobilePoints(pts);
      mobilePathRef.current.style.strokeDasharray = `${len}`;
      if (!hasPlayedRef.current && !reducedMotion) {
        mobilePathRef.current.style.strokeDashoffset = `${len}`;
      } else {
        mobilePathRef.current.style.strokeDashoffset = "0";
      }
    }
  }, [reducedMotion]);

  useEffect(() => {
    measurePaths();
    window.addEventListener("resize", measurePaths, { passive: true });
    return () => window.removeEventListener("resize", measurePaths);
  }, [measurePaths]);

  /* Run GSAP auto-play timeline (4.6s, ~30% slower) */
  const playAnimation = useCallback(() => {
    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }

    const dPath = desktopPathRef.current;
    const mPath = mobilePathRef.current;
    const dLen = dPath ? dPath.getTotalLength() : 0;
    const mLen = mPath ? mPath.getTotalLength() : 0;

    if (reducedMotion) {
      if (dPath) {
        dPath.style.strokeDasharray = `${dLen}`;
        dPath.style.strokeDashoffset = "0";
      }
      if (mPath) {
        mPath.style.strokeDasharray = `${mLen}`;
        mPath.style.strokeDashoffset = "0";
      }
      setLitNodes([true, true, true, true]);
      return;
    }

    setLitNodes([false, false, false, false]);
    if (dPath) {
      dPath.style.strokeDasharray = `${dLen}`;
      dPath.style.strokeDashoffset = `${dLen}`;
      if (desktopDotRef.current && dLen > 0) {
        const startPt = dPath.getPointAtLength(0);
        desktopDotRef.current.setAttribute("cx", `${startPt.x}`);
        desktopDotRef.current.setAttribute("cy", `${startPt.y}`);
        desktopDotRef.current.style.opacity = "1";
      }
    }
    if (mPath) {
      mPath.style.strokeDasharray = `${mLen}`;
      mPath.style.strokeDashoffset = `${mLen}`;
      if (mobileDotRef.current && mLen > 0) {
        const startPt = mPath.getPointAtLength(0);
        mobileDotRef.current.setAttribute("cx", `${startPt.x}`);
        mobileDotRef.current.setAttribute("cy", `${startPt.y}`);
        mobileDotRef.current.style.opacity = "1";
      }
    }

    const state = { progress: 0 };
    const litState = [false, false, false, false];

    const tl = gsap.timeline({
      onComplete: () => {
        setLitNodes([true, true, true, true]);
      },
    });

    tl.to(state, {
      progress: 1,
      duration: JOURNEY_DURATION,
      ease: "power2.inOut",
      onUpdate: () => {
        const p = state.progress;

        if (dPath && dLen > 0) {
          dPath.style.strokeDashoffset = `${dLen * (1 - p)}`;
          if (desktopDotRef.current) {
            const pt = dPath.getPointAtLength(dLen * p);
            desktopDotRef.current.setAttribute("cx", `${pt.x}`);
            desktopDotRef.current.setAttribute("cy", `${pt.y}`);
          }
        }

        if (mPath && mLen > 0) {
          mPath.style.strokeDashoffset = `${mLen * (1 - p)}`;
          if (mobileDotRef.current) {
            const pt = mPath.getPointAtLength(mLen * p);
            mobileDotRef.current.setAttribute("cx", `${pt.x}`);
            mobileDotRef.current.setAttribute("cy", `${pt.y}`);
          }
        }

        let changed = false;
        NODE_FRACTIONS.forEach((frac, idx) => {
          if (!litState[idx] && p >= frac) {
            litState[idx] = true;
            changed = true;
          }
        });
        if (changed) {
          setLitNodes([...litState]);
        }
      },
    });

    tlRef.current = tl;
  }, [reducedMotion]);

  /* Trigger once when 35% visible */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (reducedMotion) {
      hasPlayedRef.current = true;
      setLitNodes([true, true, true, true]);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          playAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [playAnimation, reducedMotion]);

  /* Kill GSAP timeline on unmount */
  useEffect(() => {
    return () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
    };
  }, []);

  const handleReplay = () => {
    hasPlayedRef.current = true;
    playAnimation();
  };

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-center pt-[72px] pb-8 scroll-mt-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-mustard text-ink border-[3px] border-ink rounded-full shadow-hard-sm mb-2.5">
            <GraduationCap size={14} />
            <span className="text-xs sm:text-sm font-bold">Education</span>
          </div>
          <h2 className="font-display font-[800] text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
            My <span className="marker-highlight marker-teal">journey</span>
          </h2>
        </div>

        {/* Desktop Layout (md+) */}
        <div className="hidden md:block">
          <div className="relative mb-5">
            <svg
              viewBox="0 0 790 140"
              className="w-full h-[180px] lg:h-[200px] overflow-visible"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              {/* Guide dashed path */}
              <path
                d={DESKTOP_PATH_D}
                fill="none"
                stroke="#17140d"
                strokeOpacity="0.16"
                strokeWidth="4"
                strokeDasharray="8 8"
                strokeLinecap="round"
              />
              {/* Animated solid path */}
              <path
                ref={desktopPathRef}
                d={DESKTOP_PATH_D}
                fill="none"
                stroke="#17140d"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* Milestone nodes */}
              {milestones.map((m, i) => {
                const pos = desktopPoints[i];
                const lit = litNodes[i];
                return (
                  <g
                    key={m.id}
                    style={{
                      transformOrigin: `${pos.x}px ${pos.y}px`,
                      transform: lit ? "scale(1.15)" : "scale(1)",
                      transition: "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    }}
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="13"
                      fill={lit ? m.color : "#f5efe2"}
                      stroke="#17140d"
                      strokeWidth="3"
                    />
                    <text
                      x={pos.x}
                      y={pos.y - 20}
                      textAnchor="middle"
                      className="text-[13px] font-bold fill-ink"
                      fontFamily="'Bricolage Grotesque', sans-serif"
                    >
                      {m.year}
                    </text>
                  </g>
                );
              })}
              {/* Mustard runner dot */}
              {!reducedMotion && (
                <circle
                  ref={desktopDotRef}
                  cx={desktopPoints[0].x}
                  cy={desktopPoints[0].y}
                  r="8"
                  fill="#ffc531"
                  stroke="#17140d"
                  strokeWidth="3"
                  style={{ opacity: 0 }}
                />
              )}
            </svg>
          </div>

          <div className="grid grid-cols-4 gap-4 items-stretch">
            {milestones.map((m, i) => {
              const lit = litNodes[i];
              const Icon = ICONS[m.icon] || GraduationCap;
              return (
                <div
                  key={m.id}
                  className={cn(
                    "bg-cream rounded-2xl p-4 border-[3px] flex flex-col transition-all duration-[570ms]",
                    lit
                      ? "opacity-100 border-ink shadow-hard-sm translate-y-0"
                      : "opacity-35 border-ink/30 translate-y-2"
                  )}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <div
                      className="w-9 h-9 rounded-lg border-[3px] border-ink flex items-center justify-center shrink-0"
                      style={{ backgroundColor: lit ? m.color : "#e4e0d8" }}
                    >
                      <Icon
                        size={16}
                        className={
                          lit
                            ? m.color === "#ffc531"
                              ? "text-ink"
                              : "text-cream"
                            : "text-ink/40"
                        }
                      />
                    </div>
                    <span className="text-xs font-bold text-ink/60">{m.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-[18px] text-ink mb-1 leading-snug">
                    {m.title}
                  </h3>
                  <p className="text-[14px] text-ink/75 leading-snug">{m.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Layout (< md): path on left edge, cards on right */}
        <div className="md:hidden relative grid grid-cols-[52px_1fr] gap-2.5">
          <div className="relative">
            <svg
              viewBox="0 0 56 600"
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d={MOBILE_PATH_D}
                fill="none"
                stroke="#17140d"
                strokeOpacity="0.16"
                strokeWidth="4"
                strokeDasharray="8 8"
                strokeLinecap="round"
              />
              <path
                ref={mobilePathRef}
                d={MOBILE_PATH_D}
                fill="none"
                stroke="#17140d"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {milestones.map((m, i) => {
                const pos = mobilePoints[i];
                const lit = litNodes[i];
                return (
                  <g
                    key={m.id}
                    style={{
                      transformOrigin: `${pos.x}px ${pos.y}px`,
                      transform: lit ? "scale(1.15)" : "scale(1)",
                      transition: "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    }}
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="11"
                      fill={lit ? m.color : "#f5efe2"}
                      stroke="#17140d"
                      strokeWidth="3"
                    />
                  </g>
                );
              })}
              {!reducedMotion && (
                <circle
                  ref={mobileDotRef}
                  cx={mobilePoints[0].x}
                  cy={mobilePoints[0].y}
                  r="7"
                  fill="#ffc531"
                  stroke="#17140d"
                  strokeWidth="3"
                  style={{ opacity: 0 }}
                />
              )}
            </svg>
          </div>

          <div className="space-y-3">
            {milestones.map((m, i) => {
              const lit = litNodes[i];
              const Icon = ICONS[m.icon] || GraduationCap;
              return (
                <div
                  key={m.id}
                  className={cn(
                    "bg-cream rounded-2xl p-3.5 border-[3px] transition-all duration-[570ms]",
                    lit
                      ? "opacity-100 border-ink shadow-hard-sm translate-y-0"
                      : "opacity-35 border-ink/30 translate-y-2"
                  )}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <div
                      className="w-8 h-8 rounded-lg border-[3px] border-ink flex items-center justify-center shrink-0"
                      style={{ backgroundColor: lit ? m.color : "#e4e0d8" }}
                    >
                      <Icon
                        size={14}
                        className={
                          lit
                            ? m.color === "#ffc531"
                              ? "text-ink"
                              : "text-cream"
                            : "text-ink/40"
                        }
                      />
                    </div>
                    <span className="text-xs font-bold text-ink/70">{m.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-[17px] text-ink mb-1 leading-snug">
                    {m.title}
                  </h3>
                  <p className="text-[13px] text-ink/75 leading-snug">{m.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Replay pill */}
        {!reducedMotion && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-cream text-ink text-xs font-bold border-[3px] border-ink rounded-full shadow-hard-sm memphis-card cursor-pointer"
            >
              <RotateCcw size={13} />
              Replay
            </button>
          </div>
        )}
        {detailed && <div className="mt-8 flex flex-wrap justify-center gap-3">{["Oracle Certified Foundations Associate: Agentic AI", "Java Full Stack Developer (GUVI)", "Data Science (Udemy)", "HackerRank SQL"].map((cert) => <span key={cert} className="px-4 py-2 bg-mustard border-[3px] border-ink rounded-full shadow-hard-sm font-bold text-sm">{cert}</span>)}</div>}
      </div>
    </section>
  );
}
