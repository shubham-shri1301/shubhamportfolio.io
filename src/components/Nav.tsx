import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "../lib/utils";

const LINKS = [{ label: "Home", to: "/" }, { label: "Tech", to: "/tech" }, { label: "Projects", to: "/projects" }, { label: "Experience", to: "/experience" }, { label: "Education", to: "/education" }, { label: "About", to: "/about" }, { label: "Contact", to: "/contact" }];
function navClass(active: boolean) { return cn("px-3 py-1.5 rounded-md text-sm font-medium transition-colors", active ? "bg-ink text-cream" : "text-ink hover:bg-ink/10"); }
export function LogoTile({ size = 42 }: { size?: 42 | 32 }) { return <span className={cn("bg-mustard border-[3px] border-ink rounded-[10px] flex items-center justify-center font-display font-[800] shadow-hard-sm overflow-hidden shrink-0", size === 32 ? "w-8 h-8 text-sm" : "w-[42px] h-[42px] text-lg")}><img src="/assets/profile.jpg" alt="" className="w-full h-full object-cover object-top"/></span>; }

export default function Nav() {
  const [open, setOpen] = useState(false);
  const item = (to: string, label: string, extra = "") => <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)} className={({ isActive }) => `${navClass(isActive)} ${extra}`}>{label}</NavLink>;
  return <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-none border-b-[3px] border-ink shadow-[0_4px_0_#17140d]"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16"><NavLink to="/" end className="flex items-center gap-2.5"><LogoTile/><span className="font-display font-bold text-xl text-ink">Shubham.</span></NavLink><div className="hidden md:flex items-center gap-1">{LINKS.map(({ to, label }) => item(to, label))}</div><div className="flex items-center gap-3">{item("/contact", "Hire me", "hidden sm:inline-flex items-center px-4 py-2 bg-teal text-cream font-bold text-sm border-[3px] border-ink rounded-full shadow-hard-sm")}<button onClick={() => setOpen(!open)} className="md:hidden w-10 h-10 flex items-center justify-center border-[3px] border-ink rounded-md bg-cream shadow-hard-sm" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button></div></div>{open && <div className="md:hidden bg-cream border-b-[3px] border-ink"><div className="px-4 py-3 space-y-1">{LINKS.map(({ to, label }) => item(to, label, "block"))}{item("/contact", "Hire me", "block mt-2 text-center px-4 py-2 bg-teal text-cream font-bold border-[3px] border-ink rounded-full shadow-hard-sm")}</div></div>}</nav>;
}
