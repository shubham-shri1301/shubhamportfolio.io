import { Link } from "react-router-dom";
import Confetti from "./Confetti";

export default function PageBanner({ title, marker, subtitle, color = "mustard" }: { title: string; marker: string; subtitle: string; color?: "mustard" | "coral" | "teal" | "violet" }) {
  const colorClass = { mustard: "marker-mustard", coral: "marker-coral", teal: "marker-teal", violet: "marker-violet" }[color];
  return <header className="relative overflow-hidden pt-28 pb-12"><Confetti type="triangle" color="#ff5b57" size={24} className="top-24 left-[8%]"/><Confetti type="quarter" color="#ffc531" size={28} className="top-28 right-[10%]"/><Confetti type="plus" color="#12b3a4" size={20} className="bottom-8 left-[18%]"/><Confetti type="zigzag" color="#6b5be6" size={30} className="bottom-8 right-[16%]"/><div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><nav aria-label="Breadcrumb" className="text-sm font-bold mb-4"><Link to="/" className="underline underline-offset-4">Home</Link><span className="mx-2">/</span><span>{title}</span></nav><h1 tabIndex={-1} className="font-display font-[800] text-[clamp(3rem,8vw,6rem)] leading-[0.95] outline-none">{title}<span className={`marker-highlight ${colorClass}`}>.</span></h1><p className="mt-5 max-w-2xl text-lg sm:text-xl text-ink/70">{subtitle}</p></div></header>;
}
