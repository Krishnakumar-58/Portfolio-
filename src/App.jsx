import { useEffect, useState } from "react";
import { Button, Chip } from "@mui/material";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    name: "Ro Water Website",
    description:
      "A JavaScript-led company website, built with a responsive layout and a clean front-end experience.",
    stack: ["Bootstrap", "CSS", "HTML"],
    repo: "Ro_Water_Website",
    color: "coral",
    cover: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Clear water poured into a glass",
  },
  {
    number: "02",
    name: "Election Nomination System",
    description:
      "A PHP-based nomination system project with a MySQL database setup documented in the repository.",
    stack: ["PHP", "MySQL"],
    repo: "Election_Nomination_System",
    url: "https://krina.free.nf/?i=1",
    color: "blue",
    cover: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "A government building with a columned facade",
  },
  {
    number: "03",
    name: "Cafe Web",
    description:
      "A cafe website made with HTML, bringing a welcoming business presence to the web.",
    stack: ["HTML", "Responsive UI"],
    repo: "Cafe-Web",
    color: "gold",
    cover: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Coffee being prepared in a cafe",
  },
  {
    number: "04",
    name: "Calculator",
    description:
      "A lightweight browser calculator project created with HTML.",
    stack: ["HTML", "Web"],
    repo: "Calculator",
    color: "sage",
    cover: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "A calculator on a desk",
  },
  {
    number: "05",
    name: "SkillManthan Company Website",
    description:
      "A responsive company landing page with service, about, and contact sections built using React and Bootstrap.",
    stack: ["React", "Bootstrap"],
    repo: "development_Company",
    color: "blue",
    cover: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "A laptop displaying a web development workspace",
  },
  {
    number: "06",
    name: "Payment Slip",
    description:
      "A static payment receipt layout with a payment summary and organization details.",
    stack: ["HTML", "CSS"],
    repo: "payment_slip",
    color: "sage",
    cover: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Financial documents and a calculator on a desk",
  },
  {
    number: "07",
    name: "React Job Board UI",
    description:
      "A React job listings interface using reusable cards to display roles, tags, pay, and location.",
    stack: ["React", "Components"],
    repo: "React_Project_Using_Props",
    url: "https://github.com/Krishnakumar-58/React_Project_Using_Props/tree/main/Card",
    color: "gold",
    cover: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "A team collaborating around a laptop",
  },
  
  {
    number: "09",
    name: "Number Guessing Game",
    description:
      "A browser game where you guess a number from 1 to 10 within five chances.",
    stack: ["HTML", "JavaScript"],
    repo: "Guess_Number_Game_using_JS",
    url: "https://krinaa.netlify.app/",
    color: "blue",
    cover: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "A video game controller",
  },
];

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "C",
  "React",
  "Tailwind CSS",
  "Material UI",
  "Node.js",
  "Express.js",
  "GSAP",
  "PHP",
  "Bootstrap",
  "MySQL",
  "MongoDB",
];

const skillOrbit = [
  { name: "HTML5", icon: "html5", color: "E34F26" },
  { name: "CSS3", icon: "css", color: "1572B6" },
  { name: "JavaScript", icon: "javascript", color: "F7DF1E" },
  { name: "C", icon: "c", color: "A8B9CC" },
  { name: "React", icon: "react", color: "61DAFB" },
  { name: "Tailwind CSS", icon: "tailwindcss", color: "06B6D4" },
  { name: "Material UI", icon: "mui", color: "007FFF" },
  { name: "Node.js", icon: "nodedotjs", color: "5FA04E" },
  { name: "Express.js", icon: "express", color: "000000" },
  { name: "GSAP", icon: "gsap", color: "88CE02" },
  { name: "PHP", icon: "php", color: "777BB4" },
  { name: "Bootstrap", icon: "bootstrap", color: "7952B3" },
  { name: "MySQL", icon: "mysql", color: "4479A1" },
  { name: "MongoDB", icon: "mongodb", color: "47A248" },
];

const experience = [
  {
    date: "JUN 2026 — PRESENT",
    role: "MERN Stack Developer",
    company: "SkillManthan Technologies Pvt Ltd",
    place: "Lucknow, India",
    current: true,
  },
  {
    date: "JUN 2025 — JUL 2025",
    role: "Summer Trainee",
    company: "DigiCoders Technologies Private Limited",
    place: "Lucknow, India",
  },
  {
    date: "JAN 2025 — MAR 2025",
    role: "Web Development Intern",
    company: "OctaNet Services Pvt Ltd",
    place: "India",
  },
];

const ArrowIcon = ({ diagonal = false }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    fill="none"
    className="icon-svg"
  >
    {diagonal ? (
      <path d="M5 15 15 5M6 5h9v9" />
    ) : (
      <path d="M3 10h13m-5-5 5 5-5 5" />
    )}
  </svg>
);

function SectionLabel({ number, children }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="section-rule" />
      <span>{children}</span>
    </div>
  );
}

const SunIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="icon-svg">
    <circle cx="10" cy="10" r="3.4" />
    <path d="M10 2.5v1.6M10 15.9v1.6M2.5 10h1.6M15.9 10h1.6M4.7 4.7l1.1 1.1M14.2 14.2l1.1 1.1M4.7 15.3l1.1-1.1M14.2 5.8l1.1-1.1" />
  </svg>
);

const MoonIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="icon-svg">
    <path d="M16.5 12.3A6.8 6.8 0 0 1 7.7 3.5a6.8 6.8 0 1 0 8.8 8.8Z" />
  </svg>
);

function App({ themeMode = "light", onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = themeMode === "dark";

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animationContext = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach((element) => {
        const delay =
          Number.parseFloat(
            window.getComputedStyle(element).getPropertyValue("--reveal-delay"),
          ) || 0;

        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            delay: delay / 1000,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray(".project-cover, .portrait-image").forEach((image) => {
        gsap.fromTo(
          image,
          { autoAlpha: 0, scale: 1.04 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: image,
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      gsap.to(".skill-orbit", {
        rotation: 360,
        duration: 40,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });

      gsap.to(".skill-orbit-logo", {
        rotation: -360,
        duration: 40,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
    });

    return () => animationContext.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <nav className="nav-wrap mx-auto flex max-w-[1180px] items-center justify-between px-5 md:px-10">
          <a className="brand" href="#home" aria-label="Krishna Kumar home">
            <span className="brand-mark">K<span>.</span></span>
            <span className="brand-name">KRISHNA KUMAR</span>
          </a>
          <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Light mode" : "Dark mode"}
            onClick={onToggleTheme}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <Button
              component="a"
              href="/Profile.pdf"
              download="Krishna-Kumar-Resume.pdf"
              variant="outlined"
              color="inherit"
              className="nav-resume hvr-grow"
            >
              Resume <ArrowIcon diagonal />
            </Button>
          </div>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section mx-auto max-w-[1180px] px-5 md:px-10">
          <div className="hero-copy">
            <div className="availability reveal">
              <span className="availability-dot" />
              <span>AVAILABLE FOR OPPORTUNITIES</span>
            </div>
            <p className="hero-kicker reveal">HELLO, I’M KRISHNA KUMAR</p>
            <h1 className="hero-title reveal">
              Building thoughtful
              <br />
              <span>digital experiences.</span>
            </h1>
            <p className="hero-description reveal">
              MERN Stack Developer and IT student who enjoys turning ideas
              into useful, human-friendly products.
            </p>
            <div className="hero-actions reveal">
              <Button
                component="a"
                href="#work"
                variant="contained"
                disableElevation
                className="primary-button hvr-grow"
              >
                Explore my work <ArrowIcon />
              </Button>
              <a className="text-link hvr-underline-from-left" href="#contact">
                Let’s talk
              </a>
            </div>
            <div className="hero-socials reveal">
              <a
                href="https://github.com/Krishnakumar-58"
                target="_blank"
                rel="noreferrer"
              >
                GITHUB <ArrowIcon diagonal />
              </a>
              <span className="social-divider" />
              <a
                href="https://www.linkedin.com/in/krishna-kumar315"
                target="_blank"
                rel="noreferrer"
              >
                LINKEDIN <ArrowIcon diagonal />
              </a>
              <span className="social-divider" />
              <a
                href="https://www.instagram.com/krishnanariyaon?lqvp=YmdoNmwyYTFma2xy"
                target="_blank"
                rel="noreferrer"
              >
                INSTAGRAM <ArrowIcon diagonal />
              </a>
            </div>
          </div>

          <div className="hero-visual reveal">
            <div className="portrait-frame">
              <img
                className="portrait-image"
                src="/krishna-profile.png"
                alt="Portrait of Krishna Kumar"
              />
            </div>
            <div className="skill-orbit-position" aria-hidden="true">
              <div className="skill-orbit">
                {skillOrbit.map((skill, index) => {
                  const angle =
                    (index / skillOrbit.length) * Math.PI * 2 - Math.PI / 2;

                  return (
                    <span
                      className="skill-orbit-item"
                      key={skill.name}
                      title={skill.name}
                      style={{
                        left: `${50 + Math.cos(angle) * 50}%`,
                        top: `${50 + Math.sin(angle) * 50}%`,
                      }}
                    >
                      <span className="skill-orbit-logo">
                        <img
                          src={`https://cdn.simpleicons.org/${skill.icon}/${isDark && skill.color === "000000" ? "ECEBE5" : skill.color}`}
                          alt=""
                          loading="lazy"
                        />
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="floating-note neo-raised">
              <span className="note-star">✳</span>
              <span>Curious by nature.<br />Developer by choice.</span>
            </div>
          </div>
          <div className="hero-index"><span>01</span> / 04</div>
        </section>

        <section id="about" className="about-section section-pad">
          <div className="content-wrap mx-auto max-w-[1180px] px-5 md:px-10">
            <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
            <div className="about-grid">
              <h2 className="section-heading reveal">
                I like making the web feel <em>simple.</em>
              </h2>
              <div className="about-copy reveal">
                <p>
                  I’m an enthusiastic IT graduate and developer from Uttar
                  Pradesh. I enjoy working across the stack, learning new
                  tools, and collaborating on projects that solve real
                  problems.
                </p>
                <p>
                  My journey includes hands-on web development internships
                  and training, alongside building projects of my own. I’m
                  currently growing as a MERN Stack Developer at SkillManthan.
                </p>
                <a className="inline-link hvr-underline-from-left" href="#experience">
                  A little more about my journey <ArrowIcon />
                </a>
              </div>
            </div>
            <div className="stats-row reveal">
              <div className="stat-block"><strong>03<span>+</span></strong><span>Internships & training</span></div>
              <div className="stat-block"><strong>10<span>+</span></strong><span>Tools & technologies</span></div>
              <div className="stat-block"><strong>{String(projects.length).padStart(2, "0")}</strong><span>Featured projects</span></div>
              <div className="stat-note">Always learning,<br />always building <span>↗</span></div>
            </div>
          </div>
        </section>

        <section id="work" className="work-section section-pad">
          <div className="content-wrap mx-auto max-w-[1180px] px-5 md:px-10">
            <SectionLabel number="02">SELECTED WORK</SectionLabel>
            <div className="work-heading-row">
              <h2 className="section-heading reveal">Made with curiosity.</h2>
              <a
                className="inline-link github-all hvr-underline-from-left reveal"
                href="https://github.com/Krishnakumar-58?tab=repositories"
                target="_blank"
                rel="noreferrer"
              >
                All repositories <ArrowIcon diagonal />
              </a>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article
                  className={`project-card neo-raised reveal ${project.color}`}
                  key={project.repo}
                  style={{ "--reveal-delay": `${index * 90}ms` }}
                >
                  <div className="project-card-top">
                    <span className="project-number">
                      {project.number} / {String(projects.length).padStart(2, "0")}
                    </span>
                    <a
                      className="project-open hvr-grow"
                      href={project.url || `https://github.com/Krishnakumar-58/${project.repo}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.name}`}
                    >
                      <ArrowIcon diagonal />
                    </a>
                  </div>
                  <div className="project-art">
                    <img
                      className="project-cover"
                      src={project.cover}
                      alt={project.coverAlt}
                      loading="lazy"
                    />
                  </div>
                  <div className="project-info">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="project-tags">
                      {project.stack.map((item) => (
                        <Chip key={item} label={item} size="small" variant="outlined" />
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills-section section-pad">
          <div className="content-wrap mx-auto max-w-[1180px] px-5 md:px-10">
            <SectionLabel number="03">MY TOOLKIT</SectionLabel>
            <div className="skills-grid">
              <div className="skills-intro reveal">
                <h2 className="section-heading">Tools I use to bring ideas to life.</h2>
                <p>Growing every day, one line of code at a time.</p>
              </div>
              <div className="skills-list reveal">
                {skills.map((skill, index) => (
                  <div className="skill-pill neo-raised" key={skill}>
                    <span className="skill-index">0{index + 1}</span>
                    <span>{skill}</span>
                    <span className="skill-spark">↗</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="experience-section section-pad">
          <div className="content-wrap mx-auto max-w-[1180px] px-5 md:px-10">
            <SectionLabel number="04">THE JOURNEY SO FAR</SectionLabel>
            <div className="experience-grid">
              <div className="experience-intro reveal">
                <h2 className="section-heading">Learning by doing.</h2>
                <p>Every experience has taught me something worth carrying forward.</p>
                <div className="education-card neo-raised">
                  <span className="caption-eyebrow">EDUCATION</span>
                  <strong>Diploma in Information Technology</strong>
                  <span>Board of Technical Education, Uttar Pradesh</span>
                  <span className="education-date">2023 — 2026</span>
                </div>
              </div>
              <div className="timeline">
                {experience.map((item) => (
                  <article className="timeline-item reveal" key={item.company}>
                    <span className={`timeline-dot ${item.current ? "current" : ""}`} />
                    <div className="timeline-content">
                      <span className="timeline-date">{item.date}</span>
                      <h3>{item.role}</h3>
                      <strong>{item.company}</strong>
                      <span className="timeline-place">{item.place}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="certificates-row reveal">
              <span className="caption-eyebrow">ALSO LEARNING</span>
              <div className="certificate-list">
                <span>Walmart USA — Advanced Software Engineering Job Simulation</span>
                <span>Infosys Springboard — Artificial Intelligence</span>
                <span>Symantec Certified Specialist — Cyber Security Services</span>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section section-pad">
          <div className="content-wrap mx-auto max-w-[1180px] px-5 md:px-10">
            <div className="contact-card reveal">
              <div className="contact-copy">
                <SectionLabel number="05">HAVE A PROJECT IN MIND?</SectionLabel>
                <h2>Let’s make<br /><em>something good.</em></h2>
                <p>I’m always open to a conversation, a collaboration, or a new opportunity.</p>
                <Button
                  component="a"
                  href="mailto:krishnakumar.zamania@gmail.com"
                  variant="contained"
                  disableElevation
                  className="primary-button hvr-grow"
                >
                  Get in touch <ArrowIcon />
                </Button>
              </div>
              <div className="contact-details">
                <div className="contact-detail">
                  <span className="caption-eyebrow">EMAIL</span>
                  <a href="mailto:krishnakumar.zamania@gmail.com">krishnakumar.zamania@gmail.com</a>
                </div>
                <div className="contact-detail">
                  <span className="caption-eyebrow">PHONE</span>
                  <a href="tel:+919506899197">+91 95068 99197</a>
                </div>
                <div className="contact-detail">
                  <span className="caption-eyebrow">FIND ME ONLINE</span>
                  <div className="contact-social-links">
                    <a href="https://github.com/Krishnakumar-58" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
                    <a href="https://www.linkedin.com/in/krishna-kumar315" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
                    <a href="https://www.instagram.com/krishnanariyaon?lqvp=YmdoNmwyYTFma2xy" target="_blank" rel="noreferrer">Instagram <ArrowIcon diagonal /></a>
                  </div>
                </div>
                <div className="contact-stamp" aria-hidden="true">LET’S<br />CONNECT <span>↗</span></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-wrap mx-auto flex max-w-[1180px] items-center justify-between px-5 md:px-10">
          <a className="brand" href="#home">
            <span className="brand-mark">K<span>.</span></span>
            <span className="brand-name">KRISHNA KUMAR</span>
          </a>
          <span>Designed with Krishna Kumar · © {new Date().getFullYear()}</span>
          <a className="back-top hvr-underline-from-left" href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
