import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Analytics from "./components/Analytics";
import SqlMode from "./components/SqlMode";
import Blog from "./components/Blog";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Analytics />
        <SqlMode />
        <Blog />
        <Contact />
      </main>
    </div>
  );
}
