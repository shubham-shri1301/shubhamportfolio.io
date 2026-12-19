import { cn } from "../lib/utils";

interface ConfettiShape {
  type: "triangle" | "quarter" | "dot" | "plus" | "zigzag" | "half" | "squiggle";
  color: string;
  size?: number;
  className?: string;
}

const shapes: Record<ConfettiShape["type"], (color: string, size: number) => JSX.Element> = {
  triangle: (color, size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polygon points="12,2 22,22 2,22" fill={color} />
    </svg>
  ),
  quarter: (color, size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M0 24 A24 24 0 0 1 24 0 L24 24 Z" fill={color} />
    </svg>
  ),
  dot: (color, size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill={color} />
    </svg>
  ),
  plus: (color, size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="8" y="0" width="8" height="24" fill={color} />
      <rect x="0" y="8" width="24" height="8" fill={color} />
    </svg>
  ),
  zigzag: (color, size) => (
    <svg width={size} height={size * 0.5} viewBox="0 0 48 24" fill="none" aria-hidden="true">
      <polyline
        points="0,20 8,4 16,20 24,4 32,20 40,4 48,20"
        stroke={color}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  half: (color, size) => (
    <svg width={size} height={size / 2} viewBox="0 0 24 12" fill="none" aria-hidden="true">
      <path d="M0 12 A12 12 0 0 1 24 12 Z" fill={color} />
    </svg>
  ),
  squiggle: (color, size) => (
    <svg width={size} height={size * 0.4} viewBox="0 0 48 20" fill="none" aria-hidden="true">
      <path
        d="M2 10 C8 2, 16 18, 24 10 S40 2, 46 10"
        stroke={color}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  ),
};

const animationClasses = [
  "animate-[confetti-spin_6s_linear_infinite]",
  "animate-[confetti-sway_4s_ease-in-out_infinite]",
  "animate-[confetti-bob_3s_ease-in-out_infinite]",
  "animate-[confetti-float_5s_ease-in-out_infinite]",
];

export default function Confetti({
  type,
  color,
  size = 24,
  className,
}: ConfettiShape) {
  const anim = animationClasses[Math.floor(Math.random() * animationClasses.length)];
  return (
    <span
      className={cn("pointer-events-none select-none absolute", anim, className)}
      aria-hidden="true"
    >
      {shapes[type](color, size)}
    </span>
  );
}
