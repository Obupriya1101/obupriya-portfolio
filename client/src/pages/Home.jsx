import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const SKILLS = [
  {
    title: 'AI Tools Explorer',
    desc: 'Constantly testing new AI tools to see what they can build. Comfortable turning AI output into practical, usable results.'
  },
  {
    title: 'Frontend Developer',
    desc: 'Builds clean, responsive interfaces with React. Focused on layouts that feel intentional, not templated.'
  },
  {
    title: 'Claude & ChatGPT Artifacts Explorer',
    desc: 'Skilled at prompting Claude and ChatGPT to generate working apps, documents and design artifacts. Uses AI as a genuine build partner.'
  },
  {
    title: 'Project Management',
    desc: 'Plans timelines, tracks delivery and keeps teams aligned. Applies structured PM practices to real, ongoing work.'
  },
  {
    title: 'Good Communication',
    desc: 'Explains technical ideas clearly to both technical and non-technical people. Comfortable coordinating across teams.'
  },
  {
    title: 'Web Designing',
    desc: 'Designs visual layouts with attention to typography, color and spacing. Translates ideas into polished web pages.'
  },
  {
    title: 'Windsurf AI Tool',
    desc: "Experienced using Windsurf's AI-assisted coding environment to build and debug projects faster."
  }
];

export default function Home() {
  const skillsBoxRef = useRef(null);
  const isPaused = useRef(false);

  // scroll to the right section if the URL has a hash (e.g. coming from /contact)
  useEffect(() => {
    if (window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  }, []);

  // auto-scroll the skills box left to right, looping seamlessly;
  // the list is rendered twice so it can reset without a visible jump.
  // still fully scrollable by hand (drag / trackpad / scrollbar) at any time.
  useEffect(() => {
    const el = skillsBoxRef.current;
    if (!el) return;
    let rafId;
    const speed = 0.6; // pixels per frame

    const step = () => {
      if (!isPaused.current) {
        el.scrollLeft += speed;
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = 0;
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      <header className="hero">
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow">Portfolio — B.E. Computer Science &amp; Engineering</div>
            <h1>Obupriya <em>N</em></h1>
            <p className="hero-role">
              Frontend developer and <strong>AI tools explorer</strong> building at the intersection of
              software, design and project management — currently interning as a{' '}
              <strong>Project Management Intern</strong> at{' '}
              <span className="company-name">Vettriswar Groups of Company Pvt. Ltd.</span>
            </p>
            <div className="hero-meta">
              <div><b>College</b>Mahendra Engineering College (Autonomous)</div>
              <div><b>Course</b>B.E. Computer Science &amp; Engineering</div>
            </div>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-solid">View Projects</a>
              <Link to="/contact" className="btn btn-outline">Get in Touch</Link>
            </div>
          </div>
          <div className="hero-photo-oval-wrap">
            <div className="hero-photo-glow"></div>
            <div className="hero-photo-oval">
              <img src="/images/profile.png" alt="Obupriya N" className="hero-photo" />
            </div>
          </div>
        </div>
      </header>

      <div style={{ position: 'relative' }}>
        <div className="seam">
          <svg preserveAspectRatio="none"><line className="seam-line" x1="1" y1="0" x2="1" y2="100%" /></svg>
        </div>

        <section id="about">
          <div className="stitch-node">
            <div className="eyebrow"><span className="sec-num">01</span> About</div>
            <h2>The <em>thread</em> connecting AI, code and craft.</h2>
          </div>
          <div className="about-grid" style={{ marginTop: '2.6rem' }}>
            <div className="about-text">
              <p>
                I'm <strong>Obupriya N</strong>, a Computer Science &amp; Engineering student at{' '}
                <strong>
                  <a href="https://mahendra.info/" target="_blank" rel="noopener noreferrer" className="about-link">
                    Mahendra Engineering College (Autonomous)
                  </a>
                </strong>. I work across AI tools, frontend development and project management.
              </p>
              <p>
                Currently a <strong>Project Management Intern</strong> at{' '}
                <span className="company-name">Vettriswar Groups of Company Pvt. Ltd.</span>, I explore what AI
                tools like Claude and ChatGPT can build, and apply that to real projects — from face recognition
                to garment-tech systems.
              </p>
            </div>
            <div className="info-card">
              <div className="info-row"><span>Name</span><span>Obupriya N</span></div>
              <div className="info-row"><span>Course</span><span>B.E. CSE</span></div>
              <div className="info-row"><span>College</span><span>Mahendra Engineering College (Autonomous)</span></div>
              <div className="info-row"><span>Currently</span><span>Project Management Intern</span></div>
              <div className="info-row"><span>Company</span><span>Vettriswar Groups of Company Pvt. Ltd.</span></div>
              <div className="info-row"><span>Email</span><span><a href="mailto:obupriya1101@gmail.com">obupriya1101@gmail.com</a></span></div>
              <div className="info-row"><span>Phone</span><span>+91 79040 75182</span></div>
              <div className="info-row"><span>LinkedIn</span><span><a href="https://www.linkedin.com/in/obupriya-n-31443a303" target="_blank" rel="noopener noreferrer">obupriya-n-31443a303</a></span></div>
              <div className="info-row"><span>GitHub</span><span><a href="https://github.com/Obupriya1101" target="_blank" rel="noopener noreferrer">Obupriya1101</a></span></div>
              <div className="info-row"><span>Company Site</span><span><a href="https://www.vettriswargroups.com" target="_blank" rel="noopener noreferrer">vettriswargroups.com</a></span></div>
              <div className="info-row"><span>College Site</span><span><a href="https://mahendra.info/" target="_blank" rel="noopener noreferrer">mahendra.info</a></span></div>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="stitch-node">
            <div className="eyebrow"><span className="sec-num">02</span> Skills</div>
            <h2>Tools I reach for, <em>daily</em>.</h2>
          </div>
          <div style={{ marginTop: '2.6rem' }}>
            <div className="skills-sub">Core Capabilities</div>
            <div
              className="skills-box"
              ref={skillsBoxRef}
              onMouseEnter={() => { isPaused.current = true; }}
              onMouseLeave={() => { isPaused.current = false; }}
              onTouchStart={() => { isPaused.current = true; }}
              onTouchEnd={() => { isPaused.current = false; }}
            >
              {[...SKILLS, ...SKILLS].map((skill, i) => (
                <div
                  className="skill-item"
                  key={`${skill.title}-${i}`}
                  aria-hidden={i >= SKILLS.length ? 'true' : undefined}
                >
                  <h4>{skill.title}</h4>
                  <p>{skill.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience">
          <div className="stitch-node">
            <div className="eyebrow"><span className="sec-num">03</span> Experience</div>
            <h2>Where I'm <em>working</em>.</h2>
          </div>
          <div className="exp-card" style={{ marginTop: '2.6rem' }}>
            <div className="exp-mark">"</div>
            <div>
              <div className="exp-role">Project Management Intern</div>
              <div className="exp-org">
                <a href="https://www.vettriswargroups.com" target="_blank" rel="noopener noreferrer">
                  Vettriswar Groups of Company Pvt. Ltd.
                </a>
              </div>
              <p className="exp-desc">
                Supporting project planning and delivery tracking as part of the project management team,
                with hands-on exposure to using AI tools for smarter workflows and documentation. Working
                closely with cross-functional teams to keep timelines realistic and communication clear
                across every stage of a project.
              </p>
              <ul className="exp-list">
                <li>Assisting with project timelines, milestones and status tracking</li>
                <li>Coordinating between teams to keep delivery on schedule</li>
                <li>Documenting workflows and reports using AI-assisted tools</li>
                <li>Supporting resource planning and day-to-day task follow-up</li>
                <li>Preparing progress updates for stakeholders and leadership</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="stitch-node">
            <div className="eyebrow"><span className="sec-num">04</span> Projects</div>
            <h2>Selected <em>work</em>.</h2>
          </div>
          <div className="project-grid" style={{ marginTop: '2.6rem' }}>
            <div className="project-card">
              <div className="project-num">01</div>
              <h3>Face Recognition Application</h3>
              <p>An app that detects and identifies faces in real time using computer vision.</p>
              <div className="project-tags"><span>AI / ML</span><span>Computer Vision</span></div>
            </div>
            <div className="project-card">
              <div className="project-num">02</div>
              <h3>Smartstitch</h3>
              <p>A 3D-integrated garment management system for design and production tracking.</p>
              <div className="project-tags"><span>3D</span><span>Full Stack</span><span>Garment Tech</span></div>
            </div>
            <div className="project-card">
              <div className="project-num">03</div>
              <h3>Assembly Projects</h3>
              <p>Low-level programs built in assembly, strengthening core systems logic.</p>
              <div className="project-tags"><span>Systems</span><span>Engineering</span></div>
            </div>
            <div className="project-card">
              <div className="project-num">04</div>
              <h3>3D Portfolio</h3>
              <p>An interactive 3D portfolio that turns a personal profile into a spatial experience.</p>
              <div className="project-tags"><span>3D Web</span><span>Frontend</span></div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
