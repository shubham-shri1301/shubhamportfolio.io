import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Link, Outlet, Route, Routes, useLocation, useParams } from "react-router-dom";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import PageBanner from "./components/PageBanner";
import NextPageCard from "./components/NextPageCard";
import Confetti from "./components/Confetti";
import { projects } from "./data/projects";
import { SITE_URL, SITE_NAME, PERSON_NAME, PROFILE_LINKS } from "./lib/site";
import { Head } from "vite-react-ssg";

const TechMarquee = lazy(() => import("./components/TechMarquee"));
const Workshops = lazy(() => import("./components/Workshops"));
const Experience = lazy(() => import("./components/Experience"));
const EducationJourney = lazy(() => import("./components/EducationJourney"));
const About = lazy(() => import("./components/About"));
const Contact = lazy(() => import("./components/Contact"));
const ProjectDetail = lazy(() => import("./components/ProjectDetail"));
const titles: Record<string, string> = { "/": "Shubham Shrivastav | Full Stack Developer (React, Node.js) in Mumbai", "/tech": "Tech | Shubham Shrivastav, Full Stack Developer", "/projects": "Projects | Shubham Shrivastav, Full Stack Developer", "/experience": "Experience | Shubham Shrivastav, Full Stack Developer", "/education": "Education | Shubham Shrivastav, Full Stack Developer", "/about": "About | Shubham Shrivastav, Full Stack Developer", "/contact": "Contact | Shubham Shrivastav, Full Stack Developer" };
const descriptions: Record<string, string> = { "/": "Shubham Shrivastav is a Full Stack Developer from Mumbai building React, Node.js, Next.js and SQL apps, including the live Queen Jewellery store and LeadPilot, an AI CRM.", "/tech": "Explore the frontend, backend, database and development tools used by Shubham Shrivastav.", "/projects": "Explore full stack, AI, web and live commerce projects built by Shubham Shrivastav.", "/experience": "Explore the full stack development and client project experience of Shubham Shrivastav.", "/education": "Explore the education journey and software development certifications of Shubham Shrivastav.", "/about": "Learn about Shubham Pramod Shrivastav, a Full Stack Developer based in Mumbai, India.", "/contact": "Contact Shubham Shrivastav about full stack development roles and projects." };
function Seo({ path, projectSlug, title: titleOverride, description: descriptionOverride, image = `${SITE_URL}/og-image.png`, type = "website" }: { path: string; projectSlug?: string; title?: string; description?: string; image?: string; type?: string }) { const project = projectSlug ? projects.find((item) => item.slug === projectSlug) : undefined; const title = titleOverride ?? (project ? `${project.title} | Shubham Shrivastav` : titles[path] ?? "Page not found | Shubham Shrivastav"); const description = descriptionOverride ?? project?.description ?? descriptions[path] ?? "Portfolio details from Shubham Shrivastav, Full Stack Developer."; const url = `${SITE_URL}${path}`; const jsonLd = project ? { "@context": "https://schema.org", "@type": "SoftwareSourceCode", name: project.title, description: project.description, codeRepository: project.codeUrl, url } : path === "/" ? [{ "@context": "https://schema.org", "@type": "Person", "@id": `${SITE_URL}/#person`, name: PERSON_NAME, alternateName: ["Shubham Shrivastav", "Shubham Shrivastava"], jobTitle: "Full Stack Developer", url: SITE_URL, image: `${SITE_URL}/assets/profile.jpg`, address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" }, email: "shrivastvshubham@gmail.com", knowsAbout: ["React", "Node.js", "Next.js", "TypeScript", "SQL", "Java", "Supabase"], sameAs: PROFILE_LINKS }, { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL }, { "@context": "https://schema.org", "@type": "ProfilePage", url: SITE_URL, mainEntity: { "@id": `${SITE_URL}/#person` } }] : { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: path.slice(1), item: url }] }; return <Head><title>{title}</title><meta name="description" content={description}/><link rel="canonical" href={url}/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:image" content={image}/><meta property="og:url" content={url}/><meta property="og:type" content={project ? "article" : type}/><meta property="og:site_name" content={SITE_NAME}/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content={title}/><meta name="twitter:description" content={description}/><meta name="twitter:image" content={image}/><script type="application/ld+json">{JSON.stringify(jsonLd)}</script></Head>; }

function ScrollFocus() { const { pathname } = useLocation(); useEffect(() => { window.scrollTo(0, 0); requestAnimationFrame(() => { const h1 = document.querySelector<HTMLElement>("#main-content h1"); if (h1) { h1.tabIndex = -1; h1.style.outline = "none"; h1.focus(); } }); }, [pathname]); return null; }
function Layout() { const location = useLocation(); return <><Nav /><ScrollFocus/><main id="main-content" key={location.pathname} className="min-h-[70svh] route-swap"><div className="route-wipe" aria-hidden="true"/><Outlet/></main><Footer/></>; }
function PreviewButton({ to, children }: { to: string; children: string }) { return <div className="text-center pb-12"><Link to={to} className="inline-flex px-5 py-2.5 bg-mustard text-ink font-bold text-sm border-[3px] border-ink rounded-full shadow-hard-sm memphis-card hover:-rotate-1">{children}</Link></div>; }
function HomePage() { return <><Seo path="/"/><Hero/><Suspense fallback={null}><TechMarquee/></Suspense><Suspense fallback={<div className="min-h-[420px]"/>}><Workshops/><PreviewButton to="/projects">See all projects</PreviewButton><Experience/><PreviewButton to="/experience">See full experience</PreviewButton><EducationJourney/><PreviewButton to="/education">See my journey</PreviewButton><About preview/><PreviewButton to="/about">More about me</PreviewButton><Contact strip/></Suspense></>; }
function BannerPage({ path, title, marker, subtitle, children, color = "mustard", next, to }: { path: string; title: string; marker: string; subtitle: string; children: React.ReactNode; color?: "mustard" | "coral" | "teal" | "violet"; next: string; to: string }) { return <><Seo path={path}/><PageBanner title={title} marker={marker} subtitle={subtitle} color={color}/><div className="page-reveal">{children}</div><NextPageCard title={next} to={to}/></>; }
function ProjectsPage() { return <BannerPage path="/projects" title="Projects" marker="that ship" subtitle="A closer look at the products, experiments, and systems I have built." color="coral" next="Experience" to="/experience"><Workshops fullGrid/></BannerPage>; }
function ExperiencePage() { return <BannerPage path="/experience" title="Experience" marker="in practice" subtitle="Roles and client work where I turned product needs into working software." color="teal" next="Education" to="/education"><Experience detailed/></BannerPage>; }
function EducationPage() { return <BannerPage path="/education" title="Education" marker="and growth" subtitle="The milestones and learning that shaped my path as a developer." color="violet" next="About" to="/about"><EducationJourney detailed/></BannerPage>; }
function AboutPage() { return <BannerPage path="/about" title="About" marker="Shubham" subtitle="How I work, what I am learning, and the roles I am looking for." color="mustard" next="Contact" to="/contact"><About detailed/><p className="max-w-7xl mx-auto px-4 pb-10">Shubham Pramod Shrivastav (also written Shubham Shrivastava), Full Stack Developer based in Mumbai, India.</p></BannerPage>; }
function TechPage() { return <BannerPage path="/tech" title="Tech" marker="stack" subtitle="The tools I reach for to build reliable, useful products." color="teal" next="Projects" to="/projects"><Suspense fallback={null}><TechMarquee detailed/></Suspense></BannerPage>; }
function ContactPage() { return <BannerPage path="/contact" title="Contact" marker="Shubham" subtitle="Have a role or project in mind? Let’s talk." color="coral" next="Tech" to="/tech"><Contact detailed/></BannerPage>; }
function ProjectRoute() { const { slug = "" } = useParams(); return <><Seo path={`/projects/${slug}`} projectSlug={slug}/><Suspense fallback={<div className="min-h-[65svh]"/>}><ProjectDetail slug={slug}/></Suspense></>; }
function NotFound() { return <section className="relative min-h-[80svh] flex flex-col items-center justify-center text-center px-6"><Confetti type="quarter" color="#12b3a4" size={32} className="top-24 right-[12%]"/><h1 className="font-display font-[800] text-6xl sm:text-8xl">Page not found</h1><Link className="mt-7 px-6 py-3 bg-coral text-cream font-bold border-[3px] border-ink rounded-full shadow-hard-sm" to="/">Back to home</Link></section>; }
export const routes = [{ path: "/", element: <Layout/>, children: [
  { index: true, element: <HomePage/> },
  { path: "tech", element: <TechPage/> },
  { path: "projects", element: <ProjectsPage/> },
  { path: "experience", element: <ExperiencePage/> },
  { path: "education", element: <EducationPage/> },
  { path: "about", element: <AboutPage/> },
  { path: "contact", element: <ContactPage/> },
  { path: "projects/:slug", element: <ProjectRoute/>, getStaticPaths: () => projects.map((project) => `projects/${project.slug}`) },
  { path: "*", element: <NotFound/> },
] }];

export const ssgOptions = {
  dirStyle: "nested" as const,
  onBeforePageRender: (route: string, html: string) => {
    const path = route === "/" ? "/" : `/${route.replace(/^\/+|\/+$/g, "")}`;
    const project = path.startsWith("/projects/") ? projects.find((item) => `/projects/${item.slug}` === path) : undefined;
    const title = project ? `${project.title} | Shubham Shrivastav` : titles[path] ?? "Page not found | Shubham Shrivastav";
    const descriptions: Record<string, string> = {
      "/": "Shubham Shrivastav is a Full Stack Developer from Mumbai building React, Node.js, Next.js and SQL apps, including the live Queen Jewellery store and LeadPilot, an AI CRM.",
      "/tech": "Explore the frontend, backend, database and development tools used by Shubham Shrivastav.",
      "/projects": "Explore full stack, AI, web and live commerce projects built by Shubham Shrivastav.",
      "/experience": "Explore the full stack development and client project experience of Shubham Shrivastav.",
      "/education": "Explore the education journey and software development certifications of Shubham Shrivastav.",
      "/about": "Learn about Shubham Pramod Shrivastav, a Full Stack Developer based in Mumbai, India.",
      "/contact": "Contact Shubham Shrivastav about full stack development roles and projects.",
    };
    const description = project?.description ?? descriptions[path] ?? "Project details and source information from Shubham Shrivastav, Full Stack Developer.";
    const url = `${SITE_URL}${path}`;
    const replaceTag = (pattern: RegExp, value: string) => { html = html.replace(pattern, value); };
    replaceTag(/<title(?: data-rh="true")?>[^<]*<\/title>/, `<title>${title}</title>`);
    const escapedDescription = description.replace(/"/g, "&quot;");
    replaceTag(/<meta data-rh="true" name="description"[^>]*>/, `<meta name="description" content="${escapedDescription}">`);
    replaceTag(/<link data-rh="true" rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}">`);
    replaceTag(/<meta data-rh="true" property="og:title"[^>]*>/, `<meta property="og:title" content="${title}">`);
    replaceTag(/<meta data-rh="true" property="og:description"[^>]*>/, `<meta property="og:description" content="${escapedDescription}">`);
    replaceTag(/<meta data-rh="true" property="og:url"[^>]*>/, `<meta property="og:url" content="${url}">`);
    replaceTag(/<meta data-rh="true" name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}">`);
    replaceTag(/<meta data-rh="true" name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${escapedDescription}">`);
    replaceTag(/<script data-rh="true" type="application\/ld\+json">.*?<\/script>/, path === "/" ? `<script type="application/ld+json">${JSON.stringify([{ "@context": "https://schema.org", "@type": "Person", "@id": `${SITE_URL}/#person`, name: PERSON_NAME, alternateName: ["Shubham Shrivastav", "Shubham Shrivastava"], jobTitle: "Full Stack Developer", url: SITE_URL, image: `${SITE_URL}/assets/profile.jpg`, address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" }, email: "shrivastvshubham@gmail.com", knowsAbout: ["React", "Node.js", "Next.js", "TypeScript", "SQL", "Java", "Supabase"], sameAs: PROFILE_LINKS }, { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL }, { "@context": "https://schema.org", "@type": "ProfilePage", url: SITE_URL, mainEntity: { "@id": `${SITE_URL}/#person` } }])}</script>` : project ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareSourceCode", name: project.title, description: project.description, codeRepository: project.codeUrl, url })}</script>` : `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: path.slice(1), item: url }] })}</script>`);
    return html;
  },
};
