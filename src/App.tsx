import Nav from "./components/Nav";
import Hero from "./components/Hero";
import TechMarquee from "./components/TechMarquee";
import Workshops from "./components/Workshops";
import Experience from "./components/Experience";
import EducationJourney from "./components/EducationJourney";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Nav />
      <main>
        <Hero />
        <TechMarquee />
        <Workshops />
        <Experience />
        <EducationJourney />
        <About />
        <Contact />
      </main>
    </div>
  );
}
