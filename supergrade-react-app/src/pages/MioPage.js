import React, { useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './MioPage.css';

/* ─────────────────────────────────────────────
   SVG MASCOT – Hero (standing)
───────────────────────────────────────────── */
function HeroMascot() {
  return (
    <svg viewBox="0 0 280 340" xmlns="http://www.w3.org/2000/svg" fill="none">
      <ellipse cx="140" cy="330" rx="70" ry="10" fill="rgba(0,0,0,0.18)" />
      <path d="M168 260 Q220 240 230 200 Q238 168 215 155" stroke="#7ab3cc" strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M215 155 Q208 148 218 142 Q228 136 222 148" fill="#8ec4d8" stroke="#7ab3cc" strokeWidth="2" />
      <ellipse cx="108" cy="310" rx="22" ry="12" fill="#1a1a2e" transform="rotate(-8,108,310)" />
      <rect x="90" y="270" width="28" height="45" rx="8" fill="#2d3a5c" />
      <ellipse cx="160" cy="312" rx="22" ry="11" fill="#1a1a2e" transform="rotate(5,160,312)" />
      <rect x="142" y="272" width="28" height="44" rx="8" fill="#2d3a5c" />
      <rect x="82" y="195" width="116" height="100" rx="30" fill="#e8e0d5" />
      <path d="M118 230 Q140 238 162 230" stroke="#c8bfb0" strokeWidth="2" strokeLinecap="round" fill="none" />
      <text x="140" y="260" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="9" fontWeight="700" fill="#888">Mio AI</text>
      <path d="M82 215 Q52 230 48 260 Q46 275 60 278" stroke="#7ab3cc" strokeWidth="16" strokeLinecap="round" fill="none" />
      <circle cx="58" cy="280" r="12" fill="#7ab3cc" />
      <path d="M198 215 Q225 228 230 255 Q234 270 220 275" stroke="#7ab3cc" strokeWidth="16" strokeLinecap="round" fill="none" />
      <circle cx="222" cy="277" r="12" fill="#7ab3cc" />
      <rect x="122" y="178" width="36" height="25" rx="10" fill="#8ec4d8" />
      <ellipse cx="140" cy="148" rx="62" ry="58" fill="#8ec4d8" />
      <path d="M85 105 L72 65 L108 95 Z" fill="#7ab3cc" />
      <path d="M85 105 L77 78 L103 96 Z" fill="#f0b8c0" />
      <path d="M195 105 L208 65 L172 95 Z" fill="#7ab3cc" />
      <path d="M195 105 L203 78 L177 96 Z" fill="#f0b8c0" />
      <ellipse cx="116" cy="145" rx="14" ry="15" fill="#fff" />
      <ellipse cx="164" cy="145" rx="14" ry="15" fill="#fff" />
      <ellipse cx="116" cy="147" rx="9" ry="10" fill="#3a6fa8" />
      <ellipse cx="164" cy="147" rx="9" ry="10" fill="#3a6fa8" />
      <ellipse cx="116" cy="147" rx="5" ry="6" fill="#0d1a30" />
      <ellipse cx="164" cy="147" rx="5" ry="6" fill="#0d1a30" />
      <circle cx="119" cy="143" r="2.5" fill="#fff" />
      <circle cx="167" cy="143" r="2.5" fill="#fff" />
      <path d="M105 130 Q116 124 127 130" stroke="#4a6a8a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M153 130 Q164 124 175 130" stroke="#4a6a8a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <ellipse cx="140" cy="160" rx="6" ry="4" fill="#4a8ab0" />
      <path d="M128 168 Q140 178 152 168" stroke="#4a8ab0" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <line x1="82" y1="162" x2="118" y2="164" stroke="rgba(60,100,140,0.5)" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="80" y1="168" x2="116" y2="168" stroke="rgba(60,100,140,0.5)" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="162" y1="164" x2="198" y2="162" stroke="rgba(60,100,140,0.5)" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="164" y1="168" x2="200" y2="168" stroke="rgba(60,100,140,0.5)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   SVG MASCOT – Stats (with laptop)
───────────────────────────────────────────── */
function StatsMascot() {
  return (
    <svg viewBox="0 0 240 295" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <linearGradient id="scrGlow" x1="40" y1="180" x2="198" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4a90d9" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#1a3a6e" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect x="18" y="228" width="204" height="13" rx="6" fill="#111130" />
      <rect x="36" y="176" width="168" height="58" rx="8" fill="#1e1e4e" />
      <rect x="40" y="180" width="160" height="50" rx="5" fill="url(#scrGlow)" />
      <rect x="48" y="188" width="65" height="3" rx="1.5" fill="rgba(255,255,255,0.55)" />
      <rect x="48" y="196" width="100" height="3" rx="1.5" fill="rgba(255,255,255,0.35)" />
      <rect x="48" y="204" width="80" height="3" rx="1.5" fill="rgba(255,255,255,0.35)" />
      <rect x="48" y="212" width="55" height="3" rx="1.5" fill="rgba(255,255,255,0.55)" />
      <path d="M76 182 Q52 192 44 215" stroke="#7ab3cc" strokeWidth="15" strokeLinecap="round" fill="none" />
      <circle cx="42" cy="218" r="11" fill="#7ab3cc" />
      <path d="M164 182 Q188 192 196 215" stroke="#7ab3cc" strokeWidth="15" strokeLinecap="round" fill="none" />
      <circle cx="198" cy="218" r="11" fill="#7ab3cc" />
      <rect x="72" y="148" width="96" height="70" rx="22" fill="#1a2a5e" />
      <rect x="92" y="148" width="56" height="12" rx="6" fill="#2a5aae" />
      <rect x="104" y="166" width="32" height="20" rx="4" fill="#4a90d9" fillOpacity="0.8" />
      <text x="120" y="180" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="6.5" fontWeight="700" fill="#fff">Mio AI</text>
      <ellipse cx="120" cy="106" rx="56" ry="52" fill="#8ec4d8" />
      <path d="M72 74 L57 38 L90 67 Z" fill="#7ab3cc" />
      <path d="M72 74 L64 51 L86 69 Z" fill="#f0b8c0" />
      <path d="M168 74 L183 38 L150 67 Z" fill="#7ab3cc" />
      <path d="M168 74 L176 51 L154 69 Z" fill="#f0b8c0" />
      <ellipse cx="100" cy="104" rx="13" ry="14" fill="#fff" />
      <ellipse cx="140" cy="104" rx="13" ry="14" fill="#fff" />
      <ellipse cx="100" cy="106" rx="8" ry="9" fill="#3a6fa8" />
      <ellipse cx="140" cy="106" rx="8" ry="9" fill="#3a6fa8" />
      <ellipse cx="100" cy="106" rx="4.5" ry="5" fill="#0d1a30" />
      <ellipse cx="140" cy="106" rx="4.5" ry="5" fill="#0d1a30" />
      <circle cx="103" cy="102" r="2" fill="#fff" />
      <circle cx="143" cy="102" r="2" fill="#fff" />
      <ellipse cx="120" cy="118" rx="5" ry="3.5" fill="#4a8ab0" />
      <path d="M109 126 Q120 137 131 126" stroke="#4a8ab0" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <line x1="66" y1="120" x2="104" y2="122" stroke="rgba(60,100,140,0.45)" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="64" y1="127" x2="102" y2="127" stroke="rgba(60,100,140,0.45)" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="138" y1="122" x2="174" y2="120" stroke="rgba(60,100,140,0.45)" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="138" y1="127" x2="176" y2="127" stroke="rgba(60,100,140,0.45)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   STAT COUNTER HOOK
───────────────────────────────────────────── */
function useStatCounter(target, duration = 1400) {
  const [count, setCount] = React.useState(0);
  const observedRef = useRef(false);
  const elRef = useRef(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !observedRef.current) {
          observedRef.current = true;
          const startTime = performance.now();
          const update = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(update);
          };
          requestAnimationFrame(update);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, elRef };
}

/* ─────────────────────────────────────────────
   SCROLL REVEAL HOOK
───────────────────────────────────────────── */
function useScrollReveal(containerRef) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const selectors = [
      '.below-hero', '.features-strip', '.agents-section',
      '.getting-started', '.stats-section', '.stat-cards-extra',
      '.testimonials-section', '.security-section', '.cta-banner'
    ];

    const elements = container.querySelectorAll(selectors.join(', '));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [containerRef]);
}

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function MioPage() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  const stat1 = useStatCounter(70);
  const stat2 = useStatCounter(80);

  return (
    <div className="mio-page" ref={pageRef}>

      {/* ══════════════════ HERO ══════════════════ */}
      <section className="hero-wrap">

        {/* Grid background */}
        <div className="grid-bg">
          <svg viewBox="0 0 1440 620" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <g stroke="rgba(180,120,255,0.55)" strokeWidth="0.8" fill="none">
              {[40,80,120,160,200,240,280,320,360,400,440,480,520,560,600].map(y => (
                <line key={`h${y}`} x1="0" y1={y} x2="1440" y2={y} />
              ))}
              {[60,120,180,240,300,360,420,480,540,600,660,720,780,840,900,960,1020,1080,1140,1200,1260,1320,1380].map(x => (
                <line key={`v${x}`} x1={x} y1="0" x2={x} y2="620" />
              ))}
            </g>
          </svg>
        </div>

        <div className="hero-glow" />

        {/* Sparkles */}
        <span className="sp sp-a">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 1L12 8L19 10L12 12L10 19L8 12L1 10L8 8Z" fill="#f0c040" />
          </svg>
        </span>
        <span className="sp sp-b">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 1L10 6L15 8L10 10L8 15L6 10L1 8L6 6Z" fill="#e74c3c" />
          </svg>
        </span>
        <span className="sp sp-c">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M11 1L13.5 8.5L21 11L13.5 13.5L11 21L8.5 13.5L1 11L8.5 8.5Z" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" fill="none" />
          </svg>
        </span>
        <span className="sp sp-d">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1L8.5 5.5L13 7L8.5 8.5L7 13L5.5 8.5L1 7L5.5 5.5Z" fill="rgba(100,200,255,0.7)" />
          </svg>
        </span>

      {/* ── Navbar ── */}
      <nav className="mio-nav">
        <Link to="/" className="mio-logo">
          <div className="mio-logo-icon">M</div>
          <span className="mio-logo-text">meritto</span>
        </Link>
        <div className="nav-right">
          <Link to="/" className="nav-back">
            <span>&larr;</span> Back to Home
          </Link>
          <button className="nav-pill" onClick={() => navigate('/DemoForm')}>
            Schedule a Demo <span className="nav-pill-icon">&rsaquo;</span>
          </button>
        </div>
      </nav>

        {/* Hero content */}
        <div className="hero-content">
          <h1 className="hero-title">
            Meet <span className="underline-text">Mio AI</span>, Your Digital Teammate
          </h1>
          <p className="hero-subtitle">
            High-performance, industry-ready AI that works for your student engagement, enrollment processes, and teams.
          </p>
          <button className="btn-demo" onClick={() => navigate('/DemoForm')}>Schedule a Demo &nbsp;›</button>
        </div>

        {/* Mascot */}
        <div className="mascot-wrap">
          <div className="mascot-svg-wrap">
            <HeroMascot />
          </div>
        </div>
      </section>

      {/* ══════════════════ BELOW HERO ══════════════════ */}
      <section className="below-hero">
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px' }}>
          <h2>AI that works for your educational organization,<br />so you don't have to</h2>
          <p>Mio AI is your virtual workforce teammate, leveraging AI and LLM models to enhance student engagement, enrollment, and team efficiency. Seamlessly integrated with Meritto, it adds instant capacity to your enrollment workflows, scales growth, and delivers the high-quality experiences your students deserve — without adding headcount.</p>
        </div>
      </section>

      {/* ══════════════════ FEATURES STRIP ══════════════════ */}
      <section className="features-strip">
        <div className="features-container">
          <div className="features-grid">

            {/* Feature 1 */}
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="19" r="10" stroke="#4a1fa8" strokeWidth="2.5" />
                  <circle cx="24" cy="19" r="4" fill="#4a1fa8" />
                  <line x1="24" y1="9" x2="24" y2="4" stroke="#4a1fa8" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="24" y1="34" x2="24" y2="39" stroke="#4a1fa8" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="14" y1="19" x2="9" y2="19" stroke="#4a1fa8" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="39" y1="19" x2="34" y2="19" stroke="#4a1fa8" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M18 30 L12 42 M30 30 L36 42" stroke="#4a1fa8" strokeWidth="2" strokeLinecap="round" />
                  <line x1="12" y1="42" x2="36" y2="42" stroke="#4a1fa8" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h4 className="feature-title">Getting started is intuitive</h4>
              <p className="feature-desc">No technical know-how needed</p>
            </div>

            {/* Feature 2 */}
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="16" r="7" fill="#4a1fa8" />
                  <circle cx="12" cy="28" r="5" fill="#4a1fa8" />
                  <circle cx="24" cy="34" r="5" fill="#4a1fa8" />
                  <circle cx="36" cy="28" r="5" fill="#4a1fa8" />
                  <line x1="24" y1="23" x2="12" y2="28" stroke="#4a1fa8" strokeWidth="2" />
                  <line x1="24" y1="23" x2="24" y2="29" stroke="#4a1fa8" strokeWidth="2" />
                  <line x1="24" y1="23" x2="36" y2="28" stroke="#4a1fa8" strokeWidth="2" />
                  <circle cx="6" cy="38" r="3" fill="#4a1fa8" />
                  <circle cx="18" cy="42" r="3" fill="#4a1fa8" />
                  <circle cx="30" cy="42" r="3" fill="#4a1fa8" />
                  <circle cx="42" cy="38" r="3" fill="#4a1fa8" />
                  <line x1="12" y1="33" x2="6" y2="38" stroke="#4a1fa8" strokeWidth="1.5" />
                  <line x1="12" y1="33" x2="18" y2="42" stroke="#4a1fa8" strokeWidth="1.5" />
                  <line x1="24" y1="39" x2="18" y2="42" stroke="#4a1fa8" strokeWidth="1.5" />
                  <line x1="24" y1="39" x2="30" y2="42" stroke="#4a1fa8" strokeWidth="1.5" />
                  <line x1="36" y1="33" x2="30" y2="42" stroke="#4a1fa8" strokeWidth="1.5" />
                  <line x1="36" y1="33" x2="42" y2="38" stroke="#4a1fa8" strokeWidth="1.5" />
                </svg>
              </div>
              <h4 className="feature-title">Built for Education</h4>
              <p className="feature-desc">Pre-trained on real enrollment journeys. Ready on Day 1</p>
            </div>

            {/* Feature 3 */}
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect x="10" y="6" width="28" height="20" rx="5" fill="#4a1fa8" />
                  <path d="M18 26 L14 33 L22 28" fill="#4a1fa8" />
                  <circle cx="16" cy="40" r="5" fill="#4a1fa8" />
                  <path d="M8 48 Q16 42 24 48" stroke="#4a1fa8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  <circle cx="32" cy="40" r="5" fill="#4a1fa8" />
                  <path d="M24 48 Q32 42 40 48" stroke="#4a1fa8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                </svg>
              </div>
              <h4 className="feature-title">Looks and speaks like you</h4>
              <p className="feature-desc">Brand-aligned tone &amp; behavior, powered by Mio Core</p>
            </div>

            {/* Feature 4 */}
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="20" r="7" fill="#4a1fa8" />
                  <circle cx="24" cy="20" r="11" stroke="#4a1fa8" strokeWidth="3" fill="none" strokeDasharray="5 3" />
                  <circle cx="8" cy="38" r="4" fill="#4a1fa8" />
                  <circle cx="24" cy="42" r="4" fill="#4a1fa8" />
                  <circle cx="40" cy="38" r="4" fill="#4a1fa8" />
                  <line x1="24" y1="31" x2="8" y2="38" stroke="#4a1fa8" strokeWidth="2" />
                  <line x1="24" y1="31" x2="24" y2="38" stroke="#4a1fa8" strokeWidth="2" />
                  <line x1="24" y1="31" x2="40" y2="38" stroke="#4a1fa8" strokeWidth="2" />
                </svg>
              </div>
              <h4 className="feature-title">Integrates smoothly into your workflow</h4>
              <p className="feature-desc">Qualify, convert, and support at scale</p>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════ AGENTS ══════════════════ */}
      <section className="agents-section purple-grid">
        <div className="agents-container">
          <div className="agents-heading">
            <h2>Multi-channel Mio AI Agents tailored for scalable<br />enrollment outcomes</h2>
            <p>Mio AI brings a suite of intelligent agents, each designed to manage a different stage of the student journey autonomously.</p>
          </div>

          <div className="agents-grid">

            {/* Mio AI Guide */}
            <div className="agent-card">
              <div className="agent-icon">
                <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                  <rect width="52" height="52" rx="26" fill="#4a1fa8" />
                  <rect x="10" y="12" width="32" height="24" rx="6" fill="#fff" fillOpacity="0.15" stroke="#fff" strokeWidth="1.5" />
                  <path d="M18 36 L14 44 L23 38" fill="#fff" fillOpacity="0.15" stroke="#fff" strokeWidth="1.2" />
                  <path d="M22 22 L23.2 25.8 L27 26 L24.2 28.5 L25.2 32 L22 30 L18.8 32 L19.8 28.5 L17 26 L20.8 25.8Z" fill="#fff" />
                  <circle cx="30" cy="21" r="2" fill="#fff" />
                  <circle cx="34" cy="26" r="1.5" fill="#fff" />
                </svg>
              </div>
              <h3 className="agent-name">Mio AI Guide</h3>
              <p className="agent-desc">Your always-on student chat support agent to handle inbound student queries with personalized responses powered by your knowledge and context.</p>
              <Link to="/mio-chat" className="agent-link">Learn more &gt;&gt;</Link>
            </div>

            {/* Mio AI Voice */}
            <div className="agent-card agent-card-mid">
              <div className="agent-icon">
                <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                  <rect width="52" height="52" rx="26" fill="#4a1fa8" />
                  <path d="M16 16 C16 14 18 12 20 13 L23 16 C24 17 24 19 23 20 L21 22 C22 25 27 30 30 31 L32 29 C33 28 35 28 36 29 L39 32 C40 34 38 36 36 36 C28 36 16 24 16 16Z" fill="#fff" fillOpacity="0.9" />
                  <path d="M34 14 L35 17 L38 18 L35 19 L34 22 L33 19 L30 18 L33 17Z" fill="#fff" />
                  <circle cx="40" cy="14" r="1.5" fill="#fff" />
                  <circle cx="38" cy="22" r="1" fill="#fff" />
                </svg>
              </div>
              <h3 className="agent-name">Mio AI Voice</h3>
              <p className="agent-desc">Your never-tired outreach engine that reaches out, follows up, and re-engages students, with human-like voice conversations to drive action.</p>
              <a href="#" className="agent-link">Learn more &gt;&gt;</a>
            </div>

            {/* Mio AI Coach */}
            <div className="agent-card">
              <div className="agent-icon">
                <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                  <rect width="52" height="52" rx="26" fill="#4a1fa8" />
                  <circle cx="22" cy="22" r="10" stroke="#fff" strokeWidth="2.5" fill="none" />
                  <circle cx="22" cy="22" r="6" fill="#fff" fillOpacity="0.15" />
                  <line x1="29" y1="29" x2="38" y2="38" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
                  <path d="M22 18 L23 21 L26 21 L23.5 23 L24.5 26 L22 24.5 L19.5 26 L20.5 23 L18 21 L21 21Z" fill="#fff" />
                </svg>
              </div>
              <h3 className="agent-name">Mio AI Coach</h3>
              <p className="agent-desc">Your personal strategist for the sales and counseling team, guiding them with smart lead insights and next-best actions to convert faster.</p>
              <button className="agent-link agent-link-muted">Coming soon &gt;&gt;</button>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════ GETTING STARTED ══════════════════ */}
      <section className="getting-started">
        <div className="gs-container">
          <h2>Getting started is easy</h2>
          <div className="gs-grid">

            {/* Step 1 */}
            <div className="gs-item">
              <div className="gs-icon-wrap gs-icon-purple">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="8" fill="#4a1fa8" />
                  <circle cx="20" cy="20" r="13" stroke="#4a1fa8" strokeWidth="2.2" fill="none" strokeDasharray="5.5 3.5" />
                  <path d="M28 10 Q32 7 34 11 Q32 13 29 12 L20 22 Q21 25 19 27 Q16 29 14 26 Q15 23 18 24 L27 14 Q26 11 28 10Z" fill="#4a1fa8" fillOpacity="0.7" />
                </svg>
              </div>
              <h4 className="gs-title">Setup</h4>
              <p className="gs-desc">AI agents ready to be deployed. You just have to define the tone, role, and appearance that fit your institution.</p>
            </div>

            {/* Step 2 */}
            <div className="gs-item">
              <div className="gs-icon-wrap gs-icon-plain">
                <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                  <circle cx="26" cy="16" r="8" fill="#4a1fa8" />
                  <circle cx="13" cy="29" r="5.5" fill="#4a1fa8" />
                  <circle cx="26" cy="35" r="5.5" fill="#4a1fa8" />
                  <circle cx="39" cy="29" r="5.5" fill="#4a1fa8" />
                  <line x1="26" y1="24" x2="13" y2="29" stroke="#4a1fa8" strokeWidth="2" />
                  <line x1="26" y1="24" x2="26" y2="29" stroke="#4a1fa8" strokeWidth="2" />
                  <line x1="26" y1="24" x2="39" y2="29" stroke="#4a1fa8" strokeWidth="2" />
                  <circle cx="7" cy="41" r="3.5" fill="#4a1fa8" />
                  <circle cx="19" cy="45" r="3.5" fill="#4a1fa8" />
                  <circle cx="33" cy="45" r="3.5" fill="#4a1fa8" />
                  <circle cx="45" cy="41" r="3.5" fill="#4a1fa8" />
                  <line x1="13" y1="34" x2="7" y2="41" stroke="#4a1fa8" strokeWidth="1.5" />
                  <line x1="13" y1="34" x2="19" y2="45" stroke="#4a1fa8" strokeWidth="1.5" />
                  <line x1="26" y1="40" x2="19" y2="45" stroke="#4a1fa8" strokeWidth="1.5" />
                  <line x1="26" y1="40" x2="33" y2="45" stroke="#4a1fa8" strokeWidth="1.5" />
                  <line x1="39" y1="34" x2="33" y2="45" stroke="#4a1fa8" strokeWidth="1.5" />
                  <line x1="39" y1="34" x2="45" y2="41" stroke="#4a1fa8" strokeWidth="1.5" />
                </svg>
              </div>
              <h4 className="gs-title">Train</h4>
              <p className="gs-desc">Tailor the agent to sound &amp; act like you. Upload your Website, FAQs, docs, &amp; anything a student might ask about.</p>
            </div>

            {/* Step 3 */}
            <div className="gs-item">
              <div className="gs-icon-wrap gs-icon-plain">
                <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                  <rect x="4" y="8" width="44" height="36" rx="5" fill="#4a1fa8" />
                  <rect x="4" y="8" width="44" height="11" rx="5" fill="#3a0f98" />
                  <circle cx="12" cy="13.5" r="2" fill="rgba(255,255,255,0.5)" />
                  <circle cx="19" cy="13.5" r="2" fill="rgba(255,255,255,0.5)" />
                  <circle cx="26" cy="13.5" r="2" fill="rgba(255,255,255,0.5)" />
                  <text x="26" y="36" textAnchor="middle" fontFamily="monospace" fontSize="17" fontWeight="900" fill="#fff">&lt;/&gt;</text>
                </svg>
              </div>
              <h4 className="gs-title">Deploy</h4>
              <p className="gs-desc">Go live on your website, portals, and workflows. Track real conversations and update knowledge from one interface.</p>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════ STATS ══════════════════ */}
      <section className="stats-section purple-grid">
        <div className="stats-heading">
          <h2>Intelligent Automation. Seamless Engagement. Scalable Growth.</h2>
          <p>Reduce operational bottlenecks, improving efficiency while decreasing support costs.</p>
        </div>

        <div className="stats-bottom">
          <div className="mascot-bottom-col">
            <StatsMascot />
          </div>

          <div className="stat-card" ref={stat1.elRef}>
            <div className="stat-percent">{stat1.count}%</div>
            <div className="stat-lbl">More efficient operations</div>
            <div className="stat-sub">Reduce bottlenecks, optimize workflows, and lower support costs</div>
          </div>

          <div className="stat-card" ref={stat2.elRef}>
            <div className="stat-percent">{stat2.count}%</div>
            <div className="stat-lbl">Accuracy by AI</div>
            <div className="stat-sub">Depends on the training &amp; context given by you.</div>
          </div>
        </div>
      </section>

      {/* ══════════════════ EXTRA STAT CARDS ══════════════════ */}
      <section className="stat-cards-extra purple-grid">
        <div className="extra-cards-row">
          <div className="extra-stat-card">
            <div className="extra-stat-title">Faster resolution Time</div>
            <div className="extra-stat-desc">Cut wait times and manual intervention with real-time AI-driven query handling.</div>
          </div>
          <div className="extra-stat-card">
            <div className="extra-stat-title">Lesser student drop-offs</div>
            <div className="extra-stat-desc">Keep students engaged and guided throughout the enrollment journey.</div>
          </div>
        </div>
      </section>

      {/* ══════════════════ TESTIMONIALS ══════════════════ */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          <h2>Stories from teams using Mio AI</h2>
          <div className="testimonial-card">
            <span className="quote-open">"</span>
            <span className="quote-close">"</span>
            <div className="testimonial-text">
              <p>As someone who led the deployment of Agentic AI (Mio AI) in our institution, I can say this: AI isn't plug-and-play. It's a serious commitment. But when you invest in it right, it's nothing short of revolutionary.</p>
              <p>Being part of Mio AI's journey from beta to full-scale deployment has been one of the most fulfilling experiences in my professional life. And this is just the beginning.</p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar">
                <svg viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="26" cy="26" r="26" fill="#2a4a7a" />
                  <circle cx="26" cy="20" r="10" fill="#8ec4d8" />
                  <ellipse cx="26" cy="44" rx="16" ry="10" fill="#8ec4d8" />
                </svg>
              </div>
              <div>
                <div className="author-name">Rahul Kumar Vishwakarma</div>
                <div className="author-role">Head – CRM based Outbound &amp; Automated Communications at LPU</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ SECURITY ══════════════════ */}
      <section className="security-section">
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px' }}>
          <h2 className="security-title">Enterprise–grade security and control,<br />The way it should be built for institutions</h2>
          <p className="security-desc">
            Mio AI Guide operates within clear, configurable guardrails. You decide how it should respond, what it can access, and where human teams step in.<br />
            Trained only on approved content and aligned to your policies, it ensures every conversation stays secure, compliant, and on-brand.
          </p>
          <div className="badges-row">
            {/* AICPA SOC */}
            <div className="badge-item">
              <svg viewBox="0 0 80 80" width="80" height="80" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="38" fill="#1a5fa8" stroke="#0d4a8a" strokeWidth="2" />
                <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                <text x="40" y="26" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="800" fill="#fff" letterSpacing="1">AICPA</text>
                <rect x="22" y="30" width="36" height="14" rx="3" fill="rgba(255,255,255,0.15)" />
                <text x="40" y="41" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="11" fontWeight="900" fill="#fff">SOC</text>
                <text x="40" y="54" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="6.5" fontWeight="500" fill="rgba(255,255,255,0.8)">Service Organization</text>
                <text x="40" y="63" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="6" fontWeight="400" fill="rgba(255,255,255,0.65)">aicpa.org</text>
              </svg>
            </div>
            {/* ISO 9001 */}
            <div className="badge-item">
              <svg viewBox="0 0 80 80" width="80" height="80" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="38" fill="#fff" stroke="#1a5fa8" strokeWidth="3" />
                <text x="40" y="30" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="9" fontWeight="700" fill="#1a5fa8" letterSpacing="1">ISO</text>
                <text x="40" y="50" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="14" fontWeight="900" fill="#1a5fa8">9001</text>
                <text x="40" y="64" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="600" fill="#1a5fa8">2015</text>
                <circle cx="40" cy="40" r="36" fill="none" stroke="#1a5fa8" strokeWidth="1" strokeDasharray="4 3" />
              </svg>
            </div>
            {/* GDPR */}
            <div className="badge-item">
              <svg viewBox="0 0 80 80" width="80" height="80" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="38" fill="#1a3a8a" stroke="#0d2a6a" strokeWidth="2" />
                <text x="40" y="46" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="13" fontWeight="900" fill="#fff">GDPR</text>
              </svg>
            </div>
            {/* ISO 27001 */}
            <div className="badge-item">
              <svg viewBox="0 0 80 80" width="80" height="80" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="38" fill="#1a3a8a" stroke="#0d2a6a" strokeWidth="2" />
                <circle cx="40" cy="40" r="30" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                <text x="40" y="24" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fontWeight="700" fill="rgba(255,255,255,0.7)" letterSpacing="1">Information Security</text>
                <text x="40" y="38" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="10" fontWeight="800" fill="#fff">ISO</text>
                <text x="40" y="52" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="11" fontWeight="900" fill="#fff">27001</text>
                <text x="40" y="65" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fontWeight="600" fill="rgba(255,255,255,0.75)">Certified</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ CTA BANNER ══════════════════ */}
      <section className="cta-banner">
        <div className="cta-container">
          <div className="cta-inner">
            <div className="cta-text">
              <h2>Mio is ready to be your digital teammate<br />and drive real change. Are you?</h2>
            </div>
            <div className="cta-action">
              <button className="btn-cta-demo" onClick={() => navigate('/DemoForm')}>Schedule a Demo</button>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ FOOTER ══════════════════ */}
      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-left">
              <div className="footer-logo">
                <span className="footer-logo-icon">✦</span>
                <span className="footer-logo-brand">nopaperforms</span>
              </div>
              <p className="footer-copy">All Rights Reserved © 2025 NoPaperForms Solutions Limited.</p>
            </div>
            <div className="footer-right">
              <div className="footer-biz-label">Our Businesses</div>
              <div className="footer-biz-logos">
                <a href="#" className="biz-logo"><span className="biz-icon" style={{ color: '#e74c3c' }}>✦</span><span className="biz-name" style={{ color: '#fff' }}>meritto</span></a>
                <a href="#" className="biz-logo"><span className="biz-icon" style={{ color: '#27ae60' }}>◎</span><span className="biz-name" style={{ color: '#fff' }}>collexo</span></a>
                <a href="#" className="biz-logo"><span className="biz-icon" style={{ color: '#3a9bd5' }}>⊡</span><span className="biz-name" style={{ color: '#fff' }}>uniapply</span></a>
                <a href="#" className="biz-logo"><span className="biz-icon" style={{ color: '#7c3aed' }}>✦</span><span className="biz-name" style={{ color: '#a78bfa' }}>Mio AI</span></a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <a href="#" className="footer-link">Blog</a>
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms and Conditions</a>
            <a href="#" className="footer-link">Security &amp; Compliance</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
