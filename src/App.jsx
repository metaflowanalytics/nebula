import {
  Rocket,
  ShieldCheck,
  Cpu,
  GraduationCap,
  Mail,
  Gauge,
  RadioTower,
  Wrench,
  ClipboardCheck,
} from "lucide-react";
import "./App.css";

export default function App() {
  return (
    <div className="site">
      <header className="header">
        <div className="nav-wrap">
          <div className="brand">
            <div className="brand-icon">
              <Rocket size={22} />
            </div>
            <div>
              <div className="brand-name">Nebula Aerospace</div>
              <div className="brand-subtitle">Youth Aerospace & STEM Innovation</div>
            </div>
          </div>

          <nav className="nav">
            <a href="#about">About</a>
            <a href="#programs">Programs</a>
            <a href="#safety">Safety</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Where young engineers learn to think in flight</p>

              <h1>The next generation of rocket innovators begins here.</h1>

              <p>
                Nebula Aerospace helps students design, build, test, and improve
                high-efficiency and autonomous rocket systems through hands-on
                engineering projects, mentorship, safety training, applied research,
                and educational STEM competitions.
              </p>

              <div className="hero-buttons">
                <a className="button primary" href="#programs">Explore Programs</a>
                <a className="button secondary" href="#contact">Contact Us</a>
              </div>

              <p className="disclaimer">
                Washington nonprofit corporation.
              </p>
            </div>

            <div className="mission-card">
              <h2>Design → Launch → Learn</h2>
              <div className="mission-step"><span>01</span><p>Model efficient flight profiles</p></div>
              <div className="mission-step"><span>02</span><p>Build stable rocket structures</p></div>
              <div className="mission-step"><span>03</span><p>Explore avionics and autonomy concepts</p></div>
              <div className="mission-step"><span>04</span><p>Review safety and launch readiness</p></div>
              <div className="mission-step"><span>05</span><p>Analyze data and improve designs</p></div>
            </div>
          </div>
        </section>
        <section id="about" className="section dark-section">
          <div className="two-col">
            <div>
              <p className="section-label">This is Nebula Aerospace</p>
              <h2>A youth aerospace learning lab for curious builders.</h2>
            </div>
            <div>
              <p>
                Nebula Aerospace introduces students to aerospace engineering through
                model rocketry, applied STEM, design thinking, and safety-centered
                experimentation.
              </p>
              <p>
                Students learn why rockets fly, why designs fail, how data improves
                decisions, and how autonomy can make aerospace systems smarter,
                safer, and more reliable.
              </p>
            </div>
          </div>
        </section>

        <section className="section light-section">
          <p className="section-label dark-label">This is STEM Education</p>
          <h2>Science, technology, engineering, and math in one flight problem.</h2>

          <div className="card-grid">
            <div className="card">
              <Gauge />
              <h3>Efficient Flight Design</h3>
              <p>Students study drag, stability, mass, recovery, and flight tradeoffs.</p>
            </div>

            <div className="card">
              <Cpu />
              <h3>Autonomous Rocket Systems</h3>
              <p>Students explore sensors, telemetry, data logging, and control logic.</p>
            </div>

            <div className="card">
              <ShieldCheck />
              <h3>Safety-First Engineering</h3>
              <p>Every project emphasizes adult supervision, documentation, and safe practices.</p>
            </div>

            <div className="card">
              <GraduationCap />
              <h3>STEM Learning by Doing</h3>
              <p>Students practice physics, math, CAD, simulation, electronics, and teamwork.</p>
            </div>
          </div>
        </section>

        <section id="programs" className="section dark-section">
          <p className="section-label">Programs</p>
          <h2>Hands-on programs for students who want to build, test, and understand.</h2>

          <div className="card-grid">
            <div className="card glass-card">
              <Rocket />
              <h3>Rocket Design Studio</h3>
              <p>Students develop rocket concepts and improve designs using data.</p>
            </div>

            <div className="card glass-card">
              <RadioTower />
              <h3>Autonomy & Avionics Lab</h3>
              <p>Students learn telemetry, altimeters, sensors, and data logging basics.</p>
            </div>

            <div className="card glass-card">
              <Wrench />
              <h3>Build & Test Workshops</h3>
              <p>Students focus on materials, assembly quality, recovery, and readiness.</p>
            </div>

            <div className="card glass-card">
              <ClipboardCheck />
              <h3>STEM Competition Readiness</h3>
              <p>Students prepare for educational aerospace and engineering challenges.</p>
            </div>
          </div>
        </section>

        <section id="safety" className="section light-section">
          <p className="section-label dark-label">Safety</p>
          <h2>Safety is not a checkbox. It is the flight computer.</h2>
          <p>
            Student projects are guided by adult supervision, documented procedures,
            responsible tool use, and applicable launch-site or competition safety rules.
          </p>
        </section>

        <section id="contact" className="section contact-section">
          <div className="two-col">
            <div>
              <p className="section-label">Contact</p>
              <h2>Questions about student participation or mentoring?</h2>
              <p>
                Contact Nebula Aerospace to learn about student aerospace projects,
                mentorship, safety practices, and educational STEM competition preparation.
              </p>
            </div>

            <div className="contact-card">
              <Mail />
              <h3>Email</h3>
              <p>contact@nebulaaerospace.org</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Nebula Aerospace. All rights reserved.</p>
        <p>Washington nonprofit corporation.</p>
      </footer>
    </div>
  );
}
