import { useEffect } from 'react';
import useScrollEngine from './lib/useScrollEngine.js';
import Backdrop from './components/Backdrop.jsx';
import Nav from './components/Nav.jsx';
import Hero from './sections/Hero.jsx';
import Ticker from './sections/Ticker.jsx';
import About from './sections/About.jsx';
import Experience from './sections/Experience.jsx';
import Projects from './sections/Projects.jsx';
import Skills from './sections/Skills.jsx';
import Education from './sections/Education.jsx';
import Contact from './sections/Contact.jsx';

export default function App() {
  useScrollEngine();

  // Cursor spotlight: any .spot element gets --mx / --my under the pointer.
  useEffect(() => {
    const onMove = (event) => {
      const el = event.target instanceof Element ? event.target.closest('.spot') : null;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      el.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div>
      <Backdrop />
      <div className="progress" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
    </div>
  );
}
