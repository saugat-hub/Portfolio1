import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const skills = ["Add a skill", "Add a skill", "Add a skill", "Add a skill"];
const projects = ["01", "02", "03"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Saugat Dangol, home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">SD</span>
          <span className="brand-name">Saugat Dangol<span className="brand-period">.</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav-contact" href="tel:9808555850" onClick={() => setMenuOpen(false)}>
            Say hello <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> STUDENT <span className="eyebrow-divider">/</span> PERSONAL PORTFOLIO</div>
            <h1 id="hero-title">Hello, I’m<br /><span className="hero-name">Saugat Dangol<span className="hero-period">.</span></span></h1>
            <p className="hero-note">A student, <em>learning by making.</em></p>
            <p className="hero-description">I’m building my path one idea at a time. This is a space for the things I’m learning, the work I’m making, and what I’m curious about next.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowDown size={16} aria-hidden="true" /></a>
              <a className="text-link" href="#about">A little about me <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </div>

          <div className="portrait-wrap" aria-label="Profile photo placeholder">
            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />
            <div className="portrait-card">
              <div className="portrait-topline"><span>YOUR PHOTO</span><span>01 — 01</span></div>
              <div className="portrait-monogram">SD<span>.</span></div>
              <div className="portrait-caption"><span>Portrait goes here</span><span className="portrait-arrow"><ArrowUpRight size={18} /></span></div>
            </div>
            <span className="photo-sticker">A work<br />in progress</span>
          </div>

          <div className="hero-bottomline"><span>Curious by nature</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={13} /></a><span>Portfolio · 2026</span></div>
        </section>

        <div className="ticker" aria-label="Currently learning, creating, and growing">
          <div className="ticker-track"><span>LEARNING</span><i>✳</i><span>CREATING</span><i>✳</i><span>GROWING</span><i>✳</i><span>LEARNING</span><i>✳</i><span>CREATING</span><i>✳</i><span>GROWING</span><i>✳</i></div>
        </div>

        <section className="about-section section-wrap" id="about" aria-labelledby="about-title">
          <div className="section-kicker"><span>01</span><span>THE PERSON BEHIND THE PAGE</span></div>
          <div className="about-content">
            <h2 id="about-title">Still learning.<br /><em>Always curious.</em></h2>
            <div className="about-text">
              <p>I’m Saugat, a student who believes there’s always something new to discover. I enjoy exploring ideas, asking questions, and turning what I learn into something real.</p>
              <p>This portfolio is just getting started. As I grow, I’ll share the skills I’m building and the projects I’m proud to make.</p>
              <a className="text-link" href="#contact">Let’s connect <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="about-foot"><span>OPEN TO LEARNING & NEW IDEAS</span><span className="foot-mark">SD<span>.</span></span></div>
        </section>

        <section className="skills-section section-wrap" id="skills" aria-labelledby="skills-title">
          <div className="section-kicker"><span>02</span><span>THINGS I’M LEARNING</span></div>
          <div className="section-heading-row"><div><p className="small-label">THE TOOLKIT</p><h2 id="skills-title">Skills & <em>interests</em></h2></div><p className="section-aside">A few of the things I’m exploring.<br />More to come as I learn.</p></div>
          <div className="skill-list">
            {skills.map((skill, index) => (
              <div className="skill-row" key={index}><span className="skill-index">0{index + 1}</span><span className="skill-title">{skill}</span><span className="skill-note">Your skill here</span><span className="skill-plus">+</span></div>
            ))}
          </div>
          <p className="placeholder-note">These are placeholders—your skills can be added whenever you’re ready.</p>
        </section>

        <section className="work-section section-wrap" id="work" aria-labelledby="work-title">
          <div className="section-kicker"><span>03</span><span>SELECTED EXPLORATIONS</span></div>
          <div className="section-heading-row"><div><p className="small-label">A FEW THINGS I’VE MADE</p><h2 id="work-title">Work in <em>progress.</em></h2></div><p className="section-aside">Every project starts somewhere.<br />This space is ready for yours.</p></div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article className={`project-card project-card-${index + 1}`} key={project}>
                <div className="project-visual" aria-hidden="true"><span className="visual-number">{project}</span><span className="visual-shape" /><span className="visual-caption">PROJECT PREVIEW</span></div>
                <div className="project-info"><div><p className="small-label">PROJECT {project} <span>/</span> ADD CATEGORY</p><h3>Add your project title</h3><p className="project-desc">A short description of what you made and what you learned.</p></div><span className="project-plus" aria-hidden="true"><ArrowUpRight size={19} /></span></div>
              </article>
            ))}
          </div>
          <p className="placeholder-note">Project cards are placeholders, not completed work. Replace them with your own projects and images.</p>
        </section>

        <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
          <div className="section-kicker"><span>04</span><span>GET IN TOUCH</span></div>
          <div className="contact-inner"><p className="small-label">HAVE AN IDEA OR JUST WANT TO SAY HI?</p><h2 id="contact-title">Let’s make<br /><em>something matter.</em></h2><a className="button button-light" href="tel:9808555850">Call me <ArrowUpRight size={17} aria-hidden="true" /></a><div className="contact-orbit" aria-hidden="true">SD<span>.</span></div></div>
          <div className="contact-details"><span>PHONE</span><a href="tel:9808555850">9808555850 <ArrowUpRight size={14} /></a></div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="brand footer-brand" href="#top"><span className="brand-mark">SD</span><span className="brand-name">Saugat Dangol<span className="brand-period">.</span></span></a><span>Made with curiosity<span className="footer-star"> ✳</span></span><a href="#top" className="back-top">BACK TO TOP ↑</a><span className="copyright">© 2026 SAUGAT DANGOL</span></footer>
    </div>
  );
}
