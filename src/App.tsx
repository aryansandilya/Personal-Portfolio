import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import GithubStats from './components/GithubStats';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StarfieldBackground from './components/StarfieldBackground';

import ScrollProgress from './components/ScrollProgress';

const JOURNEY_CHAPTERS = [
  { id: 'hero', label: 'Launch' },
  { id: 'about', label: 'The Developer' },
  { id: 'projects', label: 'Creations' },
  { id: 'stats', label: 'Mission Control' },
  { id: 'experience', label: 'Voyage Log' },
  { id: 'contact', label: 'Transmission' },
];

function TimelineConnector({ label }: { label?: string }) {
  return (
    <div className="timeline-connector">
      <div className="timeline-line" />
      <div className="waypoint-dot">
        {label && <span className="waypoint-label">{label}</span>}
      </div>
      <div className="timeline-line" />
    </div>
  );
}

export default function App() {
  return (
    <div className="relative" style={{ background: 'var(--j-bg)', color: 'var(--j-text)' }}>
      {/* Fixed background layers */}
      <StarfieldBackground />
      <ScrollProgress />


      {/* Navigation */}
      <Navbar />

      {/* Journey Content */}
      <main className="relative" style={{ zIndex: 1 }}>
        {/* Chapter 1: Launch Pad */}
        <section id="hero">
          <Hero />
        </section>

        <TimelineConnector label={JOURNEY_CHAPTERS[1].label} />

        {/* Chapter 2: The Developer */}
        <section id="about">
          <About />
        </section>

        <TimelineConnector label={JOURNEY_CHAPTERS[2].label} />

        {/* Chapter 3: The Creations */}
        <section id="projects">
          <Projects />
        </section>

        <TimelineConnector label={JOURNEY_CHAPTERS[3].label} />

        {/* Chapter 4: Mission Control */}
        <section id="stats">
          <GithubStats />
        </section>

        <TimelineConnector label={JOURNEY_CHAPTERS[4].label} />

        {/* Chapter 5: Voyage Log */}
        <section id="experience">
          <Experience />
        </section>

        <TimelineConnector label={JOURNEY_CHAPTERS[5].label} />

        {/* Chapter 6: Transmission */}
        <section id="contact">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
