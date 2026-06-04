import { useState, useEffect, useRef } from "react";

const data = {
  name: "Shounak Ghosh",
  title: "Senior Software Engineer",
  tagline: "Java · Spring Boot · Kafka · Microservices · AWS",
  email: "shounak.ghosh.work98@gmail.com",
  phone: "+91-7384934689",
  linkedin: "https://linkedin.com/in/shounak-g/",
  github: "https://github.com/shounakBack",
  leetcode: "https://leetcode.com/u/Shounakbale/",
  location: "Kolkata · Open to Bengaluru / Hyderabad / Mumbai / Remote",
  summary:
    "Senior Software Engineer with 5+ years building high-scale, event-driven microservices using Java, Spring Boot, and Apache Kafka. Scaled distributed systems to 10,000+ orders/hour, improved efficiency by 30%, and delivered features impacting 2 lakh+ products. Hands-on with AWS, Docker, Kubernetes, CI/CD, and cross-functional team leadership.",
  skills: [
    { cat: "Languages", items: ["Java", "Python"] },
    { cat: "Backend", items: ["Spring Boot", "Spring Security", "Hibernate/JPA", "REST", "gRPC", "GraphQL", "Microservices"] },
    { cat: "Messaging", items: ["Apache Kafka", "JMS", "Event-Driven Architecture"] },
    { cat: "Cloud & DevOps", items: ["AWS (EC2, S3, RDS, Lambda)", "Docker", "Kubernetes", "Jenkins", "CI/CD", "Prometheus", "Grafana"] },
    { cat: "Database", items: ["MySQL", "PostgreSQL", "Redis"] },
    { cat: "Testing", items: ["JUnit", "Mockito", "TDD"] },
    { cat: "Other", items: ["System Design (LLD/HLD)", "OOP", "DSA", "Multithreading", "SOLID", "Distributed Systems", "Agile/Scrum"] },
  ],
  experience: [
    {
      role: "Senior Software Engineer",
      company: "Capgemini",
      client: "AstraZeneca",
      period: "May 2025 – Present",
      bullets: [
        "Architected 4 Spring Boot microservices integrated with Apache Kafka for event-driven order-processing pipelines handling 50K+ events/day on AWS EC2; wrote JUnit + Mockito unit tests with 80%+ coverage, reducing production defects by 25% and cutting average API response latency from 320ms to 255ms.",
        "Implemented CI/CD pipelines (Jenkins + Docker + Kubernetes) with automated JUnit regression gates; integrated distributed tracing (Spring Boot Actuator + CloudWatch) cutting mean deployment time by 40% with zero critical production incidents across 3 environments.",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Accenture",
      client: "Walmart",
      period: "Feb 2025 – May 2025",
      note: "contract engagement",
      bullets: [
        "Built Spring Boot REST integration layer connecting SAP ERP to AWS Lambda + RDS (PostgreSQL) microservices via API Gateway, processing 1M+ records/day across 3 systems; added Mockito-based contract tests reducing data processing time by 30%.",
      ],
    },
    {
      role: "Software Engineer",
      company: "TCS Digital",
      client: "CROMA – Tata",
      period: "Aug 2021 – Feb 2025",
      bullets: [
        "Migrated Croma's warehouse inventory (80K+ SKUs) from ERP monolith to Blue Yonder WMS using Spring Boot + Kafka; JUnit integration tests caught 15 critical defects pre-release, boosting operational efficiency by 30%.",
        "Built multi-threaded JMS-to-ERP order management interface using Spring Boot + Redis, scaling throughput 2.5× to sustain 10,000+ orders/hour during festive peak — awarded Star of the Quarter.",
        "Led design of multi-line fulfilment feature enabling per-product delivery mode selection in clubbed orders, impacting 2 lakh+ products with zero critical post-release defects.",
        "Drove monolith-to-microservices migration across 12+ services using Spring Boot, Docker & Kubernetes; mentored 6 engineers, cutting regression defects by 35%.",
      ],
    },
  ],
  achievements: [
    "⭐ Star of the Quarter — TCS Digital, for engineering a festive-season pipeline sustaining 10,000+ orders/hour.",
    "🏆 AIR 576 in TCS Code Vita Season 9 — earned Pre-Placement Offer with TCS.",
    "💻 700+ LeetCode problems solved — consistent top-quartile DSA performer.",
  ],
  education: {
    degree: "B.Tech in Information Technology",
    institute: "Heritage Institute of Technology, Kolkata",
    year: "Jun 2021",
    cgpa: "8.26 / 10",
  },
  certifications: [
    "Apache Kafka for Developers — Confluent",
    "Spring Boot & Microservices – Advanced — Udemy",
    "Microservices with Spring Cloud — Coursera",
    "Docker & Kubernetes: The Practical Guide — Udemy",
  ],
  project: {
    name: "Image Captioning",
    tags: ["Deep Learning", "TensorFlow", "CNN+LSTM"],
    desc: "Achieved BLEU-4 score 0.75 on Flickr 8K dataset using a CNN encoder + LSTM decoder architecture for word-by-word caption generation.",
    link: "https://github.com/shounakBack/Image-Captioning",
  },
};

const NAV = ["About", "Skills", "Experience", "Projects", "Achievements", "Contact"];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Section({ id, children }) {
  const [ref, visible] = useInView();
  return (
    <section id={id} ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)", transition: "opacity 0.7s ease, transform 0.7s ease", padding: "5rem 0" }}>
      {children}
    </section>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem" }}>
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", color: "var(--accent)", letterSpacing: "0.2em", textTransform: "uppercase" }}>{children}</span>
      <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, var(--accent), transparent)" }} />
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.getAttribute("data-nav") || ""); });
    }, { threshold: 0.4 });
    NAV.forEach(n => { const el = document.getElementById(n.toLowerCase()); if (el) { el.setAttribute("data-nav", n); obs.observe(el); } });
    return () => obs.disconnect();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(data.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
    :root {
      --bg: #080c12;
      --surface: #0e1420;
      --surface2: #141c2a;
      --accent: #4fffb0;
      --accent2: #00c8ff;
      --text: #e8edf5;
      --muted: #6b7a96;
      --border: rgba(255,255,255,0.07);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; line-height: 1.7; }
    ::selection { background: var(--accent); color: #000; }
    a { color: inherit; text-decoration: none; }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }

    .noise {
      position: fixed; inset: 0; pointer-events: none; z-index: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
      background-size: 200px;
    }
    .grid-bg {
      position: fixed; inset: 0; pointer-events: none; z-index: 0;
      background-image: linear-gradient(rgba(79,255,176,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(79,255,176,0.025) 1px, transparent 1px);
      background-size: 60px 60px;
    }
    .glow { position: fixed; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle, rgba(79,255,176,0.06) 0%, transparent 70%); pointer-events: none; top: -200px; right: -100px; z-index: 0; }
    .glow2 { position: fixed; width: 400px; height: 400px; border-radius: 50%; background: radial-gradient(circle, rgba(0,200,255,0.05) 0%, transparent 70%); pointer-events: none; bottom: 100px; left: -100px; z-index: 0; }

    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      transition: background 0.3s, backdrop-filter 0.3s, border-color 0.3s;
    }
    nav.scrolled { background: rgba(8,12,18,0.88); backdrop-filter: blur(20px); border-bottom: 1px solid var(--border); }
    .nav-inner { max-width: 1100px; margin: 0 auto; padding: 0 2rem; height: 64px; display: flex; align-items: center; justify-content: space-between; }
    .nav-logo { font-family: 'Space Mono', monospace; font-size: 0.85rem; color: var(--accent); letter-spacing: 0.05em; }
    .nav-links { display: flex; gap: 2.5rem; list-style: none; }
    .nav-links a { font-family: 'Space Mono', monospace; font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); transition: color 0.2s; cursor: pointer; }
    .nav-links a:hover, .nav-links a.active { color: var(--accent); }
    .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; padding: 4px; }
    .hamburger span { display: block; width: 22px; height: 2px; background: var(--text); transition: all 0.3s; }

    .mobile-menu { display: none; position: fixed; inset: 0; background: rgba(8,12,18,0.97); z-index: 99; flex-direction: column; align-items: center; justify-content: center; gap: 2.5rem; }
    .mobile-menu.open { display: flex; }
    .mobile-menu a { font-family: 'Syne', sans-serif; font-size: 2rem; font-weight: 700; color: var(--text); cursor: pointer; transition: color 0.2s; }
    .mobile-menu a:hover { color: var(--accent); }

    .container { max-width: 1100px; margin: 0 auto; padding: 0 2rem; position: relative; z-index: 1; }

    /* Hero */
    #about { min-height: 100vh; display: flex; align-items: center; padding-top: 64px !important; }
    .hero-eyebrow { font-family: 'Space Mono', monospace; font-size: 0.72rem; color: var(--accent); letter-spacing: 0.25em; text-transform: uppercase; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.75rem; }
    .hero-eyebrow::before { content: ''; display: inline-block; width: 32px; height: 1px; background: var(--accent); }
    h1.hero-name { font-family: 'Syne', sans-serif; font-size: clamp(3rem, 8vw, 6.5rem); font-weight: 800; line-height: 0.95; letter-spacing: -0.03em; color: var(--text); margin-bottom: 0.5rem; }
    h1.hero-name span { color: var(--accent); }
    .hero-role { font-family: 'Syne', sans-serif; font-size: clamp(1rem, 2.5vw, 1.5rem); font-weight: 400; color: var(--muted); margin-bottom: 2rem; }
    .hero-summary { max-width: 620px; color: #a0aec0; font-size: 1.05rem; line-height: 1.8; margin-bottom: 3rem; }
    .hero-ctas { display: flex; gap: 1rem; flex-wrap: wrap; }
    .btn-primary { padding: 0.85rem 2rem; background: var(--accent); color: #000; font-family: 'Space Mono', monospace; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; border: none; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px)); }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(79,255,176,0.3); }
    .btn-outline { padding: 0.85rem 2rem; background: transparent; color: var(--text); font-family: 'Space Mono', monospace; font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase; border: 1px solid var(--border); cursor: pointer; transition: border-color 0.2s, color 0.2s; }
    .btn-outline:hover { border-color: var(--accent); color: var(--accent); }
    .hero-stats { display: flex; gap: 3rem; margin-top: 4rem; padding-top: 2rem; border-top: 1px solid var(--border); flex-wrap: wrap; }
    .stat-num { font-family: 'Syne', sans-serif; font-size: 2.2rem; font-weight: 800; color: var(--accent); display: block; }
    .stat-label { font-size: 0.8rem; color: var(--muted); letter-spacing: 0.05em; }

    /* Skills */
    .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.25rem; }
    .skill-card { background: var(--surface); border: 1px solid var(--border); padding: 1.5rem; transition: border-color 0.2s, transform 0.2s; position: relative; overflow: hidden; }
    .skill-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, var(--accent), var(--accent2)); transform: scaleX(0); transform-origin: left; transition: transform 0.3s; }
    .skill-card:hover { border-color: rgba(79,255,176,0.3); transform: translateY(-3px); }
    .skill-card:hover::before { transform: scaleX(1); }
    .skill-cat { font-family: 'Space Mono', monospace; font-size: 0.65rem; color: var(--accent); letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 1rem; }
    .skill-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .skill-tag { font-size: 0.8rem; padding: 0.3rem 0.75rem; background: var(--surface2); color: var(--text); border: 1px solid var(--border); }

    /* Experience */
    .exp-list { display: flex; flex-direction: column; gap: 0; }
    .exp-item { display: grid; grid-template-columns: 200px 1fr; gap: 3rem; padding: 2.5rem 0; border-top: 1px solid var(--border); position: relative; }
    .exp-item:last-child { border-bottom: 1px solid var(--border); }
    .exp-left { position: sticky; top: 80px; align-self: start; }
    .exp-period { font-family: 'Space Mono', monospace; font-size: 0.68rem; color: var(--accent); letter-spacing: 0.08em; margin-bottom: 0.5rem; }
    .exp-company { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; color: var(--text); margin-bottom: 0.25rem; }
    .exp-client { font-size: 0.8rem; color: var(--muted); }
    .exp-note { font-family: 'Space Mono', monospace; font-size: 0.65rem; color: var(--accent2); margin-top: 0.25rem; }
    .exp-role { font-family: 'Syne', sans-serif; font-size: 1.25rem; font-weight: 700; color: var(--text); margin-bottom: 1.25rem; }
    .exp-bullets { list-style: none; display: flex; flex-direction: column; gap: 0.85rem; }
    .exp-bullets li { font-size: 0.92rem; color: #a0aec0; line-height: 1.75; padding-left: 1.25rem; position: relative; }
    .exp-bullets li::before { content: '›'; position: absolute; left: 0; color: var(--accent); font-size: 1.1rem; line-height: 1.6; }

    /* Project */
    .project-card { background: var(--surface); border: 1px solid var(--border); padding: 2.5rem; display: grid; grid-template-columns: 1fr auto; gap: 2rem; align-items: start; transition: border-color 0.3s; max-width: 700px; }
    .project-card:hover { border-color: rgba(79,255,176,0.4); }
    .proj-name { font-family: 'Syne', sans-serif; font-size: 1.5rem; font-weight: 800; color: var(--text); margin-bottom: 0.75rem; }
    .proj-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem; }
    .proj-tag { font-family: 'Space Mono', monospace; font-size: 0.65rem; padding: 0.25rem 0.65rem; border: 1px solid var(--accent); color: var(--accent); }
    .proj-desc { font-size: 0.9rem; color: #a0aec0; line-height: 1.75; }
    .proj-link { font-family: 'Space Mono', monospace; font-size: 0.7rem; color: var(--accent); letter-spacing: 0.1em; text-transform: uppercase; border-bottom: 1px solid var(--accent); padding-bottom: 2px; white-space: nowrap; transition: opacity 0.2s; }
    .proj-link:hover { opacity: 0.7; }

    /* Achievements */
    .ach-list { display: flex; flex-direction: column; gap: 1rem; }
    .ach-item { background: var(--surface); border: 1px solid var(--border); border-left: 3px solid var(--accent); padding: 1.25rem 1.5rem; font-size: 0.95rem; color: #a0aec0; line-height: 1.7; transition: transform 0.2s; }
    .ach-item:hover { transform: translateX(6px); }

    /* Certs */
    .cert-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-top: 1.5rem; }
    .cert-item { background: var(--surface2); border: 1px solid var(--border); padding: 1rem 1.25rem; font-family: 'Space Mono', monospace; font-size: 0.72rem; color: var(--muted); line-height: 1.6; }

    /* Contact */
    #contact { min-height: 50vh; display: flex; align-items: center; }
    .contact-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
    .contact-heading { font-family: 'Syne', sans-serif; font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800; color: var(--text); line-height: 1.1; margin-bottom: 1.5rem; }
    .contact-heading span { color: var(--accent); }
    .contact-links { display: flex; flex-direction: column; gap: 1rem; }
    .contact-link { display: flex; align-items: center; gap: 1rem; padding: 1rem 1.25rem; background: var(--surface); border: 1px solid var(--border); transition: border-color 0.2s, transform 0.2s; cursor: pointer; }
    .contact-link:hover { border-color: var(--accent); transform: translateX(6px); }
    .contact-link-label { font-family: 'Space Mono', monospace; font-size: 0.65rem; color: var(--accent); letter-spacing: 0.12em; text-transform: uppercase; }
    .contact-link-val { font-size: 0.9rem; color: var(--text); }
    .copy-badge { font-family: 'Space Mono', monospace; font-size: 0.6rem; color: var(--accent); background: rgba(79,255,176,0.1); border: 1px solid var(--accent); padding: 2px 8px; margin-left: auto; transition: opacity 0.3s; }

    /* Footer */
    footer { border-top: 1px solid var(--border); padding: 2rem; text-align: center; font-family: 'Space Mono', monospace; font-size: 0.68rem; color: var(--muted); }

    @media (max-width: 768px) {
      .nav-links { display: none; }
      .hamburger { display: flex; }
      .exp-item { grid-template-columns: 1fr; gap: 1rem; }
      .exp-left { position: static; }
      .contact-inner { grid-template-columns: 1fr; gap: 2rem; }
      .project-card { grid-template-columns: 1fr; }
      .hero-stats { gap: 2rem; }
    }
  `;

  return (
    <>
      <style>{css}</style>
      <div className="noise" />
      <div className="grid-bg" />
      <div className="glow" />
      <div className="glow2" />

      {/* Nav */}
      <nav className={scrolled ? "scrolled" : ""}>
        <div className="nav-inner">
          <div className="nav-logo">SG_</div>
          <ul className="nav-links">
            {NAV.map(n => (
              <li key={n}><a className={active === n ? "active" : ""} onClick={() => scrollTo(n)}>{n}</a></li>
            ))}
          </ul>
          <div className="hamburger" onClick={() => setMenuOpen(true)}>
            <span /><span /><span />
          </div>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <div style={{ position: "absolute", top: "1.5rem", right: "2rem", cursor: "pointer", fontSize: "1.5rem", color: "var(--muted)" }} onClick={() => setMenuOpen(false)}>✕</div>
        {NAV.map(n => <a key={n} onClick={() => scrollTo(n)}>{n}</a>)}
      </div>

      <div className="container">
        {/* Hero */}
        <section id="about" style={{ opacity: 1, transform: "none", padding: "5rem 0" }}>
          <div className="hero-eyebrow">Available for opportunities</div>
          <h1 className="hero-name">
            Shounak<br /><span>Ghosh</span>
          </h1>
          <p className="hero-role">Senior Software Engineer · Java & Distributed Systems</p>
          <p className="hero-summary">{data.summary}</p>
          <div className="hero-ctas">
            <a href={data.linkedin} target="_blank" rel="noreferrer">
              <button className="btn-primary">View LinkedIn ↗</button>
            </a>
            <a href={data.github} target="_blank" rel="noreferrer">
              <button className="btn-outline">GitHub ↗</button>
            </a>
          </div>
          <div className="hero-stats">
            {[["5+", "Years Experience"], ["10K+", "Orders/Hour Scaled"], ["700+", "LeetCode Problems"], ["2L+", "Products Impacted"]].map(([num, lbl]) => (
              <div key={lbl}>
                <span className="stat-num">{num}</span>
                <span className="stat-label">{lbl}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <Section id="skills">
          <SectionLabel>Core Skills</SectionLabel>
          <div className="skills-grid">
            {data.skills.map(s => (
              <div key={s.cat} className="skill-card">
                <div className="skill-cat">{s.cat}</div>
                <div className="skill-tags">
                  {s.items.map(i => <span key={i} className="skill-tag">{i}</span>)}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience">
          <SectionLabel>Work Experience</SectionLabel>
          <div className="exp-list">
            {data.experience.map((e, i) => (
              <div key={i} className="exp-item">
                <div className="exp-left">
                  <div className="exp-period">{e.period}</div>
                  <div className="exp-company">{e.company}</div>
                  <div className="exp-client">Client: {e.client}</div>
                  {e.note && <div className="exp-note">({e.note})</div>}
                </div>
                <div className="exp-right">
                  <div className="exp-role">{e.role}</div>
                  <ul className="exp-bullets">
                    {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects">
          <SectionLabel>Projects</SectionLabel>
          <div className="project-card">
            <div>
              <div className="proj-name">{data.project.name}</div>
              <div className="proj-tags">
                {data.project.tags.map(t => <span key={t} className="proj-tag">{t}</span>)}
              </div>
              <p className="proj-desc">{data.project.desc}</p>
            </div>
            <a href={data.project.link} target="_blank" rel="noreferrer" className="proj-link">View on GitHub ↗</a>
          </div>
        </Section>

        {/* Achievements */}
        <Section id="achievements">
          <SectionLabel>Achievements</SectionLabel>
          <div className="ach-list">
            {data.achievements.map((a, i) => (
              <div key={i} className="ach-item">{a}</div>
            ))}
          </div>
          <div style={{ marginTop: "3rem" }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", color: "var(--accent)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Education</div>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", padding: "1.5rem 2rem" }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.25rem" }}>{data.education.degree}</div>
              <div style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{data.education.institute} · {data.education.year} · CGPA {data.education.cgpa}</div>
            </div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", color: "var(--accent)", letterSpacing: "0.15em", textTransform: "uppercase", margin: "1.5rem 0 0.75rem" }}>Certifications</div>
            <div className="cert-grid">
              {data.certifications.map((c, i) => <div key={i} className="cert-item">{c}</div>)}
            </div>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact">
          <div className="contact-inner">
            <div>
              <SectionLabel>Contact</SectionLabel>
              <div className="contact-heading">Let's build<br />something<br /><span>great.</span></div>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{data.location}</p>
            </div>
            <div className="contact-links">
              <div className="contact-link" onClick={copyEmail}>
                <div>
                  <div className="contact-link-label">Email</div>
                  <div className="contact-link-val">{data.email}</div>
                </div>
                <div className="copy-badge" style={{ opacity: copied ? 1 : 0.5 }}>{copied ? "Copied!" : "Copy"}</div>
              </div>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="contact-link">
                <div>
                  <div className="contact-link-label">LinkedIn</div>
                  <div className="contact-link-val">linkedin.com/in/shounak-g</div>
                </div>
                <div style={{ marginLeft: "auto", color: "var(--accent)" }}>↗</div>
              </a>
              <a href={data.github} target="_blank" rel="noreferrer" className="contact-link">
                <div>
                  <div className="contact-link-label">GitHub</div>
                  <div className="contact-link-val">github.com/shounakBack</div>
                </div>
                <div style={{ marginLeft: "auto", color: "var(--accent)" }}>↗</div>
              </a>
              <a href={data.leetcode} target="_blank" rel="noreferrer" className="contact-link">
                <div>
                  <div className="contact-link-label">LeetCode</div>
                  <div className="contact-link-val">700+ problems solved</div>
                </div>
                <div style={{ marginLeft: "auto", color: "var(--accent)" }}>↗</div>
              </a>
            </div>
          </div>
        </Section>
      </div>

      <footer>
        <span>Built by Shounak Ghosh · {new Date().getFullYear()}</span>
      </footer>
    </>
  );
}