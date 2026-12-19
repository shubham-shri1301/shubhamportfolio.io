export interface Tool {
  name: string;
  initials: string;
  color: string;
  note: string;
}

export const toolsRow1: Tool[] = [
  { name: "Next.js", initials: "Nx", color: "#17140d", note: "App Router, SSR and caching" },
  { name: "TypeScript", initials: "TS", color: "#6b5be6", note: "Typed full-stack code" },
  { name: "Supabase", initials: "Sb", color: "#12b3a4", note: "Postgres, Auth, Storage" },
  { name: "React", initials: "Re", color: "#3aa0ff", note: "UI library" },
  { name: "Node.js", initials: "No", color: "#12b3a4", note: "Runtime" },
  { name: "Tailwind CSS", initials: "Tw", color: "#12b3a4", note: "CSS framework" },
];

export const toolsRow2: Tool[] = [
  { name: "PostgreSQL + PL/pgSQL", initials: "Pg", color: "#6b5be6", note: "Schema, RLS, DB functions" },
  { name: "Cashfree", initials: "Cf", color: "#3aa0ff", note: "Payments and webhooks" },
  { name: "Resend", initials: "Rs", color: "#17140d", note: "Transactional emails" },
  { name: "Vercel", initials: "Vc", color: "#17140d", note: "Deployment" },
  { name: "Google OAuth", initials: "Go", color: "#ff5b57", note: "Social login" },
];
