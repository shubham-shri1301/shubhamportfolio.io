import { useState } from "react";

interface ProjectArtProps {
  id: string;
  initial: string;
  title: string;
  imageUrl?: string;
}

function TopIllustration({ id }: { id: string }) {
  switch (id) {
    case "leadpilot":
      return (
        <svg viewBox="0 0 240 84" className="w-full h-20" aria-hidden="true">
          {/* 4 pipeline columns */}
          {[0, 1, 2, 3].map((col) => (
            <g key={col} transform={`translate(${14 + col * 44}, 14)`}>
              <rect
                x="0"
                y="0"
                width="36"
                height="54"
                rx="6"
                fill="#f5efe2"
                stroke="#17140d"
                strokeWidth="3"
              />
              <circle
                cx="18"
                cy="16"
                r="5"
                fill={col === 3 ? "#12b3a4" : "#ffc531"}
                stroke="#17140d"
                strokeWidth="2.5"
              />
              <line
                x1="8"
                y1="32"
                x2="28"
                y2="32"
                stroke="#17140d"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="8"
                y1="42"
                x2="22"
                y2="42"
                stroke="#17140d"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          ))}
          {/* Small bell icon */}
          <g transform="translate(194, 16)">
            <path
              d="M14 4 C8 4 6 9 6 15 L4 21 L24 21 L22 15 C22 9 20 4 14 4 Z"
              fill="#ffc531"
              stroke="#17140d"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="14" cy="24" r="3" fill="#17140d" />
          </g>
        </svg>
      );

    case "alt-routes":
      return (
        <svg viewBox="0 0 240 84" className="w-full h-20" aria-hidden="true">
          {/* Mini map grid */}
          <rect
            x="24"
            y="8"
            width="192"
            height="68"
            rx="10"
            fill="#f5efe2"
            stroke="#17140d"
            strokeWidth="3"
          />
          <line x1="72" y1="8" x2="72" y2="76" stroke="#17140d" strokeWidth="2" strokeOpacity="0.25" />
          <line x1="120" y1="8" x2="120" y2="76" stroke="#17140d" strokeWidth="2" strokeOpacity="0.25" />
          <line x1="168" y1="8" x2="168" y2="76" stroke="#17140d" strokeWidth="2" strokeOpacity="0.25" />
          <line x1="24" y1="32" x2="216" y2="32" stroke="#17140d" strokeWidth="2" strokeOpacity="0.25" />
          <line x1="24" y1="54" x2="216" y2="54" stroke="#17140d" strokeWidth="2" strokeOpacity="0.25" />
          {/* Curvy route line */}
          <path
            d="M 52 58 C 82 58, 92 24, 128 38 C 154 48, 166 22, 188 26"
            fill="none"
            stroke="#17140d"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Pin 1 */}
          <circle cx="52" cy="54" r="8" fill="#ff5b57" stroke="#17140d" strokeWidth="3" />
          {/* Pin 2 */}
          <circle cx="188" cy="26" r="8" fill="#ffc531" stroke="#17140d" strokeWidth="3" />
        </svg>
      );

    case "ssh-clustering":
      return (
        <svg viewBox="0 0 240 84" className="w-full h-20" aria-hidden="true">
          {/* Cluster 1: mustard */}
          <circle cx="52" cy="28" r="7" fill="#ffc531" stroke="#17140d" strokeWidth="3" />
          <circle cx="70" cy="40" r="6" fill="#ffc531" stroke="#17140d" strokeWidth="3" />
          <circle cx="48" cy="48" r="5" fill="#ffc531" stroke="#17140d" strokeWidth="3" />
          {/* Cluster 2: coral */}
          <circle cx="122" cy="22" r="7" fill="#ff5b57" stroke="#17140d" strokeWidth="3" />
          <circle cx="138" cy="34" r="6" fill="#ff5b57" stroke="#17140d" strokeWidth="3" />
          <circle cx="114" cy="42" r="5" fill="#ff5b57" stroke="#17140d" strokeWidth="3" />
          {/* Cluster 3: cream */}
          <circle cx="182" cy="42" r="7" fill="#f5efe2" stroke="#17140d" strokeWidth="3" />
          <circle cx="198" cy="56" r="6" fill="#f5efe2" stroke="#17140d" strokeWidth="3" />
          <circle cx="170" cy="60" r="5" fill="#f5efe2" stroke="#17140d" strokeWidth="3" />
        </svg>
      );

    case "word-lookup":
    default:
      return (
        <svg viewBox="0 0 240 84" className="w-full h-20" aria-hidden="true">
          {/* Search bar */}
          <rect
            x="24"
            y="10"
            width="192"
            height="28"
            rx="14"
            fill="#f5efe2"
            stroke="#17140d"
            strokeWidth="3"
          />
          <circle cx="44" cy="24" r="6" fill="none" stroke="#17140d" strokeWidth="3" />
          <line x1="49" y1="29" x2="54" y2="34" stroke="#17140d" strokeWidth="3" strokeLinecap="round" />
          <line x1="68" y1="24" x2="148" y2="24" stroke="#17140d" strokeWidth="3" strokeLinecap="round" />
          {/* 3 letter tiles A, B, C */}
          {["A", "B", "C"].map((letter, idx) => (
            <g key={letter} transform={`translate(${54 + idx * 48}, 46)`}>
              <rect
                x="0"
                y="0"
                width="36"
                height="30"
                rx="6"
                fill="#f5efe2"
                stroke="#17140d"
                strokeWidth="3"
              />
              <text
                x="18"
                y="21"
                textAnchor="middle"
                fill="#17140d"
                fontFamily="'Bricolage Grotesque', sans-serif"
                fontWeight="800"
                fontSize="16"
              >
                {letter}
              </text>
            </g>
          ))}
        </svg>
      );
  }
}

export default function ProjectArt({ id, initial, title, imageUrl }: ProjectArtProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={title}
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover rounded-[19px]"
      />
    );
  }

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between pt-4 px-3 overflow-hidden select-none">
      {/* Top project-specific flat SVG illustration */}
      <div className="w-full z-10">
        <TopIllustration id={id} />
      </div>

      {/* Big initial letter in upper-middle */}
      <div
        className="relative z-10 font-display font-[800] text-[84px] sm:text-[96px] leading-none text-cream -mt-2"
        style={{
          WebkitTextStroke: "3px #17140d",
        }}
        aria-hidden="true"
      >
        {initial}
      </div>

      {/* Flat cream arch silhouette rising from bottom edge */}
      <svg
        viewBox="0 0 220 110"
        className="w-[78%] h-auto -mb-[3px] z-0"
        aria-hidden="true"
      >
        <path
          d="M 10 110 L 10 80 C 10 30, 210 30, 210 80 L 210 110 Z"
          fill="#f5efe2"
          stroke="#17140d"
          strokeWidth="3"
        />
      </svg>
    </div>
  );
}
