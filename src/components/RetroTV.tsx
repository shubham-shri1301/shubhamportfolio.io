import { useRef, useState, useEffect, useCallback } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function RetroTV() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.6);
  const [videoError, setVideoError] = useState(false);
  const [hasAudio, setHasAudio] = useState(true);

  /* Detect prefers-reduced-motion */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* Initial autoplay (muted) unless reduced motion is enabled */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.volume = volume;

    if (reducedMotion) {
      v.pause();
      setPlaying(false);
      return;
    }

    v.play()
      .then(() => setPlaying(true))
      .catch(() => {
        setPlaying(false);
      });
  }, [reducedMotion]);

  /* Pause & mute when scrolled out of view; resume muted when back in view */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const v = videoRef.current;
        if (!v) return;

        if (!entry.isIntersecting) {
          v.pause();
          v.muted = true;
          setPlaying(false);
          setMuted(true);
        } else if (!reducedMotion) {
          v.muted = true;
          setMuted(true);
          v.play()
            .then(() => setPlaying(true))
            .catch(() => setPlaying(false));
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  /* Pause when browser tab is hidden */
  useEffect(() => {
    const handleVisibility = () => {
      const v = videoRef.current;
      if (!v) return;
      if (document.hidden) {
        v.pause();
        setPlaying(false);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  /* Check if video has an audio track once metadata loads */
  const handleLoadedMetadata = () => {
    const v = videoRef.current as (HTMLVideoElement & {
      mozHasAudio?: boolean;
      audioTracks?: { length: number };
    }) | null;
    if (!v) return;
    if (typeof v.mozHasAudio === "boolean") {
      setHasAudio(v.mozHasAudio);
    } else if (v.audioTracks && typeof v.audioTracks.length === "number") {
      setHasAudio(v.audioTracks.length > 0);
    }
  };

  /* Play/Pause toggle (independent of sound) */
  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      v.pause();
      setPlaying(false);
    }
  }, []);

  /* Sound toggle (unmutes, sets volume 0.6 on first unmute, ensures playback) */
  const toggleSound = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;

    if (muted) {
      const nextVol = volume > 0 ? volume : 0.6;
      v.muted = false;
      v.volume = nextVol;
      setVolume(nextVol);
      setMuted(false);
      v.play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      v.muted = true;
      setMuted(true);
    }
  }, [muted, volume]);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = parseFloat(e.target.value);
    setVolume(next);
    const v = videoRef.current;
    if (!v) return;
    v.volume = next;
    if (next === 0) {
      v.muted = true;
      setMuted(true);
    } else if (v.muted) {
      v.muted = false;
      setMuted(false);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-[420px] mx-auto select-none">
      {/* Antenna */}
      <div className="flex justify-center mb-[-8px] relative z-10">
        <div
          className="w-[3px] h-16 bg-ink origin-bottom"
          style={{ animation: "antenna-sway 3s ease-in-out infinite" }}
        />
        <div
          className="w-[3px] h-16 bg-ink origin-bottom ml-8"
          style={{
            animation: "antenna-sway 3s ease-in-out infinite",
            animationDelay: "0.3s",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-mustard border-[2px] border-ink" />
      </div>

      {/* TV Cabinet */}
      <div className="relative bg-coral border-[3px] border-ink rounded-2xl p-4 shadow-hard">
        {/* Screen bezel */}
        <div className="relative bg-ink rounded-xl overflow-hidden aspect-video border-[3px] border-ink">
          {videoError ? (
            <div className="w-full h-full bg-[#2a2a2a] flex items-center justify-center">
              <span className="font-display text-cream/60 text-lg">No signal</span>
            </div>
          ) : (
            <video
              ref={videoRef}
              src="/assets/hero-bg.mp4"
              poster="/og-image.png"
              autoPlay={!reducedMotion}
              muted
              loop
              playsInline
              preload="metadata"
              onLoadedMetadata={handleLoadedMetadata}
              onError={() => setVideoError(true)}
              className="w-full h-full object-cover"
            />
          )}

          {/* Scanline overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)",
              animation: "scanline 8s linear infinite",
            }}
          />

          {/* Channel chip */}
          <div className="absolute top-2 right-2 bg-mustard text-ink text-xs font-bold px-2 py-0.5 rounded border-[2px] border-ink">
            CH 01
          </div>
        </div>

        {/* Controls row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mt-3 px-1">
          {/* Knobs (mustard knob toggles mute) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? "Turn sound on" : "Turn sound off"}
              aria-pressed={!muted}
              title={!hasAudio ? "No audio in this video" : muted ? "Turn sound on" : "Turn sound off"}
              className="w-6 h-6 rounded-full bg-mustard border-[2px] border-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink hover:scale-105 transition-transform"
            />
            <div className="w-5 h-5 rounded-full bg-teal border-[2px] border-ink" />
            <div className="w-5 h-5 rounded-full bg-violet border-[2px] border-ink" />
          </div>

          {/* Volume slider when sound is on */}
          {!muted && (
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={handleVolumeChange}
              aria-label="TV volume"
              className="w-20 sm:w-24 h-2.5 bg-cream border-[2px] border-ink rounded-full appearance-none cursor-pointer accent-coral [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-coral [&::-webkit-slider-thumb]:border-[2px] [&::-webkit-slider-thumb]:border-ink"
            />
          )}

          {/* Sound & Play/Pause buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? "Turn sound on" : "Turn sound off"}
              aria-pressed={!muted}
              title={!hasAudio ? "No audio in this video" : muted ? "Turn sound on" : "Turn sound off"}
              className="w-11 h-11 rounded-full bg-mustard text-ink border-[3px] border-ink shadow-hard-sm memphis-card flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>

            <button
              type="button"
              onClick={togglePlay}
              className="w-11 h-11 rounded-full bg-cream text-ink border-[3px] border-ink shadow-hard-sm memphis-card flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              aria-label={playing ? "Pause video" : "Play video"}
              aria-pressed={playing}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Legs */}
      <div className="flex justify-between px-8 mt-[-2px]">
        <div className="w-3 h-8 bg-ink rounded-b-sm -rotate-6" />
        <div className="w-3 h-8 bg-ink rounded-b-sm rotate-6" />
      </div>
    </div>
  );
}
