export interface Project {
  slug: string;
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  color: string;
  initial: string;
  github: string;
  codeUrl: string;
  highlights?: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "queen-jewellery",
    id: "queen-jewellery",
    title: "Queen Jewellery",
    category: "Live e-commerce store + admin dashboard",
    description:
      "A complete jewellery e-commerce system: a premium storefront, a role-protected admin dashboard, online payments with Cashfree, and a Postgres database where every product, price, homepage section and order is editable live from the admin.",
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Cashfree", "Row Level Security"],
    color: "#3aa0ff",
    initial: "Q",
    github: "https://github.com/shubham-shri1301/queen.github.io",
    codeUrl: "https://github.com/shubham-shri1301/queen.github.io",
    demoUrl: "https://queen-jewellery-28l9.vercel.app/",
    image: "/projects/queen-jewellery.png",
    imageAlt: "Queen Jewellery storefront hero with gold mangalsutra",
    imagePosition: "center top",
    highlights: [
      "Role-based admin (Super Admin, Admin, Content Manager, Order Manager) enforced by database RLS",
      "Order totals and stock locking handled inside database transactions, so stock cannot be oversold",
      "Cashfree payments with webhook signature verification and server-side status checks",
      "Order-status emails with Resend, Google login, SEO sitemap",
    ],
  },
  {
    slug: "leadpilot",
    id: "leadpilot",
    title: "LeadPilot",
    category: "AI CRM, MVP in progress",
    description:
      "Recovers the customer enquiries small businesses would otherwise lose, with a lead pipeline, follow-up reminders and a Missed Leads dashboard that flags no reply after 24 hours.",
    tags: [
      "React",
      "Node.js",
      "Express",
      "SQL",
      "JWT auth",
      "AI replies in Hindi and English",
    ],
    color: "#ff5b57",
    initial: "L",
    github: "https://github.com/Shubhamcodeing",
    codeUrl: "https://github.com/Shubhamcodeing",
    image: "/projects/leadpilot.jpg",
    imageAlt: "LeadPilot AI CRM dashboard with lead pipeline and follow-up activity",
    imagePosition: "center",
  },
  {
    slug: "alternative-routes",
    id: "alt-routes",
    title: "Alternative Routes in Road Networks",
    category: "Traffic simulation",
    description:
      "A full-stack traffic simulation with dynamic route optimization and real-time data visualization using shortest-path algorithms.",
    tags: ["React.js", "Node.js", "C++", "APIs"],
    color: "#12b3a4",
    initial: "A",
    github: "https://github.com/Shubhamcodeing",
    codeUrl: "https://github.com/Shubhamcodeing",
    image: "/projects/alternative-routes.png",
    imageAlt: "Alternative routes in a road network traffic simulation",
    imagePosition: "center",
  },
  {
    slug: "ssh-clustering",
    id: "ssh-clustering",
    title: "Clustering SSH Attacks",
    category: "Security analytics dashboard",
    description:
      "An analytics dashboard that identifies and visualizes network attack patterns using clustering techniques and an interactive interface.",
    tags: ["React.js", "Java", "MySQL", "Clustering"],
    color: "#6b5be6",
    initial: "S",
    github: "https://github.com/Shubhamcodeing",
    codeUrl: "https://github.com/Shubhamcodeing",
    image: "/projects/ssh-attack-clustering.jpg",
    imageAlt: "SSH attack clustering security analytics dashboard",
    imagePosition: "center top",
  },
  {
    slug: "word-lookup",
    id: "word-lookup",
    title: "Word Lookup Dictionary",
    category: "Search application",
    description:
      "A word-search app with auto-suggestions and spell correction, built on APIs and search algorithms.",
    tags: ["JavaScript", "HTML", "CSS", "Python", "REST APIs"],
    color: "#ffc531",
    initial: "W",
    github: "https://github.com/Shubhamcodeing",
    codeUrl: "https://github.com/Shubhamcodeing",
    image: "/projects/word-lookup-dictionary.jpg",
    imageAlt: "Word Lookup Dictionary search interface with word definitions",
    imagePosition: "center top",
  },
];
