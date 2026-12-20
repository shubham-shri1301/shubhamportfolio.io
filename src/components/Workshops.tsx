import { useState, useCallback, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, Code2, ExternalLink, X } from "lucide-react";
import { projects, Project } from "../data/projects";
import { cn } from "../lib/utils";
import Confetti from "./Confetti";
import ProjectArt from "./ProjectArt";
import { Link } from "react-router-dom";

export default function Workshops({ fullGrid = false }: { fullGrid?: boolean } = {}) {
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);

  const pointerStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(max-width: 639px)");

    const updateMotion = () => setReducedMotion(mqMotion.matches);
    const updateMobile = () => setIsMobile(mqMobile.matches);

    updateMotion();
    updateMobile();

    mqMotion.addEventListener("change", updateMotion);
    mqMobile.addEventListener("change", updateMobile);
    return () => {
      mqMotion.removeEventListener("change", updateMotion);
      mqMobile.removeEventListener("change", updateMobile);
    };
  }, []);

  const n = projects.length;

  /* Preload next and previous project screenshots after first paint */
  useEffect(() => {
    const nextIdx = (active + 1) % n;
    const prevIdx = (active - 1 + n) % n;
    [nextIdx, prevIdx].forEach((idx) => {
      const p = projects[idx];
      if (p.image && !failedImages[p.id]) {
        const img = new Image();
        img.src = p.image;
      }
    });
  }, [active, n, failedImages]);

  const markImageFailed = useCallback((id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const openLightbox = useCallback((project: Project) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setLightboxProject(project);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxProject(null);
    window.requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, []);

  /* Focus management & Escape handling for lightbox */
  useEffect(() => {
    if (!lightboxProject) return;
    closeButtonRef.current?.focus();

    const handleModalKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "Tab") {
        e.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleModalKey);
    return () => document.removeEventListener("keydown", handleModalKey);
  }, [lightboxProject, closeLightbox]);

  const goPrev = useCallback(() => {
    setActive((prev) => (prev - 1 + n) % n);
  }, [n]);

  const goNext = useCallback(() => {
    setActive((prev) => (prev + 1) % n);
  }, [n]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (lightboxProject) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    },
    [goPrev, goNext, lightboxProject]
  );

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) >= 40) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const activeProject = projects[active];
  const counterLabel = `${String(active + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;

  /* Render card interior: framed screenshot + title + category + 56px cream arch, or <ProjectArt /> fallback */
  const renderCardContent = (project: Project, isActive: boolean) => {
    if (!project.image || failedImages[project.id]) {
      return (
        <ProjectArt
          id={project.id}
          initial={project.initial}
          title={project.title}
        />
      );
    }

    return (
      <div className="relative w-full flex flex-col items-center gap-2 py-1 px-1 select-none">
        {/* Framed 3:2 project preview */}
        <div
          onClick={(e) => {
            if (isActive) {
              e.stopPropagation();
              openLightbox(project);
            }
          }}
          className={cn(
            "relative w-full aspect-[3/2] rounded-[14px] border-[3px] border-ink overflow-hidden shadow-hard-sm bg-cream shrink-0",
            isActive && "cursor-zoom-in"
          )}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            width={1400}
            height={768}
            loading={isActive ? "eager" : "lazy"}
            decoding="async"
            onError={() => markImageFailed(project.id)}
            style={{ objectPosition: project.imagePosition || "center" }}
            className={cn(
              "w-full h-full object-contain transition-opacity duration-500",
              isActive ? "opacity-100" : "opacity-90"
            )}
          />
          {isActive && (
            <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 bg-cream text-ink text-[10px] font-bold border-[2px] border-ink rounded-full">
              Click to enlarge
            </span>
          )}
          {project.demoUrl && (
            <span className="absolute top-2 left-2 px-2 py-0.5 bg-teal text-ink text-[10px] font-extrabold tracking-wide border-[3px] border-ink rounded-full shadow-hard-sm">
              LIVE
            </span>
          )}
        </div>

        {/* Project name + category below window */}
        <div className="w-full text-center px-1">
          <div className="font-display font-[800] text-[22px] sm:text-[24px] lg:text-[26px] leading-[1.1] text-cream line-clamp-2">
            {project.title}
          </div>
          <div className="font-body font-medium text-[13px] sm:text-[14px] text-cream/90 mt-1 line-clamp-1">
            {project.category}
          </div>
        </div>

        {/* Smaller cream arch silhouette (~56px high) at bottom edge */}
        <svg
          viewBox="0 0 220 56"
          className="w-[72%] h-[44px] sm:h-[50px] lg:h-[56px] -mb-[3px] shrink-0"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 10 56 L 10 42 C 10 12, 210 12, 210 42 L 210 56 Z"
            fill="#f5efe2"
            stroke="#17140d"
            strokeWidth="3"
          />
        </svg>
      </div>
    );
  };

  /* Reduced motion fallback: plain vertical list of 4 Memphis cards */
  if (reducedMotion) {
    return (
      <section
        id="projects"
        className="relative min-h-[100svh] flex flex-col justify-center pt-[72px] pb-12 scroll-mt-16 overflow-hidden"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-10">
            <h2 className="font-display font-[800] text-4xl sm:text-5xl text-ink leading-tight">
              The <span className="marker-highlight marker-mustard">workshops.</span>
            </h2>
            <p className="text-ink/70 mt-2.5 text-base sm:text-lg">
              Flip through my projects
            </p>
          </div>

          <div className="space-y-8">
            {projects.map((project) => (
              <article
                key={project.id}
                className="bg-cream border-[3px] border-ink rounded-[22px] p-5 sm:p-6 shadow-hard flex flex-col gap-5"
              >
                <div
                  className="relative w-full aspect-[3/2] rounded-[14px] border-[3px] border-ink overflow-hidden shadow-hard-sm"
                  style={{ backgroundColor: project.color }}
                >
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={1400}
                      height={768}
                      loading="lazy"
                      decoding="async"
                      onError={() => markImageFailed(project.id)}
                      style={{ objectPosition: project.imagePosition || "center" }}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <ProjectArt
                      id={project.id}
                      initial={project.initial}
                      title={project.title}
                    />
                  )}
                </div>
                {project.demoUrl && <span className="inline-flex w-fit px-2.5 py-1 bg-teal text-ink text-[10px] font-extrabold tracking-wide border-[3px] border-ink rounded-full shadow-hard-sm">LIVE</span>}
                <div>
                  <h3 className="font-display font-[800] text-2xl sm:text-3xl text-ink mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-ink/65 mb-3">{project.category}</p>
                  <p className="text-base text-ink/80 leading-relaxed mb-4">
                    {project.description}
                  </p>
                  {project.highlights && (
                    <ul className="text-sm text-ink/75 leading-relaxed space-y-1.5 mb-4 list-disc pl-5">
                      {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  )}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-cream text-ink text-xs font-bold border-[2px] border-ink rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={project.github || "https://github.com/Shubhamcodeing"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-coral text-cream font-bold text-sm border-[3px] border-ink rounded-full shadow-hard-sm"
                    >
                      <Code2 size={16} />
                      View code
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-cream text-ink font-bold text-sm border-[3px] border-ink rounded-full shadow-hard-sm"
                      >
                        <ExternalLink size={16} />
                        Live demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          {fullGrid && <ProjectGrid/>}
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      onKeyDown={handleKeyDown}
      className="relative min-h-[100svh] flex flex-col justify-center pt-[72px] pb-8 scroll-mt-16 overflow-hidden"
    >
      {/* Sparse Confetti */}
      <Confetti type="triangle" color="#6b5be6" size={24} className="top-24 left-[7%] z-0" />
      <Confetti type="dot" color="#ff5b57" size={16} className="bottom-20 left-[12%] z-0" />
      <Confetti type="plus" color="#12b3a4" size={20} className="top-28 right-[10%] z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center mb-6 lg:mb-8">
          <h2 className="font-display font-[800] text-4xl sm:text-5xl text-ink leading-tight">
            The <span className="marker-highlight marker-mustard">workshops.</span>
          </h2>
          <p className="text-ink/70 mt-2 text-base sm:text-lg">
            Flip through my projects
          </p>
        </div>

        {/* Two columns: Left fanned stack, Right details */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
          {/* Left: Fanned Card Stack */}
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative flex items-center justify-center overflow-hidden py-7 px-12 sm:px-16 touch-pan-y select-none"
          >
            <div className="relative grid w-[240px] items-start sm:w-[260px] lg:w-[300px]">
              {projects.map((project, i) => {
                const half = Math.floor(n / 2);
                const d = ((i - active + n + half) % n) - half;
                const absD = Math.abs(d);
                const isActive = d === 0;

                const offsetX = d * (isMobile ? 16 : 28);
                const offsetY = absD * 8;
                const rotateDeg = d * (isMobile ? 5 : 7);
                const scale = 1 - absD * 0.05;
                const zIndex = 10 - absD;
                const opacity = absD <= 1 ? 1 : 0.85;

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Select ${project.title}`}
                    aria-pressed={isActive}
                    className={cn(
                      "relative col-start-1 row-start-1 w-full h-auto rounded-[22px] border-[3px] border-ink overflow-hidden text-left cursor-pointer focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-violet",
                      isActive ? "shadow-hard" : "shadow-hard-sm"
                    )}
                    style={{
                      backgroundColor: project.color,
                      zIndex,
                      opacity,
                      transform: `translateX(${offsetX}px) translateY(${offsetY}px) rotate(${rotateDeg}deg) scale(${scale})`,
                      transition:
                        "transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  >
                    {renderCardContent(project, isActive)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Project Details */}
          <div
            aria-live="polite"
            className="min-h-[340px] flex flex-col justify-center items-center lg:items-start text-center lg:text-left"
          >
            <div
              key={activeProject.id}
              className="w-full flex flex-col items-center lg:items-start animate-fade-slide-up"
            >
              <div className="flex flex-wrap items-center gap-3 mb-2 justify-center lg:justify-start">
                <h3 className="font-display font-[800] text-3xl sm:text-[40px] text-ink leading-[1.08]">
                  {activeProject.title}
                </h3>
                {activeProject.demoUrl && <span className="inline-flex px-2.5 py-1 bg-teal text-ink text-[10px] font-extrabold tracking-wide border-[3px] border-ink rounded-full shadow-hard-sm">LIVE</span>}
              </div>

              <p className="font-medium text-base text-ink/65 mb-4">
                {activeProject.category}
              </p>

              <p className="text-[17px] sm:text-[18px] text-ink/85 leading-relaxed max-w-[480px] mb-5">
                {activeProject.description}
              </p>
              {activeProject.highlights && (
                <ul className="w-full max-w-[480px] text-sm text-ink/75 leading-relaxed space-y-1.5 mb-5 list-disc pl-5 text-left">
                  {activeProject.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              )}

              {/* Tags */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-cream text-ink text-xs font-bold border-[2px] border-ink rounded-full shadow-[3px_3px_0_#17140d]"
                  >
                    <span
                      className="w-2 h-2 rounded-full border border-ink shrink-0"
                      style={{ backgroundColor: activeProject.color }}
                      aria-hidden="true"
                    />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Controls Row: Prev, Next, Counter, View code, optional Live demo */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="w-11 h-11 rounded-full bg-cream text-ink border-[3px] border-ink shadow-hard-sm memphis-card flex items-center justify-center cursor-pointer focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-violet"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="w-11 h-11 rounded-full bg-cream text-ink border-[3px] border-ink shadow-hard-sm memphis-card flex items-center justify-center cursor-pointer focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-violet"
              >
                <ChevronRight size={20} />
              </button>

              <span className="px-3.5 py-2 bg-cream border-[3px] border-ink rounded-full text-xs font-bold text-ink shadow-hard-sm">
                {counterLabel}
              </span>

              <a
                href={activeProject.github || "https://github.com/Shubhamcodeing"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-coral text-cream font-bold text-sm border-[3px] border-ink rounded-full shadow-hard-sm memphis-card focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-violet"
              >
                <Code2 size={16} />
                View code
              </a>

              {activeProject.demoUrl && (
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-cream text-ink font-bold text-sm border-[3px] border-ink rounded-full shadow-hard-sm memphis-card focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-violet"
                >
                  <ExternalLink size={16} />
                  Live demo
                </a>
              )}
              <Link to={`/projects/${activeProject.slug}`} className="inline-flex items-center px-5 py-2.5 bg-mustard text-ink font-bold text-sm border-[3px] border-ink rounded-full shadow-hard-sm">Read more</Link>
            </div>
          </div>
        </div>
      </div>

      {fullGrid && <ProjectGrid/>}

      {/* Lightbox Modal */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxProject.title} screenshot preview`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#17140d]/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "relative max-w-[90vw] max-h-[90vh] bg-cream border-[3px] border-ink rounded-2xl p-2 shadow-hard",
              !reducedMotion && "animate-fade-slide-up"
            )}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close screenshot preview"
              className="absolute -top-4 -right-4 w-11 h-11 rounded-full bg-coral text-cream border-[3px] border-ink shadow-hard-sm memphis-card flex items-center justify-center cursor-pointer focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-violet"
            >
              <X size={20} />
            </button>

            {failedImages[lightboxProject.id] ? (
              <div className="w-[min(80vw,900px)] aspect-[3/2] overflow-hidden rounded-xl border-[2px] border-ink">
                <ProjectArt
                  id={lightboxProject.id}
                  initial={lightboxProject.initial}
                  title={lightboxProject.title}
                />
              </div>
            ) : (
              <img
                src={lightboxProject.image}
                alt={lightboxProject.imageAlt}
                onError={() => markImageFailed(lightboxProject.id)}
                className="max-w-[calc(90vw-24px)] max-h-[90vh] w-auto h-auto object-contain rounded-xl border-[2px] border-ink"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function ProjectGrid() {
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14"><h2 className="font-display font-extrabold text-3xl mb-6">All projects</h2><div className="flex flex-wrap gap-2 mb-7">{["All", "Full-stack", "AI", "Live"].map((filter, index) => <span key={filter} className={`px-4 py-2 border-[3px] border-ink rounded-full font-bold ${index === 0 ? "bg-ink text-cream" : "bg-cream"}`}>{filter}</span>)}</div><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{projects.map((project, index) => <article key={project.slug} className="bg-cream border-[3px] border-ink rounded-2xl p-4 shadow-hard-sm memphis-card" style={{ animation: "cardReveal 420ms ease both", animationDelay: `${index * 60}ms` }}><div className="aspect-[3/2] overflow-hidden border-[3px] border-ink rounded-xl bg-cream"><img src={project.image} alt={project.imageAlt} className="w-full h-full object-contain" loading="lazy"/></div><h3 className="font-display font-bold text-xl mt-4">{project.title}</h3><p className="text-sm text-ink/65 mt-1">{project.category}</p><div className="flex flex-wrap gap-2 mt-3">{project.tags.slice(0, 4).map((tag) => <span key={tag} className="px-2 py-1 text-xs font-bold border-2 border-ink rounded-full">{tag}</span>)}</div><div className="flex flex-wrap gap-2 mt-4"><Link to={`/projects/${project.slug}`} className="px-3 py-2 bg-mustard border-2 border-ink rounded-full text-sm font-bold">Read more</Link>{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="px-3 py-2 border-2 border-ink rounded-full text-sm font-bold">Live demo</a>}<a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="px-3 py-2 bg-coral text-cream border-2 border-ink rounded-full text-sm font-bold">View code</a></div></article>)}</div></div>;
}
