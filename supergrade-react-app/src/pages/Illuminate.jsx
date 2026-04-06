import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const NAV_ITEMS = ["Product", "Solutions", "Community", "Resources", "Company"];

// ── Configurable links — apne URLs yahan daalo ──
const LINKS = {
  learnMore:    "/mio",
  login:        "/login",
  scheduleDemo: "/DemoForm",        
  callback:     "/GetaCallBack",
};

const ALL_EVENTS = [
  // ── Page 1 ──
  {
    date: "MARCH 12, 2026 3:30 PM",
    title: "Transnational education that wins student trust and global demand",
    bg: "#163b2e", tag: "circuit",
    speakers: ["Prof. Rick Bennett", "Shahbaz Siddiqui"],
    time: "3:30 p.m. (ICT) | 2:00 p.m. (IST)",
    avatarColors: ["#4ade80","#60a5fa"],
  },
  {
    date: "FEBRUARY 27, 2026 12:00 PM",
    title: "Trust as the new enrollment currency in Malaysia",
    bg: "#5b1030", tag: "circuit",
    speakers: ["May Tan Mullins", "Shahbaz Siddiqui"],
    time: "2:30 p.m. (MYT) | 12:00 p.m. (IST)",
    avatarColors: ["#f472b6","#818cf8"],
  },
  {
    date: "FEBRUARY 17, 2026 3:30 PM",
    title: "A UAE leader's guide to undergraduate education",
    bg: "#1a2a55", tag: "circuit",
    speakers: ["Dr. Labeea AlMaroosi", "Shahbaz Siddiqui"],
    time: "2:00 pm (IST) | 3:30 p.m. (IST)",
    avatarColors: ["#34d399","#f59e0b"],
  },
  {
    date: "JANUARY 22, 2026 3:30 PM",
    title: "Voice AI Agents as education's new counselors",
    bg: "#1c1c3a", tag: "illuminate",
    speakers: ["Satyajit Sahu", "Naman Dargan", "Jasmine Kaur"],
    time: "3:30 p.m. IST",
    avatarColors: ["#a78bfa","#fb923c","#34d399"],
  },
  {
    date: "DECEMBER 16, 2025 3:30 PM",
    title: "Student Recruitment, Retention, and Reputation in the UAE",
    bg: "#1a2a55", tag: "circuit",
    speakers: ["Prof. Ali Alsumaiei", "Shahbaz Siddiqui"],
    time: "2:00 pm (IST) | 3:30 p.m. (IST)",
    avatarColors: ["#60a5fa","#4ade80"],
  },
  {
    date: "JANUARY 9, 2026 3:30 PM",
    title: "The 2026 Student Enrollment Growth Masterclass",
    bg: "#1a1a3a", tag: "illuminate",
    speakers: ["Som Samantray", "Rishabh Meena", "Ritika Sharma"],
    time: "India 3:30 p.m. | UAE 2:00 p.m. | Malaysia 6:00 p.m. (MYT)",
    avatarColors: ["#f472b6","#818cf8","#34d399"],
  },
  {
    date: "DECEMBER 9, 2025 3:30 PM",
    title: "Shaping the next generation of UAE higher-ed with AI",
    bg: "#0f2a2a", tag: "circuit",
    speakers: ["Shahbaz Siddiqui", "Dr. David Santandreu Calonge"],
    time: "2:00 pm (IST) | 3:30 p.m. (IST)",
    avatarColors: ["#f59e0b","#60a5fa"],
  },
  {
    date: "SEPTEMBER 25, 2025 3:30 PM",
    title: "New Chapter for Global Universities in India ft. Ravneet...",
    bg: "#0d0d0d", tag: "circuit",
    speakers: ["Siddharth Singh", "Ravneet Pawha"],
    time: "3:30 p.m. IST",
    avatarColors: ["#60a5fa","#f472b6"],
    highlight: { lines: ["India's First", "Foreign University", "Under IFSCA"], color: "#fbbf24" },
  },
  // ── Page 2 ──
  {
    date: "SEPTEMBER 17, 2025 3:30 PM",
    title: "The first foreign university in India ft. Vishal Talwar from UoSD",
    bg: "#0d0d0d", tag: "circuit",
    speakers: ["Vikram Shah", "Vishal Talwar"],
    time: "3:30 p.m. IST",
    avatarColors: ["#818cf8","#f59e0b"],
    highlight: { lines: ["University of", "Southampton", "Delhi's story"], color: "#fbbf24" },
  },
  {
    date: "OCTOBER 30, 2025 3:30 PM",
    title: "What's new at Meritto: The Q2 2025 roundup",
    bg: "#1a2a55", tag: "illuminate",
    speakers: ["Ajitesh Das", "Parul Verma", "Rohan Gambhir"],
    time: "India 3:30 p.m. | UAE 2:00 p.m. | Malaysia 6:00 p.m. (MYT)",
    avatarColors: ["#4ade80","#f472b6","#60a5fa"],
  },
  {
    date: "SEPTEMBER 23, 2025 3:30 PM",
    title: "WhatsApp Flows for enrollment marketing",
    bg: "#f0fdf4", tag: "illuminate",
    speakers: ["Product Team"],
    time: "3:30 PM (IST)",
    avatarColors: ["#22c55e"],
    light: true,
    highlight: { lines: ["WhatsApp Flows", "for enrollment", "marketing"], color: "#22c55e" },
  },
  {
    date: "SEPTEMBER 18, 2025 3:30 PM",
    title: "The Agentic AI masterclass for educational organizations",
    bg: "#0a0a1a", tag: "circuit",
    speakers: ["Agentic AI Panel"],
    time: "India 3:30 p.m. | UAE 2:00 p.m. | Malaysia 6:00 p.m. (MYT)",
    avatarColors: ["#818cf8"],
  },
  {
    date: "AUGUST 21, 2025 3:30 PM",
    title: "Grow enrollment with AI-powered nudges",
    bg: "#1a1040", tag: "illuminate",
    speakers: ["Priya Sharma", "Rohit Gupta"],
    time: "3:30 p.m. IST",
    avatarColors: ["#a78bfa","#60a5fa"],
  },
  {
    date: "AUGUST 7, 2025 3:30 PM",
    title: "International student recruitment strategies for 2025",
    bg: "#0f2a1a", tag: "circuit",
    speakers: ["James Miller", "Ananya Roy"],
    time: "3:30 p.m. IST | 11:00 a.m. BST",
    avatarColors: ["#4ade80","#f59e0b"],
  },
  {
    date: "JULY 24, 2025 3:30 PM",
    title: "Data-driven decisions for higher education leaders",
    bg: "#2a1a0a", tag: "illuminate",
    speakers: ["Deepak Nair", "Sonal Mehta"],
    time: "3:30 p.m. IST",
    avatarColors: ["#fb923c","#34d399"],
  },
  {
    date: "JULY 10, 2025 3:30 PM",
    title: "Automating student onboarding at scale",
    bg: "#1a0a2a", tag: "illuminate",
    speakers: ["Kartik Rao", "Simran Bedi"],
    time: "3:30 p.m. IST",
    avatarColors: ["#c084fc","#60a5fa"],
  },
  // ── Page 3 ──
  {
    date: "JULY 8, 2025 6:30 PM",
    title: "A cross-continental look at student recruitment",
    bg: "#1a2a55", tag: "circuit",
    speakers: ["Dr. Saraab Gill", "Shahbaz Siddiqui", "Tanya Sharma"],
    time: "India 9:30 a.m. | USA 8:30 a.m. (EST)",
    avatarColors: ["#60a5fa","#f472b6","#4ade80"],
  },
  {
    date: "MAY 22, 2025 7:00 PM",
    title: "Modern marketing and communication strategies for...",
    bg: "#ffffff", tag: "circuit",
    speakers: ["Joseph A. Brennan", "Tanya Sharma"],
    time: "9:30 am ET | 7:00 pm IST",
    avatarColors: ["#1e88e5","#f59e0b"],
    light: true,
    highlight: { lines: ["Modern marketing and", "communication strategies", "for university presidents"], color: "#dbeafe" },
  },
  {
    date: "MAY 16, 2025 10:00 PM",
    title: "Future-proofing the undergraduate admissions offic...",
    bg: "#1e3a6e", tag: "illuminate",
    speakers: ["Victoria Herrick", "Tanya Sharma"],
    time: "12:30 p.m. (EST) | 10:00 p.m. (IST)",
    avatarColors: ["#fbbf24","#60a5fa"],
  },
  {
    date: "MAY 5, 2025 3:30 PM",
    title: "Building an education powerhouse with innovation an...",
    bg: "#f8f9fa", tag: "circuit",
    speakers: ["Suraj Sapra", "Bharat Agarwal"],
    time: "3:30 p.m. IST",
    avatarColors: ["#1e88e5","#334155"],
    light: true,
    highlight: { lines: ["#Founder", "Stories", "by meritto"], color: "#fbbf24" },
  },
  {
    date: "APRIL 29, 2025 8:30 PM",
    title: "Cost-effective student recruitment in the US straight...",
    bg: "#7c1d6f", tag: "illuminate",
    speakers: ["Expert Panel", "Tanya Sharma"],
    time: "11:00 a.m. (EST) | 8:30 p.m. (IST)",
    avatarColors: ["#f9a8d4","#fbbf24"],
    highlight: { lines: ["Cost-effective student", "recruitment in the US", "straight from the experts"], color: "#fbbf24" },
  },
  {
    date: "APRIL 24, 2025 3:30 PM",
    title: "Powering next-gen campus experiences with an all-in-one...",
    bg: "#0d1b2a", tag: "illuminate",
    speakers: ["Nitin Kalani", "Pritam Pradhan"],
    time: "April 24th, 2025 | 3:30 p.m. (IST)",
    avatarColors: ["#60a5fa","#4ade80"],
  },
  {
    date: "APRIL 17, 2025 3:30 PM",
    title: "What's new at Meritto: The quarterly roundup",
    bg: "#1a1a3a", tag: "illuminate",
    speakers: ["Som Samantray", "Parul Verma", "Sarthak Vohra"],
    time: "April 17, 2025 | 3:30 p.m. (IST)",
    avatarColors: ["#f472b6","#818cf8","#34d399"],
  },
  {
    date: "APRIL 10, 2025 8:30 PM",
    title: "Operating enrollment at peak efficiency with a data-driven,...",
    bg: "#f0f4ff", tag: "illuminate",
    speakers: ["Cherise Y. Peters", "Tanya Sharma"],
    time: "11:00 a.m. (EST) | 8:30 p.m. (IST)",
    avatarColors: ["#e53935","#1e88e5"],
    light: true,
  },
];

const PER_PAGE = 8;

const FAQS = [
  { q: "What is NoPaperForms?", a: "NoPaperForms is an online admissions & enrollment automation platform that helps educational institutions streamline their entire admission process — from inquiry to enrollment — digitally, without any paperwork." },
  { q: "What is Meritto?", a: "Meritto (formerly NoPaperForms) is India's leading Enrollment Cloud for educational organizations. It empowers institutions with a unified platform to manage student recruitment, admissions, enrollment, and payments efficiently." },
  { q: "What is Collexo?", a: "Collexo is Meritto's payment collection and fee management solution designed specifically for educational institutions. It simplifies fee collection, reconciliation, and financial reporting for schools, colleges, and coaching centres." },
  { q: "What is an Enrollment Cloud?", a: "An Enrollment Cloud is a comprehensive, cloud-based platform that unifies all tools needed to manage the student lifecycle — from lead generation and nurturing to application, admission, onboarding, and fee collection — in one integrated system." },
  { q: "What is an Education CRM?", a: "An Education CRM is a purpose-built CRM for educational institutions that helps manage and nurture prospective student relationships, track inquiries, automate follow-ups, and improve conversion rates from inquiry to enrollment." },
  { q: "Who could use Meritto' Enrollment Solutions?", a: "Meritto's Enrollment Solutions are designed for a wide range of educational organizations including K-12 schools, colleges, universities, EdTech companies, coaching institutes, and study-abroad consultants who want to grow and streamline their student enrollment." },
  { q: "What is an Education Chatbot?", a: "An Education Chatbot is an AI-powered conversational tool deployed on an institution's website or app to engage with prospective students 24/7, answer queries, collect lead information, and guide them through the admissions process." },
  { q: "What is a Payment Cloud?", a: "A Payment Cloud is a cloud-based fee management and payment infrastructure tailored for educational institutions. It handles everything from fee structure setup and payment link generation to real-time reconciliation and financial reporting." },
  { q: "What is an Ed-Tech CRM?", a: "An Ed-Tech CRM is a customer relationship management tool built specifically for EdTech companies. It helps manage student leads, automate communication, track the learner journey from inquiry to enrollment, and improve conversion rates across online and offline channels." },
  { q: "What is a School Admission CRM?", a: "A School Admission CRM is a specialized CRM designed for K-12 schools to manage the entire student admission process — from inquiry and registration to document collection, interview scheduling, and final enrollment — all in one place." },
  { q: "What is a Study Abroad CRM?", a: "A Study Abroad CRM is a platform built for study-abroad consultants and international education providers to manage overseas student inquiries, application pipelines, visa tracking, and counselor workflows efficiently." },
  { q: "What is a Coaching & Training Centre CRM?", a: "A Coaching & Training Centre CRM is a purpose-built CRM for coaching institutes and training centres. It helps manage batch inquiries, demo class registrations, fee collections, student follow-ups, and re-enrollment campaigns from a single dashboard." },
];

/* ─── Helpers ─── */
function initials(name) {
  return name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
}
function openLink(url) {
  window.open(url, "_blank", "noopener,noreferrer");
}

/* ─── Sub-components ─── */
function MerittoLogo({ scale = 1 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4 * scale }}>
      <svg width={26 * scale} height={20 * scale} viewBox="0 0 26 20" fill="none">
        <rect x="0"  y="3"  width="7"  height="14" rx="1" fill="#e53935" />
        <rect x="9"  y="0"  width="8"  height="20" rx="1" fill="#1e88e5" />
        <rect x="19" y="5"  width="7"  height="10" rx="1" fill="#fdd835" />
      </svg>
      <span style={{ fontWeight: 800, fontSize: 18 * scale, letterSpacing: "-0.5px", color: "#111" }}>
        meritto
      </span>
    </div>
  );
}

function CalIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none"
      style={{ marginRight: 5, flexShrink: 0, opacity: 0.55 }}>
      <rect x="1" y="3" width="14" height="12" rx="2" stroke="#333" strokeWidth="1.4" />
      <path d="M1 7h14" stroke="#333" strokeWidth="1.4" />
      <path d="M5 1v4M11 1v4" stroke="#333" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function NavBtn({ label }) {
  return (
    <button style={{
      background: "none", border: "none", cursor: "pointer", fontSize: 14,
      fontWeight: 500, color: "#222", display: "flex", alignItems: "center",
      gap: 3, padding: "6px 10px",
    }}>
      {label}
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
        <path d="M3 4.5L6 7.5L9 4.5" stroke="#666" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

function EventCard({ event }) {
  const [hov, setHov] = useState(false);
  const fg = event.light ? "#111" : "#fff";

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        cursor: "pointer",
        transition: "transform 0.18s",
        transform: hov ? "translateY(-4px)" : "none",
      }}
    >
      <div style={{
        display: "flex", alignItems: "center", fontSize: 11, color: "#555",
        marginBottom: 7, fontWeight: 500, letterSpacing: "0.02em",
      }}>
        <CalIcon />{event.date}
      </div>
      <h3 style={{
        fontSize: 14, fontWeight: 700, color: "#111", margin: "0 0 10px",
        lineHeight: 1.42, fontFamily: "Georgia, serif",
        display: "-webkit-box", WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical", overflow: "hidden", minHeight: 40,
      }}>
        {event.title}
      </h3>
      <div style={{
        borderRadius: 10, overflow: "hidden", background: event.bg,
        aspectRatio: "16/9", position: "relative",
        padding: "11px 11px 9px", display: "flex",
        flexDirection: "column", justifyContent: "space-between",
        boxShadow: hov ? "0 8px 24px rgba(0,0,0,0.18)" : "0 2px 8px rgba(0,0,0,0.1)",
        border: event.light ? "1px solid #e2e8f0" : "none",
      }}>
        {/* tag */}
        <div style={{
          fontSize: 8, fontWeight: 800,
          color: event.light ? "#111" : "#fff",
          letterSpacing: "0.07em", opacity: 0.85, lineHeight: 1.35,
        }}>
          {event.tag === "illuminate"
            ? <><span style={{ fontStyle: "italic" }}>illuminate</span>
                <span style={{ fontWeight: 400, fontSize: 7 }}> by meritto</span></>
            : <>THE EDUC<span style={{ color: "#f59e0b" }}>A</span>TION<br />CIRCUIT</>}
        </div>

        {/* highlight badge */}
        {event.highlight && (
          <div style={{
            position: "absolute", left: 10, top: "28%",
            background: event.highlight.color,
            borderRadius: 4, padding: "3px 8px", maxWidth: "55%",
          }}>
            {event.highlight.lines.map((ln, i) => (
              <div key={i} style={{
                fontSize: i === 1 ? 12.5 : 9.5,
                fontWeight: i === 1 ? 900 : 700,
                color: "#111", lineHeight: 1.3,
              }}>{ln}</div>
            ))}
          </div>
        )}

        {/* bottom */}
        <div>
          {!event.highlight && (
            <p style={{
              color: fg, fontSize: 9.5, fontWeight: 700, lineHeight: 1.35,
              margin: "0 0 7px", maxWidth: "58%",
              display: "-webkit-box", WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical", overflow: "hidden",
            }}>{event.title}</p>
          )}
          <div style={{ display: "flex", gap: 4, marginBottom: 5 }}>
            {event.speakers.slice(0, 3).map((sp, i) => (
              <div key={i} style={{
                width: 24, height: 24, borderRadius: "50%",
                background: event.avatarColors[i] || "#888",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 9, fontWeight: 700, color: "#fff",
                border: "1.5px solid rgba(255,255,255,0.4)",
              }}>{initials(sp)}</div>
            ))}
          </div>
          <div style={{
            color: event.light ? "rgba(0,0,0,0.5)" : "rgba(255,255,255,0.6)",
            fontSize: 8, lineHeight: 1.5,
          }}>⏰ {event.time}</div>
        </div>

        {/* meritto badge */}
        <div style={{
          position: "absolute", bottom: 9, right: 9,
          background: "rgba(255,255,255,0.13)", borderRadius: 4,
          padding: "2px 5px", backdropFilter: "blur(4px)",
          display: "flex", alignItems: "center", gap: 3,
        }}>
          <svg width="13" height="10" viewBox="0 0 26 20" fill="none">
            <rect x="0"  y="3"  width="7"  height="14" rx="1" fill="#e53935" />
            <rect x="9"  y="0"  width="8"  height="20" rx="1" fill="#1e88e5" />
            <rect x="19" y="5"  width="7"  height="10" rx="1" fill="#fdd835" />
          </svg>
          <span style={{ fontSize: 8, fontWeight: 700, color: event.light ? "#111" : "#fff" }}>
            meritto
          </span>
        </div>
      </div>
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      onClick={() => setOpen(o => !o)}
      style={{
        borderBottom: "1px solid #e2e8f0", cursor: "pointer",
        padding: "0 24px", background: open ? "rgba(255,255,255,0.7)" : "transparent",
      }}
    >
      <div style={{
        display: "flex", alignItems: "center",
        justifyContent: "space-between", padding: "18px 0", gap: 16,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 22, height: 22, borderRadius: 4, background: "#22c55e",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
              <polyline points="1.5,5 5,8.5 11.5,1.5" stroke="#fff" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span style={{ fontSize: 15.5, fontWeight: 600, color: "#1e293b" }}>{q}</span>
        </div>
        <div style={{
          width: 28, height: 28, borderRadius: "50%",
          border: "1.5px solid #cbd5e1",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, transition: "transform 0.2s",
          transform: open ? "rotate(45deg)" : "none",
          color: "#64748b", fontSize: 20, lineHeight: 1,
        }}>+</div>
      </div>
      {open && (
        <div style={{
          fontSize: 14.5, color: "#475569", lineHeight: 1.7,
          paddingBottom: 18, paddingLeft: 34,
        }}>{a}</div>
      )}
    </div>
  );
}

function HeroIllustration() {
  return (
    <svg viewBox="0 0 480 310" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: 450 }}>
      <rect x="110" y="50"  width="270" height="175" rx="14" fill="#e3f2fd" />
      <rect x="120" y="60"  width="250" height="155" rx="9"  fill="#fff" stroke="#90caf9" strokeWidth="1.5" />
      <rect x="200" y="225" width="100" height="14"  rx="3"  fill="#cfd8dc" />
      <rect x="215" y="239" width="70"  height="6"   rx="3"  fill="#eceff1" />
      <rect x="138" y="80"  width="90"  height="7"   rx="3"  fill="#e3f2fd" />
      <rect x="138" y="93"  width="130" height="5"   rx="3"  fill="#e3f2fd" />
      <rect x="138" y="105" width="110" height="5"   rx="3"  fill="#e3f2fd" />
      <rect x="268" y="72"  width="84"  height="56"  rx="8"  fill="#1e88e5" opacity="0.85" />
      <polygon points="290,88 290,114 314,101" fill="#fff" />
      <rect x="342" y="28"  width="100" height="52"  rx="11" fill="#fff9c4" stroke="#fdd835" strokeWidth="1.5" />
      <rect x="355" y="42"  width="74"  height="5"   rx="3"  fill="#fbc02d" opacity="0.45" />
      <rect x="355" y="54"  width="52"  height="5"   rx="3"  fill="#fbc02d" opacity="0.3" />
      <polygon points="358,80 368,80 358,93" fill="#fff9c4" />
      <circle cx="90" cy="168" r="28" fill="#e3f2fd" stroke="#90caf9" strokeWidth="1.5" />
      <ellipse cx="90" cy="168" rx="13" ry="28" stroke="#1e88e5" strokeWidth="1" />
      <line x1="62" y1="168" x2="118" y2="168" stroke="#1e88e5" strokeWidth="1" />
      <line x1="65" y1="153" x2="115" y2="153" stroke="#1e88e5" strokeWidth="0.8" />
      <line x1="65" y1="183" x2="115" y2="183" stroke="#1e88e5" strokeWidth="0.8" />
      <rect x="352" y="158" width="68" height="48" rx="9" fill="#e8f5e9" stroke="#66bb6a" strokeWidth="1.5" />
      <polyline points="368,182 379,193 394,172" stroke="#43a047" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="62"  cy="250" r="19" fill="#90caf9" />
      <circle cx="62"  cy="250" r="12" fill="#ffa726" />
      <ellipse cx="62"  cy="294" rx="22" ry="16" fill="#1565c0" />
      <circle cx="248" cy="258" r="21" fill="#a5d6a7" />
      <circle cx="248" cy="258" r="13" fill="#ff7043" />
      <ellipse cx="248" cy="302" rx="23" ry="16" fill="#2e7d32" />
      <line x1="259" y1="267" x2="282" y2="255" stroke="#2e7d32" strokeWidth="3" strokeLinecap="round" />
      <circle cx="418" cy="250" r="19" fill="#ffe082" />
      <circle cx="418" cy="250" r="12" fill="#ab47bc" />
      <ellipse cx="418" cy="293" rx="22" ry="16" fill="#f57f17" />
      <rect x="395"  y="270" width="46" height="28" rx="4" fill="#455a64" />
      <rect x="398"  y="273" width="40" height="20" rx="2" fill="#90a4ae" />
      <rect x="387"  y="298" width="62" height="5"  rx="2" fill="#37474f" />
      <text x="148" y="48"  fontSize="18" fill="#fdd835">✦</text>
      <text x="308" y="30"  fontSize="13" fill="#fdd835">✦</text>
      <text x="440" y="115" fontSize="15" fill="#fdd835">✦</text>
      <text x="82"  y="126" fontSize="11" fill="#1e88e5">✦</text>
      <rect x="28"   y="306" width="434" height="5" rx="2.5" fill="#e0e0e0" />
    </svg>
  );
}

/* ─── Main App ─── */
export default function App() {
  const [page, setPage] = useState(1);
  const [annBar, setAnnBar] = useState(true);
  const totalPages = Math.ceil(ALL_EVENTS.length / PER_PAGE);
  const pageEvents = ALL_EVENTS.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const goPage = (n) => {
    setPage(n);
    document.getElementById("events-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={{ fontFamily: "'Segoe UI','Helvetica Neue',Arial,sans-serif", minHeight: "100vh", background: "#f4f4f5" }}>
      <Header />

      {/* ── Hero ── */}
      <section style={{
        background: "#f4f4f5", padding: "44px 56px 36px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: 32, maxWidth: 1280, margin: "0 auto",
      }}>
        <div style={{ maxWidth: 540 }}>
          <h1 style={{
            fontSize: 74, fontWeight: 900, margin: "0 0 4px",
            letterSpacing: "-2.5px", lineHeight: 1, color: "#111", fontFamily: "Georgia,serif",
          }}>illuminate</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 18 }}>
            <span style={{ fontSize: 13, color: "#777" }}>by</span>
            <MerittoLogo scale={0.82} />
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.78, color: "#3a3a3a", maxWidth: 510, margin: 0 }}>
            Discover stories from founders, engage in conversations with industry thought leaders,
            and dive into our product masterclasses. Our goal? To keep our 50,000-strong B2B
            community, including owners, decision-makers, and their team members, informed about
            the latest trends and arm them with the insights required to grow student recruitment
            and enrollment.
          </p>
        </div>
        <div style={{ flex: "0 0 430px" }}><HeroIllustration /></div>
      </section>

      {/* ── Events Grid ── */}
      <section id="events-section" style={{
        background: "#fff", padding: "32px 56px 40px",
        maxWidth: 1280, margin: "0 auto",
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "28px 22px" }}>
          {pageEvents.map((ev, i) => <EventCard key={(page - 1) * PER_PAGE + i} event={ev} />)}
        </div>

        {/* Pagination */}
        <div style={{
          display: "flex", justifyContent: "flex-end", alignItems: "center",
          gap: 8, marginTop: 32,
        }}>
          <button
            onClick={() => goPage(Math.max(1, page - 1))}
            disabled={page === 1}
            style={{
              border: "1.5px solid #d1d5db", background: "#fff", borderRadius: 6,
              padding: "7px 16px", fontSize: 13, fontWeight: 600,
              cursor: page === 1 ? "default" : "pointer",
              color: page === 1 ? "#bbb" : "#111", opacity: page === 1 ? 0.5 : 1,
            }}>« Prev</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
            <button key={n} onClick={() => goPage(n)} style={{
              width: 33, height: 33, borderRadius: 6,
              border: n === page ? "none" : "1.5px solid #d1d5db",
              background: n === page ? "#111" : "#fff",
              color: n === page ? "#fff" : "#555",
              fontSize: 13, fontWeight: 600, cursor: "pointer",
            }}>{n}</button>
          ))}
          <button
            onClick={() => goPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            style={{
              border: "1.5px solid #d1d5db", background: "#fff", borderRadius: 6,
              padding: "7px 16px", fontSize: 13, fontWeight: 600,
              cursor: page === totalPages ? "default" : "pointer",
              color: page === totalPages ? "#bbb" : "#111",
              opacity: page === totalPages ? 0.5 : 1,
            }}>Next »</button>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section style={{
        background: "linear-gradient(160deg, #eaf4fb 0%, #f0f7ff 60%, #e8f5e9 100%)",
        padding: "64px 0 72px",
      }}>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <h2 style={{
              fontSize: 32, fontWeight: 800, color: "#0f172a",
              margin: "0 0 10px", fontFamily: "Georgia, serif",
            }}>Frequently Asked Questions</h2>
            <p style={{ fontSize: 15, color: "#64748b", margin: 0 }}>
              Get answers to frequently asked questions about everything we do.
            </p>
          </div>
          <div style={{
            background: "rgba(255,255,255,0.55)", backdropFilter: "blur(8px)",
            borderRadius: 14, border: "1px solid rgba(203,213,225,0.6)",
            overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
          }}>
            {FAQS.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginTop: 48 }}>
            <span style={{ fontSize: 17, fontWeight: 700, color: "#1e293b" }}>Still Have questions?</span>
            <button style={{
              border: "1.5px solid #334155", background: "transparent",
              borderRadius: 8, padding: "10px 22px", fontSize: 14.5,
              fontWeight: 600, color: "#1e88e5", cursor: "pointer",
              display: "flex", alignItems: "center", gap: 6,
            }}>
              Email Us
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M6 4l4 4-4 4" stroke="#1e88e5" strokeWidth="1.8"
                  strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
