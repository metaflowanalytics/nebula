import { useEffect, useState } from "react";
import {
  ArrowUp,
  Menu,
  X,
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="site" id="home">
      <header className="header">
        <div className="nav-wrap">
          
<a className="brand" href="#home"
   aria-label="Nebula Aerospace home"
   onClick={() => setMenuOpen(false)}>
            <div className="brand-icon">
              <Rocket size={22} />
            </div>
            <div>
              <div className="brand-name">Nebula Aerospace</div>
              <div className="brand-subtitle">Youth Aerospace & STEM Innovation</div>
            </div>
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav id="main-nav"
               aria-label="Main navigation"
               className={`nav${menuOpen ? " nav-open" : ""}`}>
            {[
              ["#home", "Home"],
              ["#about", "About"],
              ["#programs", "Programs"],
              ["#upcoming", "Upcoming Events"],
              ["#safety", "Safety"],
              ["#contact", "Contact"]
            ].map(([href, label]) => (
              <a key={href} href={href}
                 onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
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
                A Washington-based nonprofit organization dedicated to youth aerospace and STEM education.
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

          <article className="workshop-summary" aria-labelledby="workshop-2026-title">
            <p className="section-label">Community Youth STEM Activities</p>
            <h3 id="workshop-2026-title">2026 Workshop Summary</h3>
            <p><strong>Date:</strong> July 2026 | <strong>Location:</strong> Redmond, Washington, USA</p>
            <p><strong>Community Outreach:</strong> Middle and high schools in the Bellevue School District</p>
            <p>In July 2026, Nebula Aerospace conducted hands-on aerospace and STEM workshop activities in Redmond, Washington, with outreach to middle and high schools across the Bellevue School District to encourage youth participation.</p>
            <p>Students engaged in model rocketry, collaborative learning, rocket preparation, and outdoor launch activities with adult guidance. These activities provided opportunities to connect science and engineering concepts with practical, real-world experiences while developing teamwork and problem-solving skills.</p>
            <p>Through these community-focused initiatives, Nebula Aerospace aims to make aerospace and STEM education more accessible to local youth and inspire the next generation of engineers and innovators.</p>
            <h4>Workshop Highlights</h4>
            <ul>
              <li>Hands-on model rocketry and aerospace education.</li>
              <li>Student collaboration and practical experimentation.</li>
              <li>Adult guidance and outdoor rocket launch activities.</li>
              <li>Community outreach to middle and high schools.</li>
            </ul>
            <div className="workshop-gallery">
              {[
                ["L1.jpeg", "Youth rocketry experience and adult mentorship"],
                ["Local1.jpeg", "Collaborative model rocket preparation"],
                ["Local2.jpeg", "Hands-on aerospace learning and teamwork"],
              ].map(([file, caption]) => (
                <figure key={file}>
                  <img src={`${import.meta.env.BASE_URL}workshops/2026/${file}`} alt={caption} loading="lazy" />
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
              <figure>
                <video controls playsInline preload="metadata" aria-label="Outdoor rocket launch demonstration">
                  <source src={`${import.meta.env.BASE_URL}workshops/2026/L1_Learn.mp4`} type="video/mp4" />
                  Your browser does not support embedded video.
                </video>
                <figcaption>Outdoor rocket launch demonstration</figcaption>
              </figure>
            </div>
          </article>
	
	
          {/* Upcoming Programs 2027 */}
          <div id="upcoming" style={{ maxWidth: "1180px", margin: "60px auto 0" }}>
            <p className="section-label">Upcoming Programs</p>
            <h2>2027 Youth Aerospace & STEM Workshops</h2>

            <p>
              Hands-on learning opportunities for middle and high
              school students to explore aerospace engineering,
              develop practical skills, and work together on
              exciting STEM projects.
            </p>

            <div className="card-grid" style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))"
            }}>
              <div className="card glass-card">
                <Wrench size={30} />
                <p className="section-label">March 2027 | Planned</p>
                <h3>3D Design & Printing for Rocketry</h3>
                <p>
                  Students will learn the basics of 3D design and
                  printing by creating model rocket components using
                  computer-aided design (CAD) software. Middle and
                  high school students will explore shapes, materials,
                  and design concepts while turning their digital
                  ideas into physical parts. The workshop will
                  encourage creativity, teamwork, and practical
                  problem-solving through hands-on engineering
                  activities.
                </p>
              </div>

              <div className="card glass-card">
                <ShieldCheck size={30} />
                <p className="section-label">July 2027 | Planned</p>
                <h3>Parachute Recovery Systems</h3>
                <p>
                  Students will explore how parachutes help model
                  rockets return safely to the ground. Middle and
                  high school students will learn about air
                  resistance, parachute shapes, materials, and
                  recovery principles. Through simple prototypes
                  and supervised drop experiments, students will
                  develop teamwork, critical thinking, and an
                  understanding of safe aerospace engineering
                  practices.
                </p>
              </div>
            </div>

            <p style={{ fontSize: "14px", marginTop: "24px" }}>
              Detailed schedules and participation information will
              be announced closer to the workshop dates.
            </p>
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
              <p><a className="contact-email" href="mailto:info@nebulaspace.org">info@nebulaspace.org</a></p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Nebula Aerospace. All rights reserved.</p>
        <p>Nebula Aerospace is a registered Washington State nonprofit corporation.</p>
      </footer>

      {showTop && (
        <a className="back-to-top" href="#home"
           aria-label="Back to top"
           onClick={() => setMenuOpen(false)}>
          <ArrowUp size={20} aria-hidden="true" />
          <span>Back to top</span>
        </a>
      )}
    </div>
  );
}
