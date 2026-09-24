import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EngineeringSnapshot from './components/EngineeringSnapshot';
import Projects from './components/Projects';
import Stack from './components/Stack';
import Experience from './components/Experience';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TechnicalGrid from './components/TechnicalGrid';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  return (
    <div className="relative" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      <a href="#main" className="skip-link">Skip to content</a>

      {/* Fixed background layers */}
      <TechnicalGrid />
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Content */}
      <main id="main" className="relative" style={{ zIndex: 1 }}>
        <section id="hero">
          <Hero />
        </section>

        <div className="container-edit section-divider"><div className="hline" /></div>

        <EngineeringSnapshot />

        <div className="container-edit section-divider"><div className="hline" /></div>

        <Projects />

        <div className="container-edit section-divider"><div className="hline" /></div>

        <Stack />

        <div className="container-edit section-divider"><div className="hline" /></div>

        <Experience />

        <div className="container-edit section-divider"><div className="hline" /></div>

        <About />

        <div className="container-edit section-divider"><div className="hline" /></div>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
