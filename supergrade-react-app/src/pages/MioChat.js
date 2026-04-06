import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import './MioChat.css'

/* ─────────────────────────────────────────
   HELPERS
───────────────────────────────────────── */

/** Sparkle / star SVG icon */
function Sp({ s = 14, c = '#7c3aed', outline = false, style = {} }) {
  const h = s / 2
  const d = `M${h} 0 L${h * 1.28} ${h * .78} L${s} ${h} L${h * 1.28} ${h * 1.22} L${h} ${s} L${h * .72} ${h * 1.22} L0 ${h} L${h * .72} ${h * .78}Z`
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none" style={style}>
      {outline
        ? <path d={d} stroke={c} strokeWidth="1.4" fill="none" />
        : <path d={d} fill={c} />}
    </svg>
  )
}

/** Scroll-reveal hook */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('mc-visible'); obs.unobserve(el) } },
      { threshold: .1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

/* ─────────────────────────────────────────
   1. NAVBAR
───────────────────────────────────────── */
function McNavbar() {
  const navigate = useNavigate()
  return (
    <nav className="mc-navbar">
      <div className="mc-container mc-navbar-inner">
        <a href="#" className="mc-navbar-logo">
          <div className="mc-navbar-logo-icon">
            <Sp s={16} c="#fff" />
          </div>
          <span className="mc-navbar-logo-text">Mio AI</span>
        </a>
        <div className="mc-navbar-actions">
          <button className="mc-nav-back" onClick={() => navigate(-1)}>← Back</button>
          <a href="#" className="mc-nav-pill mc-nav-pill-filled">Mio AI Chatbot</a>
          <a href="#" className="mc-nav-pill mc-nav-pill-outline">Mio AI Voice</a>
        </div>
      </div>
    </nav>
  )
}

/* ─────────────────────────────────────────
   2. HERO
───────────────────────────────────────── */
function McHero() {
  const [url, setUrl] = useState('')
  const decos = [
    { top: '12%', left: '5%',  s: 28, c: '#a78bfa', outline: true,  delay: '0s' },
    { top: '60%', left: '4%',  s: 20, c: '#f472b6', outline: false, delay: '.6s' },
    { top: '72%', left: '8%',  s: 14, c: '#e879f9', outline: false, delay: '1.1s' },
    { top: '14%', right: '6%', s: 30, c: '#93c5fd', outline: true,  delay: '.3s' },
    { top: '58%', right: '4%', s: 18, c: '  #818cf8', outline: false, delay: '.9s' },
  ]

  return (
    <section className="mc-hero">
      {decos.map((d, i) => (
        <div key={i} className="mc-hero-deco" style={{ top: d.top, left: d.left, right: d.right, animation: `mc-sparkle 3s ${d.delay} ease-in-out infinite` }}>
          <Sp s={d.s} c={d.c} outline={d.outline} />
        </div>
      ))}

      <div className="mc-container mc-hero-inner">
        <h1 className="mc-hero-title">
          Turn your institution's website into an{' '}
          <span className="mc-gt">AI chatbot</span>{' '}
          in less than 60 seconds
        </h1>

        {/* URL bar */}
        <div className="mc-url-bar">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ marginRight: 10, flexShrink: 0 }}>
            <circle cx="7" cy="7" r="6" stroke="#9ca3af" strokeWidth="1.2" />
            <path d="M1.5 7h11M7 1.5C5.5 3 4.5 5 4.5 7s1 4 2.5 5.5M7 1.5C8.5 3 9.5 5 9.5 7s-1 4-2.5 5.5" stroke="#9ca3af" strokeWidth="1" />
          </svg>
          <input
            placeholder="Enter your website URL e.g. university.edu"
            value={url}
            onChange={e => setUrl(e.target.value)}
          />
          <button className="mc-btn-p" style={{ borderRadius: 50, padding: '11px 22px', fontSize: 13 }}>
            Build for Free ✦
          </button>
        </div>

        {/* Dashboard mockup */}
        <div className="mc-dashboard-wrap">
          <div className="mc-bshell">
            <div className="mc-bbar">
              <div className="mc-bdot" style={{ background: '#ff5f57' }} />
              <div className="mc-bdot" style={{ background: '#febc2e' }} />
              <div className="mc-bdot" style={{ background: '#28c840' }} />
              <div style={{ flex: 1, background: 'rgba(255,255,255,.7)', borderRadius: 6, padding: '4px 12px', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Sp s={11} c="#7c3aed" />
                <span style={{ fontSize: 11, color: '#6d28d9', fontWeight: 600 }}>mio.ai / dashboard</span>
              </div>
            </div>

            <div style={{ display: 'flex', height: 300, overflow: 'hidden' }}>
              {/* Sidebar */}
              <div className="mc-sidebar">
                <div className="mc-sidebar-logo"><Sp s={11} c="#c4b5fd" /> Mio AI</div>
                {[{ l: 'Agent Builder', a: false }, { l: 'AI Brain', a: true }, { l: 'Improve Agent', a: false }, { l: 'Activity Logs', a: false }].map((it, i) => (
                  <div key={i} className="mc-sidebar-item" style={{
                    color: it.a ? '#c4b5fd' : '#a5b4fc',
                    background: it.a ? 'rgba(124,58,237,.3)' : 'transparent',
                    borderLeft: it.a ? '2px solid #7c3aed' : '2px solid transparent'
                  }}>{it.l}</div>
                ))}
              </div>

              {/* Table */}
              <div style={{ flex: 1, padding: 14, background: '#fff', overflowY: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ fontSize: 12, fontWeight: 800 }}>🧠 AI Brain</span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {['Link', 'Document', 'Q&A'].map((t, i) => (
                      <button key={i} style={{ padding: '3px 10px', fontSize: 9, fontWeight: 600, border: '1px solid #e5d8ff', borderRadius: 6, cursor: 'pointer', fontFamily: 'Manrope,sans-serif', background: i === 1 ? '#ede9fe' : '#fff', color: i === 1 ? '#6d28d9' : '#6b7280', borderColor: i === 1 ? '#c4b5fd' : '#e5d8ff' }}>{t}</button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', padding: '5px 8px', background: '#f8f5ff', borderRadius: 6, fontSize: 9, fontWeight: 700, color: '#9ca3af', marginBottom: 4 }}>
                  <span style={{ flex: 2 }}>Source URL</span><span style={{ flex: 1, textAlign: 'center' }}>Characters</span><span style={{ flex: 1, textAlign: 'center' }}>Status</span>
                </div>
                {[{ u: 'demo.university.edu/admissions', c: '12,450' }, { u: 'demo.university.edu/courses', c: '9,820' }, { u: 'demo.university.edu/about', c: '6,300' }, { u: 'demo.university.edu/fees', c: '4,150' }, { u: 'demo.university.edu/contact', c: '2,890' }].map((r, i) => (
                  <div key={i} style={{ display: 'flex', padding: '6px 8px', borderRadius: 6, alignItems: 'center', background: i % 2 === 0 ? '#faf8ff' : '#fff' }}>
                    <span style={{ flex: 2, color: '#6d28d9', fontSize: 10, fontWeight: 600 }}>{r.u}</span>
                    <span style={{ flex: 1, textAlign: 'center', fontSize: 10, color: '#6b7280' }}>{r.c}</span>
                    <span style={{ flex: 1, textAlign: 'center' }}><span style={{ background: '#dcfce7', color: '#16a34a', padding: '2px 8px', borderRadius: 12, fontSize: 9, fontWeight: 700 }}>✓ Completed</span></span>
                  </div>
                ))}
              </div>

              {/* Chat panel */}
              <div style={{ width: 210, borderLeft: '1px solid #f0ebff', display: 'flex', flexDirection: 'column' }}>
                <div style={{ background: 'linear-gradient(135deg,#7c3aed,#5b21b6)', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 7, color: '#fff' }}>
                  <Sp s={10} c="#fff" /><span style={{ fontSize: 11, fontWeight: 700 }}>Rahul Kumar</span>
                </div>
                <div style={{ padding: 10, flex: 1, display: 'flex', flexDirection: 'column', gap: 8, background: '#faf8ff', overflowY: 'auto' }}>
                  <div className="mc-buser" style={{ fontSize: 11 }}>Hello! 👋</div>
                  <div className="mc-bai" style={{ fontSize: 11 }}>नमस्ते! मैं Mio AI हूँ। आपकी कैसे सहायता करूँ?</div>
                  <div className="mc-buser" style={{ fontSize: 10 }}>Admission requirements?</div>
                  <div className="mc-bai" style={{ fontSize: 10 }}>✓ 10+2 with 60% ✓ Entrance exam ✓ Documents ready</div>
                </div>
                <div style={{ padding: 8, borderTop: '1px solid #f0ebff', background: '#fff' }}>
                  <input style={{ width: '100%', padding: '6px 10px', borderRadius: 20, border: '1px solid #e5d8ff', fontSize: 10, fontFamily: 'Manrope,sans-serif', outline: 'none' }} placeholder="Ask me anything…" readOnly />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   3. MEET SECTION
───────────────────────────────────────── */
function McMeetSection() {
  const ref = useReveal()
  return (
    <section className="mc-meet">
      <div className="mc-container">
        <div className="mc-reveal mc-meet-header" ref={ref}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 14 }}>
            <Sp s={22} c="#7c3aed" outline style={{ animation: 'mc-sparkle 3s ease-in-out infinite' }} />
            <Sp s={14} c="#f472b6" />
            <Sp s={18} c="#818cf8" outline style={{ animation: 'mc-sparkle 3.5s ease-in-out infinite' }} />
          </div>
          <h2 className="mc-st" style={{ marginBottom: 18 }}>Now, Meet <span className="mc-gt">Mio AI</span> Guide</h2>
          <a href="#" className="mc-btn-p" style={{ marginBottom: 44 }}>Schedule a Demo ›</a>
        </div>

        <div className="mc-meet-cards">
          {[
            { icon: '📣', title: 'Engages website visitors, lowering marketing cost', desc: 'Deliver the experience students expect. Mio AI engages every visitor the moment they land on your website — answering queries, sharing program details, and guiding them through your offerings 24×7.' },
            { icon: '🎯', title: 'Nudges applicants down the funnel, reduces friction', desc: 'Student queries can be small, complex, or simply never-ending. Mio AI proactively nudges applicants at every step of the funnel — from awareness to application.' },
          ].map((c, i) => (
            <div key={i} className="mc-fc">
              <div style={{ fontSize: 28, marginBottom: 14 }}>{c.icon}</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0f0f1a', marginBottom: 12 }}>{c.title}</h3>
              <p style={{ fontSize: 14, color: '#4a4a6a', lineHeight: 1.72, fontWeight: 500 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   4. MARKETPLACE MOCKUP
───────────────────────────────────────── */
function McMarketplace() {
  const ref = useReveal()
  const [toggles, setToggles] = useState([true, false])
  return (
    <section className="mc-marketplace">
      <div className="mc-container mc-reveal" ref={ref}>
        <div className="mc-bshell" style={{ maxWidth: 820, margin: '0 auto' }}>
          <div className="mc-bbar">
            <div className="mc-bdot" style={{ background: '#ff5f57' }} /><div className="mc-bdot" style={{ background: '#febc2e' }} /><div className="mc-bdot" style={{ background: '#28c840' }} />
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#7c3aed', display: 'flex', alignItems: 'center', gap: 4 }}><Sp s={12} c="#7c3aed" /> Mio AI</span>
              <span style={{ fontSize: 13, color: '#6b7280', cursor: 'pointer' }}>☰</span>
              <span style={{ fontSize: 10, fontWeight: 600, color: '#374151', background: '#f8f5ff', border: '1px solid #e5d8ff', padding: '3px 10px', borderRadius: 5 }}>ABC University ▾</span>
            </div>
          </div>

          <div style={{ display: 'flex', minHeight: 260 }}>
            <div style={{ width: 140, background: '#1e1b4b', padding: '14px 10px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              {[{ l: 'Agent Builder', a: true }, { l: 'AI Brain', a: false }, { l: 'Improve Agent', a: false }, { l: 'Activity Logs', a: false }].map((it, i) => (
                <div key={i} style={{ padding: '7px 10px', fontSize: 11, fontWeight: 600, borderRadius: 7, cursor: 'pointer', color: it.a ? '#c4b5fd' : '#a5b4fc', background: it.a ? 'rgba(124,58,237,.25)' : 'transparent', borderLeft: it.a ? '2px solid #7c3aed' : '2px solid transparent' }}>{it.l}</div>
              ))}
            </div>

            <div style={{ flex: 1, padding: 20 }}>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#0f0f1a' }}>Agent Marketplace</div>
                <div style={{ fontSize: 11, color: '#9ca3af', fontWeight: 500 }}>Manage your AI Agents</div>
              </div>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                {[{ t: 'University AI Agent', d: 'Your 24/7 AI assistant for student queries', active: toggles[0], i: 0 }, { t: 'AI Assistant', d: 'Your application support & guidance companion', active: toggles[1], i: 1 }].map(ag => (
                  <div key={ag.i} className="mc-agent-card" style={{ background: ag.active ? '#f8f5ff' : '#fff', borderColor: ag.active ? '#c4b5fd' : '#e5d8ff' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 800, color: '#0f0f1a', marginBottom: 4 }}>{ag.t}</div>
                        <div style={{ fontSize: 10, color: '#6b7280', lineHeight: 1.5 }}>{ag.d}</div>
                      </div>
                      <div className="mc-toggle" style={{ background: ag.active ? '#6d28d9' : '#d1d5db' }}
                        onClick={() => setToggles(prev => prev.map((v, i) => i === ag.i ? !v : v))}>
                        <div className="mc-toggle-thumb" style={{ marginLeft: ag.active ? 'auto' : 2 }} />
                      </div>
                    </div>
                    {ag.active && <button style={{ marginTop: 12, padding: '5px 14px', border: '1px solid #c4b5fd', borderRadius: 7, background: '#fff', color: '#7c3aed', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: 'Manrope,sans-serif' }}>✏ Edit</button>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   5. REALITIES
───────────────────────────────────────── */
function McRealities() {
  const ref = useReveal()
  return (
    <section className="mc-realities">
      <div className="mc-container">
        <div className="mc-reveal" ref={ref} style={{ textAlign: 'center', marginBottom: 44 }}>
          <h2 className="mc-st" style={{ marginBottom: 10 }}>Built for the realities of <span className="mc-gt">enrollment</span></h2>
          <p className="mc-ss" style={{ maxWidth: 560, margin: '0 auto' }}>Ready to plug into your systems, reflect your brand, and scale support from day one</p>
        </div>

        <div className="mc-realities-grid3">
          {/* 24x7 */}
          <div className="mc-fc">
            <h4 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>24×7 Available</h4>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(109,40,217,.08)', border: '1px dashed #c4b5fd', borderRadius: 8, padding: '6px 14px', fontSize: 11, fontWeight: 700, color: '#7c3aed', marginBottom: 14 }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="#7c3aed" strokeWidth="1.3" strokeDasharray="3 2" /><path d="M8 4v4l2.5 2.5" stroke="#7c3aed" strokeWidth="1.3" strokeLinecap="round" /></svg>
              Always On
            </div>
            <div className="mc-bai" style={{ fontSize: 12 }}>Hi, How may I help you? 👋</div>
          </div>

          {/* Multilingual */}
          <div className="mc-fc">
            <h4 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>Multi-lingual Support</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="mc-buser" style={{ fontSize: 12 }}>मुझे MBA के बारे में जानकारी चाहिए 🇮🇳</div>
              <div className="mc-bai" style={{ fontSize: 12 }}>¡Claro! Aquí están los detalles 🇪🇸</div>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
              <Sp s={10} c="#f472b6" style={{ animation: 'mc-sparkle 2.5s ease-in-out infinite' }} />
              <Sp s={8} c="#818cf8" style={{ animation: 'mc-sparkle 3s ease-in-out infinite' }} />
            </div>
          </div>

          {/* Humans in loop card */}
          <div className="mc-fc">
            <h4 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>Keeps humans in the loop</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
              <div style={{ width: 42, height: 42, background: '#f8f5ff', borderRadius: 10, border: '1px solid #e5d8ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>📝</div>
              <svg width="36" height="2"><line x1="0" y1="1" x2="36" y2="1" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="4 3" /></svg>
              <div style={{ display: 'flex', gap: 8 }}>
                {['👩', '👨'].map((a, i) => <div key={i} style={{ width: 34, height: 34, borderRadius: 50, background: 'linear-gradient(135deg,#ede9fe,#ddd6fe)', border: '2px solid #c4b5fd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{a}</div>)}
              </div>
            </div>
          </div>
        </div>

        <div className="mc-realities-grid2">
          {/* Deploy */}
          <div className="mc-fc">
            <h4 style={{ fontSize: 15, fontWeight: 800, marginBottom: 14 }}>Easy and fast deployment</h4>
            <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5d8ff', padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Train', 'Customize', 'Deploy'].map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 50, border: '1.5px solid #86efac', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: '#16a34a', fontSize: 12 }}>✓</span></div>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{s}</span>
                  <span style={{ marginLeft: 'auto', background: '#dcfce7', color: '#16a34a', fontSize: 9, fontWeight: 700, padding: '2px 8px', borderRadius: 10 }}>Done</span>
                </div>
              ))}
            </div>
          </div>

          {/* CRM */}
          <div className="mc-fc">
            <h4 style={{ fontSize: 15, fontWeight: 800, marginBottom: 14 }}>Integrated with Meritto CRM</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              {['🧑‍🎓', '✦', '🗃️'].map((icon, i) => (
                <React.Fragment key={i}>
                  <div style={{ width: 44, height: 44, borderRadius: 50, background: 'linear-gradient(135deg,#ede9fe,#ddd6fe)', border: '2px solid #c4b5fd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: i === 1 ? 22 : 20 }}>
                    {i === 1 ? <Sp s={22} c="#7c3aed" /> : icon}
                  </div>
                  {i < 2 && <svg width="40" height="2"><line x1="0" y1="1" x2="40" y2="1" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="5 3" /></svg>}
                </React.Fragment>
              ))}
              <div style={{ width: 60, height: 44, borderRadius: 10, background: 'linear-gradient(135deg,#ede9fe,#ddd6fe)', border: '1.5px solid #c4b5fd', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: '#6d28d9' }}>CRM</div>
                <div style={{ fontSize: 8, color: '#9ca3af' }}>Meritto</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   6. LEADS
───────────────────────────────────────── */
function McLeads() {
  const ref = useReveal()
  return (
    <section className="mc-leads">
      <div className="mc-container">
        <div className="mc-leads-inner">
          <div className="mc-reveal mc-leads-text" ref={ref}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <Sp s={20} c="#7c3aed" style={{ animation: 'mc-sparkle 3s ease-in-out infinite' }} />
              <Sp s={12} c="#f472b6" />
              <Sp s={16} c="#818cf8" outline style={{ animation: 'mc-sparkle 3.5s ease-in-out infinite' }} />
            </div>
            <h2 className="mc-st" style={{ marginBottom: 14 }}>Capture, qualify, and sync leads to <span className="mc-gt">build a pipeline</span> ready to convert</h2>
            <p className="mc-ss" style={{ marginBottom: 16 }}>Every visitor becomes a potential student. Mio AI collects lead data, qualifies intent, and pushes verified leads directly into your CRM.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: '#374151' }}>
              <span style={{ color: '#7c3aed', fontSize: 10 }}>◆</span> Automatic lead qualification and CRM sync in real-time
            </div>
          </div>

          <div className="mc-leads-widget">
            {/* Chat */}
            <div className="mc-chat-widget" style={{ width: 260 }}>
              <div className="mc-chat-header">
                <Sp s={12} c="#fff" /><span style={{ fontSize: 12, fontWeight: 800 }}>Mio AI</span>
                <span style={{ marginLeft: 'auto', fontSize: 10 }}>● Online</span>
              </div>
              <div className="mc-chat-body">
                {[{ ai: true, m: 'Please enter your email.' }, { ai: false, m: 'claire@gmail.com' }, { ai: true, m: 'Enter OTP sent to your email.' }, { ai: false, m: '• • • • • •' }, { ai: true, m: "What's your course of interest?" }, { ai: false, m: 'MBA' }, { ai: true, m: 'Hi Claire! How can I help? 😊' }].map((msg, i) => (
                  <div key={i} className={msg.ai ? 'mc-bai' : 'mc-buser'} style={{ fontSize: 11 }}>{msg.m}</div>
                ))}
              </div>
              <div className="mc-chat-footer">
                <span style={{ fontSize: 10, color: '#9ca3af' }}>Ask me Anything</span>
                <span style={{ fontSize: 8, color: '#c4b5fd', marginLeft: 'auto' }}>Powered by Meritto</span>
              </div>
            </div>

            {/* Lead card */}
            <div className="mc-lead-card" style={{ width: 240 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: 50, background: 'linear-gradient(135deg,#ede9fe,#ddd6fe)', border: '2px solid #c4b5fd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>👩</div>
                <div><div style={{ fontSize: 13, fontWeight: 800 }}>Claire</div><div style={{ fontSize: 10, color: '#9ca3af' }}>New Lead</div></div>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4, background: '#ede9fe', color: '#7c3aed', padding: '4px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700 }}><Sp s={10} c="#7c3aed" /> Qualified</div>
              </div>
              <div style={{ background: 'linear-gradient(135deg,#7c3aed,#5b21b6)', color: '#fff', borderRadius: 8, fontSize: 11, fontWeight: 700, padding: '6px 14px', display: 'inline-block', marginBottom: 8 }}>Follow Up</div>
              <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 4 }}>✉ c****@gmail.com</div>
              <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 8 }}>📞 +1 *** *****</div>
              <div style={{ display: 'flex', gap: 6 }}>{['New York', 'MBA'].map((t, i) => <span key={i} style={{ background: '#ede9fe', color: '#6d28d9', padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700 }}>{t}</span>)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   7. HUMANS IN THE LOOP
───────────────────────────────────────── */
function McHumans() {
  const ref = useReveal()
  return (
    <section className="mc-humans">
      <div className="mc-container">
        <div className="mc-humans-inner">
          {/* Chat widget */}
          <div style={{ flex: '1 1 280px', display: 'flex', justifyContent: 'center' }}>
            <div className="mc-chat-widget" style={{ width: 300 }}>
              <div className="mc-chat-header">
                <Sp s={12} c="#fff" /><span style={{ fontSize: 12, fontWeight: 800 }}>Mio AI</span>
                <span style={{ marginLeft: 'auto', fontSize: 10 }}>● Online</span>
              </div>
              <div style={{ padding: '14px 12px', background: '#faf8ff', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="mc-buser" style={{ fontSize: 12 }}>Hi, is the Global Merit Scholarship open to international students?</div>
                <div className="mc-bai" style={{ fontSize: 12 }}>Yes, it is! You can find eligibility details and deadline on our scholarships page.</div>
                <div className="mc-buser" style={{ fontSize: 12 }}>Got it, but I have a specific case. Can I talk to someone from admissions?</div>
                <div className="mc-bai" style={{ fontSize: 12 }}>Sure, connecting you with a counselor now. 🔗</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
                  <div style={{ flex: 1, height: 1, borderTop: '1px dashed #c4b5fd' }} />
                  <span style={{ fontSize: 9, color: '#9ca3af', fontWeight: 700, whiteSpace: 'nowrap' }}>Counselor Joined</span>
                  <div style={{ flex: 1, height: 1, borderTop: '1px dashed #c4b5fd' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#f8f5ff', borderRadius: 10, padding: '8px 10px' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 50, background: 'linear-gradient(135deg,#ede9fe,#ddd6fe)', border: '2px solid #c4b5fd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>👩‍💼</div>
                  <div><div style={{ fontSize: 11, fontWeight: 800 }}>Counselor Priya</div><div style={{ fontSize: 9, color: '#9ca3af' }}>18/10/2025, 3:42 pm</div></div>
                </div>
              </div>
              <div className="mc-chat-footer">
                <span style={{ fontSize: 10, color: '#9ca3af' }}>Ask me Anything</span>
                <span style={{ fontSize: 8, color: '#c4b5fd', marginLeft: 'auto' }}>Powered by Meritto</span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="mc-reveal" ref={ref} style={{ flex: '1 1 300px' }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <Sp s={20} c="#7c3aed" style={{ animation: 'mc-sparkle 3s ease-in-out infinite' }} />
              <Sp s={12} c="#f472b6" />
              <Sp s={16} c="#818cf8" outline style={{ animation: 'mc-sparkle 3.5s ease-in-out infinite' }} />
            </div>
            <h2 className="mc-st" style={{ marginBottom: 14 }}>Keeps <span className="mc-gt">humans in the loop</span> for accuracy and experience</h2>
            <p className="mc-ss" style={{ marginBottom: 16 }}>When a student needs a real human, Mio AI seamlessly transfers the conversation to your counselors — with full context, no friction.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: '#374151' }}>
              <span style={{ color: '#7c3aed', fontSize: 10 }}>◆</span> Live handoff with full conversation context preserved
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   8. INSIGHTS DASHBOARD
───────────────────────────────────────── */
function McInsights() {
  const ref = useReveal()
  const pts = [15, 22, 18, 35, 28, 42, 38, 55, 48, 62, 58, 70].map((y, i, a) => `${(i / (a.length - 1)) * 180},${60 - (y / 75) * 60}`).join(' ')
  const bars = [{ l: 'EN', v: 85, c: '#3b82f6' }, { l: 'ES', v: 60, c: '#ef4444' }, { l: 'FR', v: 45, c: '#f59e0b' }, { l: 'HI', v: 70, c: '#10b981' }, { l: 'RU', v: 30, c: '#8b5cf6' }]

  return (
    <section className="mc-insights">
      <div className="mc-container">
        <div className="mc-insights-inner">
          <div className="mc-reveal" ref={ref} style={{ flex: '1 1 280px' }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <Sp s={20} c="#7c3aed" style={{ animation: 'mc-sparkle 3s ease-in-out infinite' }} />
              <Sp s={12} c="#f472b6" />
              <Sp s={16} c="#818cf8" outline />
            </div>
            <h2 className="mc-st" style={{ marginBottom: 14 }}><span className="mc-gt">Real-time insights</span> for visibility into conversations and coverage</h2>
            <p className="mc-ss" style={{ marginBottom: 16 }}>Monitor every conversation, track engagement metrics, and optimise your AI agent's performance with live analytics.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: '#374151' }}>
              <span style={{ color: '#7c3aed', fontSize: 10 }}>◆</span> Live conversation analytics across all channels
            </div>
          </div>

          {/* Dashboard panel */}
          <div style={{ flex: '1 1 320px' }}>
            <div className="mc-dashboard-panel">
              <div className="mc-dashboard-topbar">
                <div style={{ display: 'flex', gap: 6 }}>{['#ff5f57', '#febc2e', '#28c840'].map((c, i) => <div key={i} style={{ width: 10, height: 10, borderRadius: 50, background: c }} />)}</div>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#374151', flex: 1, textAlign: 'center' }}>Mio AI Dashboard</span>
                <span style={{ fontSize: 9, color: '#9ca3af', background: '#fff', border: '1px solid #e5e7eb', padding: '2px 8px', borderRadius: 5 }}>📅 Date Range</span>
              </div>

              <div style={{ display: 'flex', borderBottom: '1px solid #f0ebff' }}>
                {[{ l: 'Total Conversation', v: '7,27,637' }, { l: 'Unique Student', v: '230' }, { l: 'Avg. chat', v: '1,293' }].map((s, i) => (
                  <div key={i} style={{ flex: 1, padding: '12px 10px', textAlign: 'center', borderRight: i < 2 ? '1px solid #f0ebff' : 'none' }}>
                    <div style={{ fontSize: 18, fontWeight: 900, color: '#0f0f1a' }}>{s.v}</div>
                    <div style={{ fontSize: 8, color: '#9ca3af', marginTop: 2 }}>{s.l}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', padding: '10px 12px', gap: 10, borderBottom: '1px solid #f0ebff' }}>
                {[{ icon: '🤖', l: 'AI Chat', v: '5,33,121' }, { icon: '🎙️', l: 'Voice', v: '2,83,723' }].map((s, i) => (
                  <div key={i} style={{ flex: 1, background: '#f8f5ff', borderRadius: 10, padding: '8px 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 14 }}>{s.icon}</span>
                    <span style={{ fontSize: 9, color: '#9ca3af' }}>{s.l}</span>
                    <span style={{ fontSize: 12, fontWeight: 800, marginLeft: 'auto' }}>{s.v}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 10, padding: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: '#374151', marginBottom: 6 }}>Conversation vs Time</div>
                  <svg width="100%" height="60" viewBox="0 0 180 60">
                    <polyline points={pts} fill="none" stroke="#0d9488" strokeWidth="2" strokeLinejoin="round" />
                    <polyline points={`0,60 ${pts} 180,60`} fill="rgba(13,148,136,.1)" stroke="none" />
                  </svg>
                  <div style={{ fontSize: 7, color: '#d1d5db', marginTop: 2 }}>Jan&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Dec</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: '#374151', marginBottom: 6 }}>Top 5 Languages</div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 54 }}>
                    {bars.map((b, i) => (
                      <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                        <div style={{ width: '100%', background: b.c, borderRadius: '3px 3px 0 0', height: `${b.v * .54}%`, minHeight: 4 }} />
                        <span style={{ fontSize: 8, color: '#9ca3af', marginTop: 3 }}>{b.l}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   9. STATS COMPARE + CAT
───────────────────────────────────────── */
function McStatsCompare() {
  const ref = useReveal()
  return (
    <section className="mc-stats">
      <div className="mc-container">
        <div className="mc-reveal mc-stats-inner" ref={ref}>
          {/* Left */}
          <div className="mc-stats-card-left">
            <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 20 }}>What institutions are up against</h4>
            {[{ p: '67%', t: 'of institutions struggle to respond to student queries within 24 hours' }, { p: '40%', t: 'of students miss critical deadlines due to lack of timely guidance' }].map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'flex-start' }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: '#7c3aed', lineHeight: 1, flexShrink: 0 }}>{s.p}</div>
                <p style={{ fontSize: 12, color: '#4a4a6a', lineHeight: 1.6, fontWeight: 500 }}>{s.t}</p>
              </div>
            ))}
          </div>

          {/* Cat mascot */}
          <div className="mc-cat-wrap">
            <svg viewBox="0 0 200 260" width="170" height="220" xmlns="http://www.w3.org/2000/svg" fill="none">
              <ellipse cx="100" cy="180" rx="55" ry="65" fill="#1e3a5f" />
              <ellipse cx="100" cy="165" rx="45" ry="52" fill="#2a4a7f" />
              <rect x="76" y="155" width="48" height="36" rx="8" fill="#1a3060" />
              <rect x="82" y="161" width="36" height="10" rx="3" fill="#0a1840" />
              <circle cx="100" cy="182" r="7" fill="#3b82f6" fillOpacity="0.3" stroke="#60a5fa" strokeWidth="1.2" />
              <path d="M150 220 Q180 200 170 240 Q160 260 145 245" stroke="#2a4a7f" strokeWidth="10" strokeLinecap="round" fill="none" />
              <rect x="62" y="200" width="76" height="44" rx="6" fill="#1a2540" />
              <rect x="72" y="209" width="56" height="24" rx="2" fill="#1a3570" />
              <path d="M80 221 L92 217 L100 222 L110 215 L120 221" stroke="#60a5fa" strokeWidth="1.3" strokeLinejoin="round" fill="none" />
              <rect x="55" y="243" width="90" height="6" rx="2" fill="#1a2540" />
              <ellipse cx="100" cy="88" rx="42" ry="40" fill="#4a7acc" />
              <ellipse cx="100" cy="95" rx="30" ry="28" fill="#5a8add" />
              <path d="M66 65 L56 36 L84 60 Z" fill="#3a6aaa" />
              <path d="M134 65 L144 36 L116 60 Z" fill="#3a6aaa" />
              <ellipse cx="88" cy="88" rx="10" ry="11" fill="#fff" />
              <ellipse cx="112" cy="88" rx="10" ry="11" fill="#fff" />
              <ellipse cx="88" cy="90" rx="6.5" ry="7.5" fill="#1a5acc" />
              <ellipse cx="112" cy="90" rx="6.5" ry="7.5" fill="#1a5acc" />
              <ellipse cx="88" cy="90" rx="3.5" ry="4" fill="#0a1a40" />
              <ellipse cx="112" cy="90" rx="3.5" ry="4" fill="#0a1a40" />
              <circle cx="90" cy="87" r="2.5" fill="#fff" />
              <circle cx="114" cy="87" r="2.5" fill="#fff" />
              <ellipse cx="100" cy="100" rx="4" ry="3" fill="#2a5aaa" />
              <path d="M92 107 Q100 113 108 107" stroke="#2a5aaa" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              <line x1="60" y1="100" x2="88" y2="103" stroke="rgba(180,210,255,.55)" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="112" y1="103" x2="140" y2="100" stroke="rgba(180,210,255,.55)" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Right */}
          <div className="mc-stats-card-right">
            <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 20 }}>How AI agents impact</h4>
            {[{ p: '60%', t: 'reduction in average query response time with Mio AI agents' }, { p: '25%', t: 'increase in student satisfaction and engagement scores' }].map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'flex-start' }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: '#059669', lineHeight: 1, flexShrink: 0 }}>{s.p}</div>
                <p style={{ fontSize: 12, color: '#4a4a6a', lineHeight: 1.6, fontWeight: 500 }}>{s.t}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   10. GETTING STARTED
───────────────────────────────────────── */
function McGettingStarted() {
  const ref = useReveal()
  const steps = [
    {
      n: '01', title: 'Setup', desc: 'Configure your AI agent name, personality, and response settings.',
      preview: (
        <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e5d8ff', padding: 12, width: '100%', maxWidth: 200 }}>
          <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
            {['Configure', 'Appearance', 'Chat'].map((t, i) => <span key={i} style={{ fontSize: 8, fontWeight: 600, padding: '3px 7px', borderRadius: 5, background: i === 0 ? '#ede9fe' : 'transparent', color: i === 0 ? '#7c3aed' : '#9ca3af' }}>{t}</span>)}
          </div>
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 7.5, color: '#9ca3af', marginBottom: 3 }}>Agent Name</div>
            <div style={{ background: '#f8f5ff', border: '1px solid #e5d8ff', borderRadius: 5, padding: '5px 8px', fontSize: 10 }}>Mio AI Guide</div>
          </div>
          <span style={{ background: '#ede9fe', color: '#7c3aed', fontSize: 8, fontWeight: 700, padding: '3px 10px', borderRadius: 20 }}>🏫 Student Admission Portal</span>
        </div>
      )
    },
    {
      n: '02', title: 'Train', desc: 'Feed URLs, documents, and Q&As to train your AI with institution-specific knowledge.',
      preview: (
        <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e5d8ff', padding: 12, width: '100%', maxWidth: 200 }}>
          <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
            {['Link', 'Document', 'Q&A'].map((t, i) => <span key={i} style={{ fontSize: 8, fontWeight: 600, padding: '3px 7px', borderRadius: 5, background: i === 0 ? '#ede9fe' : 'transparent', color: i === 0 ? '#7c3aed' : '#9ca3af' }}>{t}</span>)}
          </div>
          {['xyz.edu/admissions', 'xyz.edu/courses', 'xyz.edu/about'].map((u, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 0', borderBottom: '1px solid #f0ebff' }}>
              <span style={{ fontSize: 9, color: '#6d28d9', flex: 1 }}>{u}</span>
              <span style={{ color: '#16a34a', fontSize: 10 }}>✓</span>
            </div>
          ))}
        </div>
      )
    },
    {
      n: '03', title: 'Deploy', desc: 'Review unhelpful responses, improve accuracy, then deploy live on your website.',
      preview: (
        <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e5d8ff', padding: 12, width: '100%', maxWidth: 200 }}>
          <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
            {['Unhelpful', 'Helpful'].map((t, i) => <span key={i} style={{ fontSize: 8, fontWeight: 600, padding: '3px 7px', borderRadius: 5, background: i === 0 ? '#ede9fe' : 'transparent', color: i === 0 ? '#7c3aed' : '#9ca3af' }}>{t}</span>)}
          </div>
          {['What are the MBA fees?', 'Is there hostel facility?', 'When does admission close?'].map((q, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 0', borderBottom: '1px solid #f0ebff' }}>
              <span style={{ fontSize: 9, color: '#374151', flex: 1 }}>{q}</span>
              <span style={{ background: '#fef2f2', color: '#dc2626', fontSize: 7.5, fontWeight: 700, padding: '2px 6px', borderRadius: 8 }}>Pending</span>
            </div>
          ))}
        </div>
      )
    },
  ]

  return (
    <section className="mc-getting-started">
      <div className="mc-container">
        <div className="mc-reveal" ref={ref} style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 className="mc-st" style={{ marginBottom: 10 }}>Getting started is easy</h2>
          <p className="mc-ss" style={{ maxWidth: 500, margin: '0 auto' }}>From setup to deployment in minutes. No technical expertise required.</p>
        </div>
        <div className="mc-gs-grid">
          {steps.map((s, i) => (
            <div key={i} className="mc-gs-card">
              <div className="mc-gs-preview">{s.preview}</div>
              <div className="mc-gs-body">
                <div className="mc-gs-num">{s.n}</div>
                <h4 className="mc-gs-title">{s.title}</h4>
                <p className="mc-gs-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   11. ENTERPRISE + CERTS
───────────────────────────────────────── */
function McEnterpriseCerts() {
  const ref = useReveal()
  const certs = [
    { bg: 'linear-gradient(135deg,#2db5e8,#0e80cc)', sub: 'SOC',       extra: null },
    { bg: 'linear-gradient(135deg,#1a4acc,#0a2888)', sub: 'ISO\n9001:2015', extra: null },
    { bg: 'linear-gradient(135deg,#1a3888,#0a2060)', sub: 'GDPR',      extra: '★★★★★★★★★★★★' },
    { bg: 'linear-gradient(135deg,#1a3888,#0a2060)', sub: 'ISO\n27001', extra: null },
  ]
  return (
    <>
      <section className="mc-enterprise">
        <div className="mc-container">
          <div className="mc-reveal" ref={ref}>
            <h2 className="mc-st" style={{ marginBottom: 14 }}>Enterprise-grade security and control,<br />The way it should be built for institutions</h2>
            <p className="mc-ss" style={{ maxWidth: 580, margin: '0 auto' }}>Your data stays yours. Mio AI is built with privacy-first architecture, enterprise-grade encryption, and full compliance with global data protection regulations.</p>
          </div>
        </div>
      </section>
      <section className="mc-certs">
        <div className="mc-container">
          <div className="mc-cert-badges">
            {certs.map((b, i) => (
              <div key={i} className="mc-cert-badge" style={{ background: b.bg }}>
                <div style={{ fontSize: b.sub.includes('\n') ? 11 : 16, fontWeight: 900, color: '#fff', textAlign: 'center', whiteSpace: 'pre-line', lineHeight: 1.2 }}>{b.sub}</div>
                {b.extra && <div style={{ fontSize: 8, color: 'rgba(255,255,255,.7)', marginTop: 4 }}>{b.extra}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/* ─────────────────────────────────────────
   12. CTA BANNER
───────────────────────────────────────── */
function McCTABanner() {
  return (
    <section className="mc-cta">
      <div className="mc-container">
        <div className="mc-cta-inner">
          <h2 className="mc-cta-title">
            Ready to scale student chat support with our multilingual,<br />always-learning Mio AI Guide?
          </h2>
          <a href="#" className="mc-cta-btn">Schedule a Demo</a>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   13. FOOTER
───────────────────────────────────────── */
function McFooter() {
  return (
    <footer className="mc-footer">
      <div className="mc-footer-bar" />
      <div className="mc-container">
        <div className="mc-footer-inner">
          {/* Logo */}
          <div>
            <div className="mc-footer-logo-row">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="6" width="4" height="8" rx="1" fill="#22c55e" />
                <rect x="8" y="2" width="4" height="16" rx="1" fill="#22c55e" />
                <rect x="14" y="9" width="4" height="7" rx="1" fill="#22c55e" />
              </svg>
              <span className="mc-footer-brand">nopaperforms</span>
            </div>
            <p className="mc-footer-copy">All Rights Reserved © 2025 NoPaperForms Solutions Limited.</p>
          </div>

          {/* Links */}
          <div className="mc-footer-links">
            {['Blog', 'Privacy Policy', 'Terms and Conditions', 'Security & Compliance'].map((l, i) => (
              <a key={i} href="#" className="mc-footer-link">{l}</a>
            ))}
          </div>

          {/* Businesses */}
          <div className="mc-footer-biz">
            <div className="mc-footer-biz-label">Our Businesses</div>
            <div className="mc-footer-biz-row">
              {[{ name: 'meritto', color: '#e05c2a' }, { name: 'collexo', color: '#4ab8b8' }, { name: 'uniapply', color: '#3b82f6' }, { name: 'Mio AI', color: '#a78bfa', active: true }].map((b, i) => (
                <div key={i} className="mc-biz-item" style={{ opacity: b.active ? 1 : .65 }}>
                  <div className="mc-biz-dot" style={{ background: b.color }} />
                  <span style={{ fontSize: 13, fontWeight: 800, color: b.color }}>{b.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────
   MAIN PAGE EXPORT
───────────────────────────────────────── */
export default function MioChat() {
  return (
    <div className="miochat-page">
      <Header />
      <McHero />
      <McMeetSection />
      <McMarketplace />
      <McRealities />
      <McLeads />
      <McHumans />
      <McInsights />
      <McStatsCompare />
      <McGettingStarted />
      <McEnterpriseCerts />
      <McCTABanner />
      <McFooter />
    </div>
  )
}
