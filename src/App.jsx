import { useEffect } from "react";
import { site } from "./config/site.js";
import LiquidBackground from "./components/LiquidBackground.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import ProjectsIndex from "./components/ProjectsIndex.jsx";
import About from "./components/About.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  useEffect(() => {
    document.documentElement.style.setProperty("--color-accent", site.accentColor);
    document.title = `${site.name} — ${site.role}`;
  }, []);

  return (
    <div className="font-sans">
      <LiquidBackground />
      <Nav />
      <Hero />
      <ProjectsIndex />
      <About />
      <Footer />
    </div>
  );
}
